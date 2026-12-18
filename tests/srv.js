#!/usr/bin/env node
/**
 * Regression run for Surveys.
 *
 *   node tests/srv.js
 *
 * The Surveys page is the Survey module (decision SV7), rendered in a shadow
 * root on #srv-card; Playwright's CSS selectors pierce it. The run opens the
 * list and the templates, creates a survey from the empty template, adds an
 * NPS, a single-choice and a long-answer question, saves it, opens the
 * respondent preview, reads the results and export tabs of a seeded survey,
 * attaches the new survey to a push channel ({{SURVEY_LINK}}) and a pull
 * channel (rendered in the card) of a campaign, and follows Operation
 * analysis › Surveys back to the survey. Screenshots go to tests/shots/.
 * An empty error list is the pass condition.
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require('@playwright/test');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html') + '?notour';
const SHOTS = path.join(__dirname, 'shots');
const errors = [];
const check = (ok, what) => { console.log(`${ok ? '  ok  ' : '  FAIL'}  ${what}`); if (!ok) errors.push(what); };

async function open(browser, role = 'marketer', width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.on('pageerror', (e) => errors.push('page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.route('https://fonts.googleapis.com/**', (r) => r.abort());
  await page.goto(URL);
  await page.waitForSelector('.view.active');
  await page.selectOption('#role-sel', role);
  return page;
}
const S = '#srv-card ';

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  const p = await open(browser);

  // ---- list and templates
  await p.evaluate(() => showView('surveys'));
  await p.waitForSelector(S + '[data-act="newsv"]');
  const n0 = await p.evaluate(() => SURVEYS.length);
  check(n0 === 10, `the app reads ${n0} surveys from the module (10 seeded)`);
  check((await p.textContent(S + '#sx-app')).includes(`${n0} surveys`), 'the list counts the surveys');
  check(await p.evaluate(() => ['SRV-01', 'SRV-02', 'SRV-03'].every((id) => !!srvById(id))), 'the three surveys the demo campaigns carry are still there');
  await p.screenshot({ path: path.join(SHOTS, 'srv-list.png') });
  await p.click(S + '[data-act="lv"][data-v="list"]');
  check(await p.locator(S + 'table').count() > 0, 'List view shows a table');
  await p.click(S + '[data-act="lv"][data-v="grid"]');
  await p.click(S + '[data-act="list"][data-v="templates"]');
  check(await p.locator(S + '[data-act="usetpl"]').count() >= 10, 'Templates lists the ready-made and the team templates');
  await p.screenshot({ path: path.join(SHOTS, 'srv-templates.png') });
  await p.click(S + '[data-act="list"][data-v="surveys"]');

  // ---- create from the empty template
  await p.click(S + '[data-act="newsv"]');
  await p.click(S + '[data-act="crsel"][data-v="empty"]');
  await p.fill(S + '#cr-n', 'Store visit feedback');
  await p.screenshot({ path: path.join(SHOTS, 'srv-create.png') });
  await p.click(S + '[data-act="crgo"]');
  await p.waitForSelector(S + '[data-act="addq"][data-v="nps"]');
  for (const k of ['nps', 'single', 'comment']) await p.click(S + `[data-act="addq"][data-v="${k}"]`);
  const kinds = await p.evaluate(() => SRVX.state().ED.it.pages.flatMap((pg) => pg.qs.map((q) => q.k)));
  check(kinds.join() === 'nps,single,comment', `three questions on the page (${kinds.join()})`);
  check(await p.evaluate(() => SRVX.dirty()), 'the editor knows it has unsaved changes');
  await p.screenshot({ path: path.join(SHOTS, 'srv-editor.png') });
  await p.click(S + '#savebtn');
  check(!(await p.evaluate(() => SRVX.dirty())), 'Save stores the survey');
  const made = await p.evaluate(() => { const s = SURVEYS.find((x) => x.name === 'Store visit feedback'); return s && { id: s.id, types: s.qs.map((q) => q.type).join() }; });
  check(!!made && made.types === 'nps,single,text', `the new survey reaches the app as ${made && made.id} (${made && made.types})`);

  // ---- respondent preview
  await p.click(S + '[data-act="preview"]');
  await p.waitForSelector(S + '#sx-modal [role="dialog"]');
  check(await p.locator(S + '#pvform').count() === 1, 'Preview opens the survey as the respondent sees it');
  await p.screenshot({ path: path.join(SHOTS, 'srv-preview.png') });
  await p.click(S + '#sx-modal [data-act="close"]');

  // ---- style and settings render
  for (const t of ['style', 'settings']) { await p.click(S + `[data-act="tab"][data-v="${t}"]`); await p.screenshot({ path: path.join(SHOTS, `srv-${t}.png`) }); }
  await p.click(S + '[data-act="back"]');

  // ---- results and export of a seeded survey
  await p.evaluate(() => SRVX.open('SRV-01'));
  await p.click(S + '[data-act="tab"][data-v="results"]');
  const res = await p.textContent(S + '#sx-app');
  check(/Responses\s*318/.test(res) && res.includes('Promoters'), 'Results: responses and the NPS split of Renewal NPS');
  check(res.includes('active campaign'), 'the survey knows a live campaign carries it');
  await p.screenshot({ path: path.join(SHOTS, 'srv-results.png') });
  await p.click(S + '[data-act="tab"][data-v="export"]');
  check(await p.locator(S + '[data-act="xrun"]').count() === 1, 'Export tab offers a run');
  await p.screenshot({ path: path.join(SHOTS, 'srv-export.png') });
  await p.click(S + '[data-act="back"]');

  // ---- attach to a campaign: link on push, card on pull
  await p.click('.nav button[data-view="campaigns"]');
  await p.click('#camp-new');
  await p.fill('#cc-name', 'Survey carrier');
  await p.click('[data-reach="push"]'); await p.click('[data-reach="pull"]');
  await p.click('#cc-start');
  await p.evaluate(() => { campStep = 3; renderCampaigns(); });
  await p.selectOption('[data-pk="survey"][data-pi="0"]', made.id);
  check(await p.locator('.srv-param[data-pi="0"]').count() === 1, 'SMS: the {{SURVEY_LINK}} chip appears');
  await p.click('#camp-chtabs [data-chtab]:nth-child(2)'); // each channel's content is its own tab
  await p.selectOption('[data-pk="survey"][data-pi="1"]', made.id);
  check(await p.locator('#pv-1 .srv-form').count() === 1, 'In-App: the questions render inside the card');
  await p.screenshot({ path: path.join(SHOTS, 'srv-attach.png'), fullPage: true });
  await p.click('#camp-saveclose');
  await p.evaluate(() => showView('surveys'));
  const used = await p.evaluate((id) => { const st = SRVX.state(); const it = st.S.items.find((i) => i.name === 'Store visit feedback'); return it.campaigns.map((c) => c.name).join(); }, made.id);
  check(used.includes('Survey carrier'), `the survey lists the campaign that carries it (${used})`);

  // ---- Operation analysis › Surveys, and back to the survey
  await p.click('.nav button[data-view="opsan"]');
  await p.click('[data-opt="srv"]');
  await p.selectOption('#ops-srv', 'SRV-01');
  check(await p.locator('#ops-card .ops-srv').count() > 0, 'Operation analysis › Surveys renders the seeded survey');
  await p.click('#ops-srvopen');
  check((await p.textContent(S + '#sx-app')).includes('Renewal NPS'), 'Open survey lands on the survey in the module');

  check(await p.locator('#srvx-back').isVisible() && await p.locator('#srvx-add').count() === 0, 'it opens with a way back to Operation analysis and nothing to add');
  await p.click('#srvx-back');
  check(await p.evaluate(() => curView) === 'opsan', 'Back returns to Operation analysis');

  // ---- no Surveys page (SV8): a survey is created from the campaign channel and added to it
  check(await p.locator('.nav button[data-view="surveys"]').count() === 0, 'the menu has no Surveys entry');
  await p.click('.nav button[data-view="campaigns"]');
  await p.evaluate(() => { campOpen('2004'); campStep = 3; renderCampaigns(); });
  await p.click('[data-srvnew]');
  check(await p.evaluate(() => curView) === 'surveys' && /Create survey/.test(await p.textContent('#srvx-top')), '+ New survey opens the survey creation, with Add to campaign');
  check(/Campaign.*Survey/s.test(await p.textContent('#crumb')) && await p.locator('.nav button[data-view="campaigns"].active').count() === 1, 'the breadcrumb and the menu stay on Campaign');
  await p.click('#srvx-add');
  check(await p.evaluate(() => curView) === 'surveys', 'Add is refused while there is no survey yet');
  await p.click(S + '[data-act="crsel"] >> nth=0');
  await p.fill(S + '#cr-n', 'Upgrade follow-up');
  await p.click(S + '[data-act="crgo"]');
  await p.screenshot({ path: path.join(SHOTS, 'srv-from-campaign.png') });
  await p.click('#srvx-add');
  const att = await p.evaluate(() => ({ v: curView, step: campStep, name: (srvById(campDraft.plans.find((x) => x.survey).survey) || {}).name }));
  check(att.v === 'campaigns' && att.step === 3 && att.name === 'Upgrade follow-up', `Add to campaign attaches it and returns to the step (${JSON.stringify(att)})`);
  await p.click('[data-srvedit]');
  check(/Edit survey/.test(await p.textContent('#srvx-top')) && (await p.textContent(S + '#sx-app')).includes('Upgrade follow-up'), 'Edit opens the attached survey');
  await p.click('#srvx-cancel');
  check(await p.evaluate(() => curView) === 'campaigns', 'Cancel returns to the campaign');
  // ---- and from a journey Delivery step
  await p.click('.nav button[data-view="journeys"]');
  const sid = await p.evaluate(() => { const s = JBX.cur().steps.find((x) => x.type === 'delivery'); JBX.select(s.id); return s.id; });
  await p.evaluate(() => JBX.root.querySelectorAll('details').forEach((d) => { d.open = true; }));
  await p.click('#jbx-host [data-sv="new"]');
  await p.click(S + '[data-act="crsel"] >> nth=0');
  await p.fill(S + '#cr-n', 'Journey feedback');
  await p.click(S + '[data-act="crgo"]');
  await p.click('#srvx-add');
  const js = await p.evaluate((i) => ({ v: curView, name: (srvById(JBX.cur().steps.find((x) => x.id === i).delivery.surveyId) || {}).name }), sid);
  check(js.v === 'journeys' && js.name === 'Journey feedback', `Add to journey attaches it to the Delivery step (${JSON.stringify(js)})`);

  // ---- nothing is kept in browser storage, and no real name is on the page
  check(await p.evaluate(() => Object.keys(localStorage).every((k) => !/survey/i.test(k))), 'the module keeps nothing in browser storage');

  await browser.close();
  console.log(errors.length ? '\nerrors:\n' + errors.map((e) => '  ' + e).join('\n') : '\nerrors: none');
  process.exit(errors.length ? 1 : 0);
})();
