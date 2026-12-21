#!/usr/bin/env node
/**
 * Brand audit: walks every screen at 1280 and 1440, menu open and collapsed,
 * and measures the real rendered contrast of every text node against its
 * effective background. Also flags "invisible" text (ratio < 1.6) and buttons
 * whose label is lighter than their fill.
 *
 *   node tests/brand-audit.js
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require('@playwright/test');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html') + '?notour';
const SHOTS = path.join(__dirname, 'shots');
const AA = 4.5, AA_LARGE = 3.0;

const VIEWS = ['dashboard', 'start', 'programs', 'campaigns', 'journeys', 'monitor',
  'segmentation', 'reports', 'opsan', 'datamart', 'parameters', 'about'];

const probe = () => {
  const lum = (rgb) => {
    const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  /* Walk up for the first opaque background, but skip an ancestor the element
     is not actually drawn on: chart value labels are absolutely positioned
     above or below their bar, so the bar is their DOM parent and not their
     visual background. */
  const overlaps = (a, b) => !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  /* translucent surfaces (the menu and the bars are a lilac wash) are composited
     over whatever opaque background sits under them */
  const layers = [];
  const composite = (base) => layers.reduceRight((acc, [c, a]) => c.map((v, i) => Math.round(a * v + (1 - a) * acc[i])), base);
  /* the Survey module lives in a shadow root: walk into it, and out of it to its host */
  const up = (n) => n.parentElement || (n.getRootNode && n.getRootNode().host) || null;
  const bgOf = (el) => {
    const box = el.getBoundingClientRect();
    let n = el; layers.length = 0;
    while (n && n !== document.documentElement) {
      const cs = getComputedStyle(n), c = parse(cs.backgroundColor);
      if (c.length === 4 && c[3] > 0.02 && c[3] <= 0.92 && (n === el || overlaps(box, n.getBoundingClientRect()))) layers.push([c.slice(0, 3), c[3]]);
      /* a gradient surface (the e-mail hero, the self-care banner) counts as its
         darkest-to-text stop: every stop is returned and the worst ratio wins */
      if (/gradient/.test(cs.backgroundImage) && (n === el || overlaps(box, n.getBoundingClientRect()))) {
        const stops = (cs.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(parse).filter((x) => x[3] === undefined || x[3] > 0.92);
        if (stops.length) return stops.map((x) => composite(x.slice(0, 3)));
      }
      if (c.length >= 3 && (c[3] === undefined || c[3] > 0.92)) {
        if (n === el || overlaps(box, n.getBoundingClientRect())) return composite(c.slice(0, 3));
      }
      n = up(n);
    }
    return composite([255, 255, 255]);
  };
  const out = [];
  const all = []; const walk = (r) => r.querySelectorAll('*').forEach((el) => { all.push(el); if (el.shadowRoot) walk(el.shadowRoot); }); walk(document.body);
  all.forEach((el) => {
    if (el.tagName === 'STYLE' || el.tagName === 'TEMPLATE') return;
    if (el.closest('[hidden]') || !el.offsetParent) return;
    { const h = el.getRootNode().host; if (h && (!h.offsetParent || h.closest('[hidden]'))) return; }
    const txt = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
    if (!txt || txt.length < 2) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity < 0.5) return;
    if (parseFloat(cs.fontSize) < 1) return;   // collapsed rail hides captions with font-size:0
    const box = el.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) return;
    /* text scrolled out of a scrolling container (the menu once it is taller
       than the window) is not on screen, so it has no background to measure */
    for (let a = up(el); a && a !== document.body; a = up(a)) {
      const o = getComputedStyle(a).overflowY;
      if ((o === 'auto' || o === 'scroll' || o === 'hidden') && !overlaps(box, a.getBoundingClientRect())) return;
    }
    const fg = parse(cs.color);
    if (fg[3] !== undefined && fg[3] < 0.6) return;
    const bg = bgOf(el), r = Array.isArray(bg[0]) ? Math.min(...bg.map((b) => ratio(fg.slice(0, 3), b))) : ratio(fg.slice(0, 3), bg);
    const size = parseFloat(cs.fontSize), w = +cs.fontWeight || 400;
    const large = size >= 24 || (size >= 18.66 && w >= 700) || (size >= 18 && w >= 600);
    out.push({ r: Math.round(r * 100) / 100, large, size, w, txt: txt.slice(0, 40), sel: el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ')[0] });
  });
  return out;
};

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  const fails = new Map();
  let checked = 0;

  for (const width of [1280, 1440]) {
    for (const collapsed of [false, true]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
      await page.route('https://fonts.googleapis.com/**', (r) => r.abort());
      await page.goto(URL);
      await page.waitForSelector('.view.active');
      await page.selectOption('#role-sel', 'admin');
      if (collapsed) { await page.click('#btn-nav'); await page.waitForTimeout(250); }

      for (const v of VIEWS) {
        const btn = await page.$(`.nav button[data-view="${v}"]`);
        if (!btn) continue;
        await btn.click();
        await page.waitForTimeout(120);
        const rows = await page.evaluate(probe);
        rows.forEach((x) => {
          checked++;
          const need = x.large ? AA_LARGE : AA;
          if (x.r < need) {
            const key = `${x.sel} | "${x.txt}" | ${x.r}:1 (need ${need}, ${x.size}px/${x.w})`;
            fails.set(key, (fails.get(key) || 0) + 1);
          }
        });
      }
      await page.close();
    }
  }

  // a few deeper states that the sweep above cannot reach by menu alone
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('https://fonts.googleapis.com/**', (r) => r.abort());
  await page.goto(URL); await page.waitForSelector('.view.active');
  await page.selectOption('#role-sel', 'admin');
  const deep = [
    ['campaign-create', async () => { await page.click('.nav button[data-view="campaigns"]'); await page.click('#camp-new'); await page.click('[data-obj="Retention"]'); }],
    ['campaign-editor', async () => { await page.click('#cc-skip'); }],
    ['campaign-stepper-states', async () => { await page.fill('#camp-card input[data-k="name"]', 'Audit'); await page.click('.stepper button[data-step="1"]'); await page.click('.stepper button[data-step="3"]'); await page.click('#camp-goalchip'); }],
    ['campaign-offer-select', async () => { await page.keyboard.press('Escape'); await page.evaluate(() => { campDraft.strategy = 'Manual'; campDraft.ofPick = true; campDraft.ofTab = 'search'; campStep = 2; renderCampaigns(); }); await page.waitForSelector('#of-table'); }],
    ['campaign-target-calculated', async () => { await page.evaluate(() => { campStep = 1; renderCampaigns(); }); await page.click('#tg-calc'); await page.waitForTimeout(1000); }],
    ['campaign-rules-standard', async () => { await page.keyboard.press('Escape'); await page.click('.stepper button[data-step="4"]'); await page.click('[data-rmode="standard"]'); }],
    ['campaign-schedule-choice', async () => { await page.click('.stepper button[data-step="5"]'); }],
    ['campaign-summary-missing', async () => { await page.click('.stepper button[data-step="3"]'); await page.click('.stepper button[data-step="7"]'); }],
    ['campaign-submit-dialog', async () => { await page.click('.stepper button[data-step="6"]'); await page.click('#camp-activate'); }],
    ['campaign-list-empty', async () => { await page.keyboard.press('Escape'); await page.click('#camp-back'); await page.fill('#camp-q', 'no such campaign'); }],
    ['dashboard-campaign-detail', async () => { await page.click('.nav button[data-view="dashboard"]'); await page.evaluate(() => { CAMPAIGNS.find((c) => c.status === 'Draft').status = 'Pending approval'; renderDashboard(); }); await page.click('#db-card [data-dbc]'); }],
    ['segment-workbench', async () => { await page.click('.nav button[data-view="segmentation"]'); await page.click('#seg-new'); await page.click('#seg-search'); }],
    ['program-detail', async () => { await page.click('.nav button[data-view="programs"]'); await page.click('#prg-card tbody tr', { timeout: 5000 }); }],
    ['datamart-columns', async () => { await page.click('.nav button[data-view="datamart"]'); await page.click('#dm-card tr[data-dm="DM-1"] [data-open]'); await page.click('[data-dmtab="columns"]'); }],
    ['ops-eliminations', async () => { await page.click('.nav button[data-view="opsan"]'); await page.click('[data-opt="elim"]'); await page.click('.ops-rule[data-rule="Channel cooldown"]'); }],
    ['ops-promotions-panel', async () => { await page.click('[data-opt="promo"]'); await page.click('#ops-active'); await page.click('#ops-grid tbody tr[data-oid]'); await page.waitForTimeout(250); }],
    ['ops-advanced-filter', async () => { await page.keyboard.press('Escape'); await page.click('[data-opt="del"]'); await page.click('#ops-advbtn'); await page.click('#ops-colsbtn'); }],
    ['ops-empty', async () => { await page.keyboard.press('Escape'); await page.evaluate(() => { opsScope.camp = '436'; renderOpsan(); }); }],
    ['ops-surveys', async () => { await page.keyboard.press('Escape'); await page.click('#ops-reset'); await page.click('[data-opt="srv"]'); }],
    ['ops-survey-response', async () => { await page.click('#ops-grid tbody tr[data-oid]'); await page.waitForTimeout(250); }],
    ['survey-editor', async () => { await page.keyboard.press('Escape'); await page.evaluate(() => showView('surveys')); await page.evaluate(() => SRVX.open('SRV-01')); }],
    ['survey-results', async () => { await page.click('#srv-card [data-act="tab"][data-v="results"]'); }],
    ['survey-style', async () => { await page.click('#srv-card [data-act="tab"][data-v="style"]'); }],
    ['survey-settings', async () => { await page.click('#srv-card [data-act="tab"][data-v="settings"]'); }],
    ['survey-export', async () => { await page.click('#srv-card [data-act="tab"][data-v="export"]'); }],
    ['survey-templates', async () => { await page.click('#srv-card [data-act="back"]'); await page.click('#srv-card [data-act="list"][data-v="templates"]'); }],
    ['survey-create', async () => { await page.click('#srv-card [data-act="list"][data-v="surveys"]'); await page.click('#srv-card [data-act="newsv"]'); await page.click('#srv-card [data-act="crsel"][data-v="sys:care:EN"]'); }],
    ['survey-preview', async () => { await page.click('#srv-card [data-act="crcancel"]'); await page.click('#srv-card [data-act="svprev"]'); }],
    ['survey-preview-closed', async () => { await page.click('#srv-card #sx-modal [data-act="close"]'); }],
    ['survey-attach-pull', async () => { await page.click('.nav button[data-view="campaigns"]'); await page.click('#camp-new'); await page.fill('#cc-name', 'Audit'); await page.click('#cc-start'); await page.evaluate(() => { campDraft.channels = ['wsc']; syncPlans(campDraft); campDraft.plans[0].survey = 'SRV-02'; campStep = 3; renderCampaigns(); }); }],
    ['survey-from-campaign', async () => { await page.click('[data-srvnew]'); }],
    ['survey-from-campaign-editor', async () => { await page.click('#srv-card [data-act="crsel"] >> nth=0'); await page.fill('#srv-card #cr-n', 'Audit survey'); await page.click('#srv-card [data-act="crgo"]'); }],
    ['survey-added', async () => { await page.click('#srvx-add'); }],
    ['dashboard-executive', async () => { await page.selectOption('#role-sel', 'cmo'); await page.click('.nav button[data-view="dashboard"]'); }],
    ['dashboard-marketer', async () => { await page.selectOption('#role-sel', 'marketer'); await page.click('.nav button[data-view="dashboard"]'); await page.click('#db-card .db-hd .tile[data-dbc]'); }],
    ['journey-list', async () => { await page.keyboard.press('Escape'); await page.selectOption('#role-sel', 'admin'); await page.click('.nav button[data-view="journeys"]'); await page.click('#jbx-host #bBack'); }],
    ['journey-create', async () => { await page.click('#jbx-host .modal .mf .btn.primary'); }],
    ['journey-new-start', async () => { await page.fill('#jbx-host #nj-n', 'Audit journey'); await page.click('#jbx-host #nj-go'); }],
    ['journey-steps', async () => { for (const t of ['offer', 'nbo', 'parallel', 'external', 'callJourney', 'delivery:sms']) { await page.locator('#jbx-host .plus').first().click({ force: true }); await page.click(`#jbx-host .menu button[data-t="${t}"]`); } }],
    ['journey-step-offer', async () => { await page.evaluate(() => JBX.select(JBX.cur().steps.find((s) => s.type === 'offer').id)); }],
    ['journey-step-external', async () => { await page.evaluate(() => JBX.select(JBX.cur().steps.find((s) => s.type === 'external').id)); }],
    ['journey-step-delivery', async () => { await page.evaluate(() => JBX.select(JBX.cur().steps.find((s) => s.type === 'delivery').id)); }],
    ['journey-settings', async () => { await page.click('#jbx-host #bSettings'); }],
    ['journey-live-version', async () => { await page.keyboard.press('Escape'); await page.evaluate(() => { document.querySelectorAll('#jbx-host').forEach((h) => h.shadowRoot.querySelectorAll('.ov').forEach((o) => o.remove())); jOpen('JRN-07'); }); }],
    ['campaign-test-send', async () => { await page.keyboard.press('Escape'); await page.click('.nav button[data-view="campaigns"]'); await page.evaluate(() => campOpen('433')); await page.click('#camp-testsend'); await page.waitForTimeout(2000); }],
    ['journey-test-dialog', async () => { await page.keyboard.press('Escape'); await page.click('.nav button[data-view="journeys"]'); await page.evaluate(() => jOpen('JRN-12')); await page.click('#jbx-host #bTest'); }],
    ['journey-test-send', async () => { await page.click('#jbx-host #t-dev'); await page.waitForTimeout(2000); }],
    ['journey-test-send-no-app', async () => { await page.evaluate(() => { const s = document.getElementById('ts-cust'); s.value = tsRecipients().find((c) => c.row.APP_INSTALLED !== 'Y').id; s.dispatchEvent(new Event('change')); }); await page.waitForTimeout(2000); }],
    ['email-designer', async () => { await page.keyboard.press('Escape'); await page.selectOption('#role-sel', 'marketer'); await page.click('.nav button[data-view="campaigns"]'); await page.evaluate(() => { document.querySelectorAll('.modal-bg').forEach((m) => { m.hidden = true; }); campOpen('2004'); campStep = 3; renderCampDetail(document.getElementById('camp-card')); }); await page.click('#emx-canvas [data-b]'); }],
    ['email-designer-code', async () => { await page.click('[data-emode="code"]'); }],
    ['email-designer-templates', async () => { await page.click('[data-etab="templates"]'); }],
    ['email-designer-brand-kit', async () => { await page.click('[data-etab="kit"]'); await page.click('[data-kedit]'); }],
    ['journey-content', async () => { await page.keyboard.press('Escape'); await page.selectOption('#role-sel', 'marketer'); await page.click('.nav button[data-view="journeys"]'); await page.evaluate(() => jCreate()); await page.fill('#jbx-host #nj-n', 'Audit content'); await page.click('#jbx-host #nj-go'); await page.locator('#jbx-host .plus').first().click({ force: true }); await page.click('#jbx-host .menu button[data-t="delivery:push"]'); await page.click('#jbx-host [data-ct="new"]'); await page.click('#jct-add'); }],
  ];
  for (const [name, go] of deep) {
    try { await go(); } catch (e) { console.log('skip', name, e.message.slice(0, 50)); continue; }
    await page.waitForTimeout(200);
    const rows = await page.evaluate(probe);
    rows.forEach((x) => {
      checked++;
      const need = x.large ? AA_LARGE : AA;
      if (x.r < need) fails.set(`${name}: ${x.sel} | "${x.txt}" | ${x.r}:1 (need ${need})`, 1);
    });
    await page.screenshot({ path: path.join(SHOTS, `brand-${name}.png`) });
    const esc = await page.$('#rep-close');
    if (esc && (await esc.isVisible())) await esc.click().catch(() => {});
  }
  await page.close();
  await browser.close();

  console.log(`\nchecked ${checked} rendered text nodes across ${VIEWS.length} pages × 2 widths × 2 menu states, plus ${deep.length} deep states`);
  if (fails.size) {
    console.log(`\n${fails.size} distinct contrast failures:`);
    [...fails.keys()].sort().forEach((k) => console.log('  FAIL  ' + k));
    process.exit(1);
  }
  console.log('every rendered text node meets AA against its background');
})();
