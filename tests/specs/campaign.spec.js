// @ts-check
const { test, expect, setRole } = require('./fixtures');

const STEPS = ['Info', 'Targeting', 'Offer', 'Channel & content', 'Communication rules', 'Schedule', 'Approval', 'Summary'];

/** Pick a goal from the header chip's popover. */
async function pickGoal(app, goal) {
  await app.locator('#camp-goalchip').click();
  await app.locator(`#camp-goalpop [data-goal="${goal}"]`).click();
}

/** + New campaign opens the creation screen; its skip link goes straight to an empty form. */
async function openNewCampaign(app) {
  await app.locator('.nav button[data-view="campaigns"]').click();
  await app.locator('#camp-new').click();
  await app.locator('#cc-skip').click();
  await expect(app.locator('#camp-card .stepper')).toBeVisible();
}

test.describe('campaign creation screen', () => {
  test('+ New campaign opens a centred creation screen without the stepper', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-new').click();
    await expect(app.locator('#camp-card h2')).toHaveText('Create your campaign');
    await expect(app.locator('#camp-card .stepper')).toHaveCount(0);
    await expect(app.locator('#cc-name')).toBeFocused();
    await expect(app.locator('#camp-card [data-obj]')).toHaveCount(5);
    await expect(app.locator('#camp-card [data-reach]')).toHaveCount(2);
    await expect(app.locator('#camp-card [data-cctpl]')).toHaveCount(3);
    const w = await app.locator('#camp-card .cc').evaluate((el) => el.getBoundingClientRect().width);
    expect(w).toBeLessThanOrEqual(720);
  });

  test('Start building needs a name, then lands on Info with the choices applied', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-new').click();
    await app.locator('#cc-start').click();
    await expect(app.locator('#toast div').first()).toContainText('Name is required');
    await expect(app.locator('#camp-card .stepper')).toHaveCount(0);

    await app.locator('#cc-name').fill('Win-back by app card');
    await app.locator('#camp-card [data-obj="Winback"]').click();
    await app.locator('#camp-card [data-reach="pull"]').click();
    await app.locator('#cc-start').click();

    await expect(app.locator('#camp-card .stepper button.on')).toContainText('Info');
    await expect(app.locator('#camp-card input[data-k="name"]')).toHaveValue('Win-back by app card');
    // The goal is asked once: it is a header chip, not a field of the Info step.
    await expect(app.locator('#camp-goalchip')).toHaveText(/Goal: Winback/);
    await expect(app.locator('#camp-card .typechip')).toHaveText('Offer');
    await expect(app.locator('#camp-card [data-goal], #camp-card select[data-k="type"], #camp-card select[data-k="category"], #camp-card select[data-k="sub"]')).toHaveCount(0);
    await expect(app.locator('#camp-card .chgrp')).toHaveClass(/pull-on/);
  });

  test('goal and reach are optional, and push and pull can be picked together (C23)', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-new').click();
    // Nothing is chosen for the marketer.
    await expect(app.locator('#camp-card .cc-card.on')).toHaveCount(0);
    await expect(app.locator('#camp-card .cc-l').nth(0)).toContainText('optional');
    await expect(app.locator('#camp-card .cc-l').nth(1)).toContainText('optional');
    // Name alone is enough: no goal, no channel.
    await app.locator('#cc-name').fill('Name only');
    await app.locator('#cc-start').click();
    await expect(app.locator('#camp-goalchip')).toHaveText(/Set goal/);
    await expect(app.locator('#camp-card [data-ch].on')).toHaveCount(0);

    // Both reach cards, and a click on a chosen one clears it.
    await app.locator('#camp-back').click();
    await app.locator('#camp-new').click();
    await app.locator('#cc-name').fill('SMS and app card');
    await app.locator('#camp-card [data-reach="push"]').click();
    await app.locator('#camp-card [data-reach="pull"]').click();
    await expect(app.locator('#camp-card [data-reach].on')).toHaveCount(2);
    await app.locator('#camp-card [data-reach="pull"]').click();
    await expect(app.locator('#camp-card [data-reach].on')).toHaveCount(1);
    await app.locator('#camp-card [data-reach="pull"]').click();
    await app.locator('#cc-start').click();
    await expect(app.locator('#camp-card [data-ch="sms"]')).toHaveClass(/on/);
    await expect(app.locator('#camp-card [data-ch="inapp"]')).toHaveClass(/on/);

    // In Info a channel of the other group is added without a refusal.
    await app.locator('#camp-card [data-ch="email"]').click();
    await app.locator('#camp-card [data-ch="wsc"]').click();
    await expect(app.locator('#camp-card [data-ch].on')).toHaveCount(4);
    await expect(app.locator('#camp-card .chgrp')).toHaveClass(/push-on/);
    await expect(app.locator('#camp-card .chgrp')).toHaveClass(/pull-on/);
    // Schedule says which channels it applies to.
    await app.evaluate(() => { campStep = 5; renderCampaigns(); });
    await expect(app.locator('#camp-pullnote')).toContainText('In-App, WSC are not sent');
  });

  test('the campaign type can be chosen on the creation screen and changed in the header (C25)', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-new').click();
    await expect(app.locator('#camp-card [data-cctype]')).toHaveText([/^Offer/, /^Information/, /^Loyalty/, /^Universal/, /^Event/, /^Survey/]);
    await expect(app.locator('#camp-card [data-cctype].on')).toHaveCount(0);
    // A goal suggests the type…
    await app.locator('#camp-card [data-obj="Informational"]').click();
    await expect(app.locator('#camp-card [data-cctype].on')).toHaveText(/^Information/);
    await app.locator('#camp-card [data-obj="Retention"]').click();
    await expect(app.locator('#camp-card [data-cctype].on')).toHaveText(/^Offer/);
    // …and the marketer can choose another.
    await app.locator('#camp-card [data-cctype="Loyalty"]').click();
    await app.locator('#cc-name').fill('Points for renewals');
    await app.locator('#cc-start').click();
    await expect(app.locator('#camp-typechip')).toHaveText('Loyalty');
    await expect(app.locator('#camp-goalchip')).toHaveText(/Goal: Retention/);
    // Every type keeps every step (C38); the type only changes what is required.
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
    await app.locator('#camp-typechip').click();
    await expect(app.locator('#camp-typepop [data-ctype]')).toHaveCount(6);
    await app.locator('#camp-typepop [data-ctype="Information"]').click();
    await expect(app.locator('#camp-typechip')).toHaveText('Information');
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
    await expect(app.locator('#camp-card .stepper .spos')).toContainText('of 5');
    await app.locator('#camp-typechip').click();
    await app.locator('#camp-typepop [data-ctype="Universal"]').click();
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
    // The list's Type filter offers the six types.
    await app.locator('#camp-back').click();
    for (const t of ['Offer', 'Information', 'Loyalty', 'Universal', 'Event', 'Survey']) await expect(app.locator('#camp-card .chipbar').first()).toContainText(t);
  });

  test('a Universal campaign reaches everyone unless a segment narrows it (C38)', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-new').click();
    await app.locator('#cc-name').fill('Everyone hears it');
    await app.locator('#camp-card [data-cctype="Universal"]').click();
    await app.locator('#cc-start').click();
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
    await expect(app.locator('#camp-card .stepper .spos')).toContainText('of 5');
    // Targeting is shown, and says it is optional.
    await app.locator('#camp-next').click();
    await expect(app.locator('#camp-card .stepper button.on')).toContainText('Targeting');
    await expect(app.locator('#camp-optnote')).toContainText('reaches every customer');
    const all = await app.evaluate(() => campAudience(campDraft).count);
    expect(all).toBeGreaterThan(20);
    // A segment narrows it, and the step turns green.
    await app.locator('#camp-card [data-tgadd][data-mode="Include"]').first().click();
    const some = await app.evaluate(() => campAudience(campDraft).count);
    expect(some).toBeLessThan(all);
    await expect(app.locator('#camp-card .stepper button[data-step="1"]')).toHaveClass(/done/);
    // Back to Offer type: Targeting returns.
    await app.locator('#camp-typechip').click();
    await app.locator('#camp-typepop [data-ctype="Offer"]').click();
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
  });

  test('tags: up to ten on the campaign, filterable in the list (C28)', async ({ app }) => {
    await openNewCampaign(app);
    await app.locator('#camp-card input[data-k="name"]').fill('Tagged');
    for (const t of ['Autumn', 'Prepaid']) { await app.locator('#camp-tag-in').fill(t); await app.locator('#camp-tag-in').press('Enter'); }
    await app.locator('#camp-tag-in').fill('autumn'); await app.locator('#camp-tag-in').press('Enter');
    await expect(app.locator('#camp-tags .chip')).toHaveCount(2);
    await app.locator('#camp-tags [data-rmtag="1"]').click();
    await expect(app.locator('#camp-tags .chip')).toHaveCount(1);
    for (let i = 0; i < 9; i++) { await app.locator('#camp-tag-in').fill('t' + i); await app.locator('#camp-tag-in').press('Enter'); }
    await expect(app.locator('#camp-tags .chip')).toHaveCount(10);
    await expect(app.locator('#camp-tag-in')).toHaveCount(0);
    await app.locator('#camp-saveclose').click();
    await app.locator('#camp-adv').click();
    await app.locator('#camp-card select[data-f="tag"]').selectOption('Autumn');
    await expect(app.locator('#camp-table tbody tr.row')).toHaveCount(1);
    await expect(app.locator('#camp-table tbody tr.row')).toContainText('Tagged');
  });

  test('WhatsApp is a push channel with its own content and lands on Messages in Send test (C30)', async ({ app }) => {
    await openNewCampaign(app);
    await app.locator('#camp-card input[data-k="name"]').fill('WhatsApp nudge');
    await expect(app.locator('#camp-card .chgrp .push [data-ch="whatsapp"]')).toBeVisible();
    await app.locator('#camp-card [data-ch="sms"]').click(); // the Skip form starts on SMS
    await app.locator('#camp-card [data-ch="whatsapp"]').click();
    await app.evaluate(() => { campStep = 3; renderCampaigns(); });
    await expect(app.locator('#camp-card .card-h h2', { hasText: 'WhatsApp' })).toBeVisible();
    await expect(app.locator('#camp-card .card-h .pill.warn')).toHaveText('no content');
    await app.locator('[data-slot="body"][data-pi="0"][data-v="A"]').fill('Hi {{FIRST_NAME}}, your bonus is ready.');
    await app.locator('[data-slot="cta"][data-pi="0"][data-v="A"]').fill('Get it');
    await expect(app.locator('#camp-card .card-h .pill.ok')).toHaveText('content ready');
    await expect(app.locator('#pv-0')).toContainText('business account');
    await expect(app.locator('#pv-0')).toContainText('Get it');
    await app.locator('#camp-testsend').click();
    await expect(app.locator('#ts-modal [data-surf="sms"]')).toContainText('your bonus is ready');
  });

  test('the Order channel has no content: it asks for a product and a discount (C31)', async ({ app }) => {
    await openNewCampaign(app);
    await app.locator('#camp-card input[data-k="name"]').fill('Order it');
    await app.locator('#camp-card [data-ch="sms"]').click(); // the Skip form starts on SMS
    await app.locator('#camp-card .chgrp .actn [data-ch="order"]').click();
    await app.evaluate(() => { campStep = 3; renderCampaigns(); });
    await expect(app.locator('#camp-card [data-slot]')).toHaveCount(0);
    await expect(app.locator('#camp-card [data-pk="content"]')).toHaveCount(0);
    await expect(app.locator('#camp-card .card-h .pill.warn')).toHaveText('no product');
    expect(await app.evaluate(() => campDraft.plans.flatMap((p, i) => planMissing(p, i).map(x => x.t)))).toEqual(['Order: no product chosen']);
    await app.locator('[data-ord="product"]').selectOption({ index: 1 });
    await expect(app.locator('#camp-card .card-h .pill.ok')).toHaveText('order ready');
    await app.locator('[data-ord="dtype"]').selectOption('pct');
    await expect(app.locator('#camp-card .card-h .pill.warn')).toHaveText('discount incomplete');
    await app.locator('[data-ord="dval"]').fill('20');
    await expect(app.locator('#camp-card .card-h .pill.ok')).toHaveText('order ready');
    await expect(app.locator('#pv-0')).toContainText('20% off');
    await expect(app.locator('#pv-0')).toContainText('No message is sent');
    // The schedule covers the order, and Summary reads it back.
    await app.evaluate(() => { campStep = 5; renderCampaigns(); });
    await expect(app.locator('#camp-ordnote')).toBeVisible();
    await app.evaluate(() => { campStep = 7; renderCampaigns(); });
    await expect(app.locator('#camp-card dl.kv').last()).toContainText('20% off');
  });

  test('the Schedule step has a send calendar (C36)', async ({ app }) => {
    await openNewCampaign(app);
    await app.evaluate(() => { campDraft.name = 'Calendar test'; campDraft.channels = ['sms']; campStep = 5; renderCampaigns(); });
    // other campaigns' sends are there before anything is chosen; this campaign is not
    await expect(app.locator('#cal-title')).toHaveText('September 2026');
    await expect(app.locator('#camp-cal .scal-day.today')).toHaveAttribute('data-cald', '2026-09-14');
    expect(await app.locator('#camp-cal .scal-grid .scal-ev:not(.own)').count()).toBeGreaterThan(10);
    await expect(app.locator('#camp-cal .scal-grid .scal-ev.own')).toHaveCount(0);
    await expect(app.locator('#cal-note')).toContainText('Choose Run now or Schedule');
    // Run now: once, on today
    await app.locator('#camp-card [data-strig="Run now"]').click();
    await expect(app.locator('#camp-cal .scal-day.today .scal-ev.own')).toHaveCount(1);
    // Schedule · Once: a click on a day sets the date
    await app.locator('#camp-card [data-strig="Schedule"]').click();
    await app.locator('#camp-card [data-sk="type"]').selectOption('Once');
    await app.locator('#camp-cal button.scal-day[data-cald="2026-09-23"]').click();
    await expect(app.locator('#camp-card [data-sk="date"]')).toHaveValue('2026-09-23');
    await expect(app.locator('#camp-cal [data-cald="2026-09-23"] .scal-ev.own')).toHaveCount(1);
    await expect(app.locator('#camp-cal .scal-grid .scal-ev.own')).toHaveCount(1);
    // weekly view, next week, back to today
    await app.locator('#camp-cal [data-calview="week"]').click();
    await expect(app.locator('#camp-cal .scal-day')).toHaveCount(7);
    await app.locator('#cal-next').click();
    await expect(app.locator('#cal-title')).toHaveText('Sep 21 – Sep 27, 2026');
    await app.locator('#cal-today').click();
    await expect(app.locator('#camp-cal .scal-day.today')).toHaveCount(1);
    // channel filter keeps only campaigns that send on that channel
    await app.locator('#camp-cal [data-calview="month"]').click();
    await app.locator('#camp-cal [data-calch="email"]').click();
    await expect(app.locator('#camp-cal .scal-grid .scal-ev.own')).toHaveCount(0);
  });

  test('the promo code is offered with manual offers only (C34)', async ({ app }) => {
    await openNewCampaign(app);
    await app.evaluate(() => { campStep = 2; renderCampaigns(); });
    await app.locator('#camp-card [data-strat="Manual"]').click();
    await app.locator('#promo-on').click();
    await app.locator('#camp-card [data-pkind="Generic"]').click();
    await app.locator('#promo-code').selectOption('WELCOME5');
    await app.locator('#camp-card [data-strat="NBO"]').click();
    await expect(app.locator('#promo-on')).toHaveCount(0);
    await expect(app.locator('#camp-card')).not.toContainText('Promo code');
    await app.locator('#camp-card [data-strat="Manual"]').click();
    await expect(app.locator('#promo-code')).toHaveValue('WELCOME5');
  });

  test('promo codes are personal, generic or hybrid, chosen from defined codes (C35)', async ({ app }) => {
    await openNewCampaign(app);
    await app.evaluate(() => { campStep = 2; renderCampaigns(); });
    await app.locator('#camp-card [data-strat="Manual"]').click();
    // off by default: no kinds, nothing asked
    await expect(app.locator('#promo-on')).toHaveAttribute('aria-checked', 'false');
    await expect(app.locator('#camp-card [data-pkind]')).toHaveCount(0);
    await app.locator('#promo-on').click();
    await expect(app.locator('#camp-card [data-pkind]')).toHaveCount(3);
    expect(await app.evaluate(() => promoMissing(campDraft))).toMatch(/choose how the code is shared/);
    // personal: a pool, with a warning when it has too few codes
    await app.locator('#camp-card [data-pkind="Personal"]').click();
    await app.locator('#promo-code').selectOption('SPRING27');
    await expect(app.locator('#promo-warn')).toContainText('Not enough codes');
    expect(await app.evaluate(() => campReady(campDraft).missing.some((m) => /SPRING27/.test(m.t)))).toBe(true);
    await app.locator('#promo-code').selectOption('RENEW10');
    await expect(app.locator('#promo-warn')).toHaveCount(0);
    await expect(app.locator('#promo-ready')).toContainText('4,800 codes ready');
    // generic: usage limit shown; Manage codes creates one and selects it
    await app.locator('#camp-card [data-pkind="Generic"]').click();
    await expect(app.locator('#promo-code')).toHaveValue('');
    await app.locator('#promo-manage').click();
    await app.locator('#pm-code').fill('demo99');
    await app.locator('#pm-limit').fill('300');
    await app.locator('#pm-save').click();
    await expect(app.locator('#promo-dlg')).toHaveCount(0);
    await expect(app.locator('#promo-code')).toHaveValue('DEMO99');
    await expect(app.locator('#promo-limit')).toContainText('Usage limit: 300');
    // quantity: how many uses this campaign may take; above what is left on the code is a readiness item
    await app.locator('#promo-qty').fill('200');
    await app.locator('#promo-qty').dispatchEvent('change');
    await expect(app.locator('#promo-qtywarn')).toHaveCount(0);
    expect(await app.evaluate(() => promoMissing(campDraft))).toBe('');
    await app.locator('#promo-qty').fill('500');
    await app.locator('#promo-qty').dispatchEvent('change');
    await expect(app.locator('#promo-qtywarn')).toContainText('above the 300 uses left');
    expect(await app.evaluate(() => promoMissing(campDraft))).toMatch(/quantity 500/);
    await app.locator('#promo-qty').fill('');
    await app.locator('#promo-qty').dispatchEvent('change');
    await expect(app.locator('#promo-qtywarn')).toHaveCount(0);
    // a code another campaign uses cannot be deleted
    await app.evaluate(() => { CAMPAIGNS[0].promo = { on: true, kind: 'Generic', code: 'WELCOME5', valid: '' }; });
    await app.locator('#promo-manage').click();
    await app.locator('#pm-sel').selectOption('WELCOME5');
    await expect(app.locator('#pm-del')).toBeDisabled();
    await app.locator('#pm-cancel').click();
    // hybrid
    await app.locator('#camp-card [data-pkind="Hybrid"]').click();
    await app.locator('#promo-code').selectOption('AUTUMN26');
    expect(await app.evaluate(() => promoMissing(campDraft))).toBe('');
  });

  test('offers are ticked in a table of offers and benefits (C42)', async ({ app }) => {
    await openNewCampaign(app);
    await app.evaluate(() => { campStep = 2; renderCampaigns(); });
    const manual = app.locator('#camp-card [data-strat="Manual"]');
    if (await manual.count()) await manual.click();
    await expect(app.locator('#of-count')).toHaveText('0 offers - 0 benefits (max 100)');
    // search narrows the rows; select-all ticks what is shown
    await app.locator('#of-q').fill('top-up');
    await expect(app.locator('#of-table tr[data-ofkey]:not([hidden])')).toHaveCount(2);
    await app.locator('#of-all').check();
    await expect(app.locator('#of-count')).toHaveText('1 offer - 2 benefits (max 100)');
    await app.locator('#of-q').fill('');
    // an offer without a benefit counts as an offer only
    await app.locator('#of-cat').selectOption('Service');
    await app.locator('#of-table tr[data-ofkey]:not([hidden]) input').check();
    await expect(app.locator('#of-count')).toHaveText('2 offers - 2 benefits (max 100)');
    // Paste IDs adds by id and says what it did not find
    await app.locator('[data-oftab="paste"]').click();
    await app.locator('#of-paste').fill('OFR-1071, OFR-9999');
    await app.locator('#of-pasteadd').click();
    await expect(app.locator('#of-pastemsg')).toHaveText('1 offer added · not found: OFR-9999');
    // Done shows the ranked list
    await app.locator('#of-done').click();
    await expect(app.locator('#camp-card td[data-benefit]')).toHaveText(['+10% top-up bonus · 7 days', '+15% top-up bonus · 3 days', 'No benefits', '1 GB + 100 min gift · 14 days']);
    await app.locator('#camp-card [data-rmo="0"]').click();
    await app.locator('#camp-card [data-rmo="0"]').click();
    expect(await app.evaluate(() => campDraft.offers)).toEqual(['OFR-1060', 'OFR-1071']);
    await app.locator('#of-edit').click();
    await expect(app.locator('#of-table')).toBeVisible();
  });

  test('Calculate shows its result in the Target audience box (C41)', async ({ app }) => {
    await app.evaluate(() => { showView('campaigns'); campOpen('433'); campStep = 1; renderCampaigns(); });
    await expect(app.locator('#tg-result')).toBeHidden();
    await app.locator('#tg-calc').click();
    await expect(app.locator('#tg-result .tgres-main b')).toHaveText('12');
    await expect(app.locator('#tg-result')).toContainText('customers will be reached');
    await expect(app.locator('#tg-result')).toContainText('in the included segments');
    await expect(app.locator('.toast', { hasText: 'calculated' })).toHaveCount(0);
    // a change to the target marks the result as out of date
    await app.locator('#camp-card [data-rm="1"]').click();
    await expect(app.locator('#tg-result')).toContainText('The target changed');
  });

  test('stop and delete from the list; approval before the start date waits (C27)', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    // A marketer sees Stop disabled, and can delete a draft.
    await app.locator('#camp-table [data-cmore="3310"]').click();
    await expect(app.locator('#camp-table [data-cstop="3310"]')).toBeDisabled();
    await app.locator('#camp-table [data-cmore="2613"]').click();
    await app.locator('#camp-table [data-cdel="2613"]').click();
    await expect(app.locator('#camp-confirm')).toContainText('Delete this draft?');
    await app.locator('#camp-confirm-no').click();
    expect(await app.evaluate(() => CAMPAIGNS.some((c) => c.id === '2613'))).toBe(true);
    await app.locator('#camp-table [data-cmore="2613"]').click();
    await app.locator('#camp-table [data-cdel="2613"]').click();
    await app.locator('#camp-confirm-yes').click();
    expect(await app.evaluate(() => CAMPAIGNS.some((c) => c.id === '2613'))).toBe(false);
    // An active campaign has no Delete.
    await expect(app.locator('#camp-table [data-cdel="3310"]')).toHaveCount(0);

    // The approver stops a running campaign…
    await setRole(app, 'approver');
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-table [data-cmore="3310"]').click();
    await app.locator('#camp-table [data-cstop="3310"]').click();
    await app.locator('#camp-confirm-yes').click();
    await expect(app.locator('#camp-table tr[data-id="3310"] .pill')).toHaveText('Stopped');
    await expect(app.locator('#camp-table [data-cstop="3310"]')).toHaveCount(0);
    // …and approving a campaign that starts later leaves it waiting for its start date.
    await app.locator('#camp-table [data-open="2004"]').click();
    await app.evaluate(() => { campStep = 6; renderCampaigns(); });
    await app.locator('#camp-activate').click();
    expect(await app.evaluate(() => CAMPAIGNS.find((c) => c.id === '2004').status)).toBe('Waiting for start date');
    await app.locator('#camp-back').click();
    await app.locator('#camp-card .fchip[data-v="Waiting for start date"]').click();
    await expect(app.locator('#camp-table tbody tr.row')).toHaveCount(1);
    await expect(app.locator('#camp-table [data-results="2004"]')).toHaveCount(0);
  });

  test('Summary exports the campaign as a PDF through the print dialog', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-table [data-open="3310"]').click();
    await app.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed += document.body.classList.contains('print-camp') ? 1 : 0; }; campStep = 7; renderCampaigns(); });
    await app.locator('#camp-pdf').click();
    expect(await app.evaluate(() => window.__printed)).toBe(1);
  });

  test('a template opens a copy of a recent campaign', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-new').click();
    const first = app.locator('#camp-card [data-cctpl]').first();
    const name = (await first.locator('b').textContent()).trim();
    await first.click();
    await expect(app.locator('#camp-card .stepper')).toBeVisible();
    await expect(app.locator('#camp-card input[data-k="name"]')).toHaveValue(name + ' (copy)');
  });
});

test.describe('campaign wizard', () => {
  test('the list filters by the search box', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    const rows = app.locator('#camp-table tbody tr.row');
    const all = await rows.count();
    expect(all).toBeGreaterThan(0);

    await app.locator('#camp-q').fill('Win-back 20%');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('Win-back 20% discount');
  });

  test('every campaign type shows eight steps; the offer is optional for an Information campaign (C38)', async ({ app }) => {
    await openNewCampaign(app);
    const stepper = app.locator('#camp-card .stepper button');
    // Skip — go straight to the form: no goal yet.
    await expect(app.locator('#camp-goalchip')).toHaveText(/Set goal/);
    await expect(app.locator('#camp-goalchip')).toHaveClass(/unset/);

    // An Offer campaign can use every step.
    await pickGoal(app, 'Retention');
    await expect(app.locator('#camp-goalchip')).toHaveText(/Goal: Retention/);
    await expect(stepper).toHaveCount(STEPS.length);
    await expect(stepper.nth(2)).toBeEnabled();
    await expect(app.locator('#camp-card .stepper')).toContainText('Step 1 of 8');

    // An Information campaign keeps the Offer step; it is optional and not counted.
    await pickGoal(app, 'Informational');
    await expect(app.locator('#camp-card .typechip')).toHaveText('Information');
    const offer = stepper.nth(2);
    await expect(offer).toBeVisible();
    await expect(offer).toBeEnabled();
    await expect(offer).toHaveAttribute('title', 'Optional for this campaign type');
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
    await expect(app.locator('#camp-card .stepper .sconn')).toHaveCount(7);
    await expect(app.locator('#camp-card .stepper')).toContainText('Step 1 of 8');
    await expect(app.locator('#camp-card .stepper .spos')).toContainText('of 5');
    await offer.click();
    await expect(app.locator('#camp-optnote')).toContainText('does not need an offer');
    // Visited and left empty, an optional step is not amber.
    await stepper.nth(0).click();
    await expect(offer).not.toHaveClass(/todo/);
  });

  test('the stepper colours follow readiness, not visits, and never block', async ({ app }) => {
    await openNewCampaign(app);
    const step = (i) => app.locator(`#camp-card .stepper button[data-step="${i}"]`);
    const name = app.locator('#camp-card input[data-k="name"]');

    // Filling the Info step's required parts turns it green without leaving it.
    await expect(step(0)).not.toHaveClass(/done/);
    await name.fill('Stepper check');
    await expect(step(0)).toHaveClass(/done/);
    await expect(step(0)).toHaveClass(/on/);
    await expect(step(0).locator('i')).toHaveText('✓');
    await expect(app.locator('#camp-card .stepper .sconn').first()).toHaveClass(/ok/);
    await expect(name).toBeFocused();
    await expect(app.locator('#camp-card .stepper')).toContainText('Ready to submit: 1 of 6');
    // Clearing it turns it back.
    await name.fill('');
    await expect(step(0)).not.toHaveClass(/done/);
    await expect(app.locator('#camp-card .stepper .sconn').first()).not.toHaveClass(/ok/);
    await name.fill('Stepper check');

    // A visited step that still needs something is amber, not green; an unvisited one is neither.
    await step(1).click();
    await step(3).click();
    await expect(step(1)).toHaveClass(/todo/);
    await expect(step(1)).not.toHaveClass(/done/);
    await expect(step(5)).not.toHaveClass(/todo|done/);
    // Nothing blocks: any step can be clicked.
    await step(7).click();
    await expect(step(7)).toHaveClass(/on/);
    await expect(step(7)).not.toHaveClass(/done/);
  });

  test('the name is required before leaving the Info step', async ({ app }) => {
    await openNewCampaign(app);
    await app.locator('#camp-next').click();

    await expect(app.locator('#toast div').first()).toContainText('Name is required');
    await expect(app.locator('#camp-card .stepper button.on')).toContainText('Info');

    await app.locator('#camp-card input[data-k="name"]').fill('Regression test campaign');
    await app.locator('#camp-next').click();
    await expect(app.locator('#camp-card .stepper button.on')).toContainText('Targeting');
  });

  test('readiness counts six things the maker does; the side panel is gone; approval is a state', async ({ app }) => {
    await openNewCampaign(app);
    await expect(app.locator('#camp-ready')).toHaveCount(0);
    await expect(app.locator('#camp-card .stepper')).toContainText('Ready to submit: 0 of 6');
    await pickGoal(app, 'Informational');
    await expect(app.locator('#camp-card .stepper')).toContainText('Ready to submit: 0 of 5');
    // The stepper tooltip says what is missing, in plain words.
    await expect(app.locator('#camp-card .stepper button[data-step="0"]')).toHaveAttribute('title', /Give the campaign a name/);
    await expect(app.locator('#camp-card .stepper button[data-step="3"]')).toHaveAttribute('title', /SMS: message is empty/);

    // Approval is the approver's action: the step shows its state, never counted as an item.
    await app.locator('#camp-back').click();
    const approval = async (id) => { await app.locator('#camp-q').fill(id); await app.locator(`#camp-table tr.row[data-id="${id}"]`).click(); return app.locator('#camp-card .stepper button[data-step="6"]'); };
    await expect(await approval('2004')).toHaveClass(/pend/);
    await expect(app.locator('#camp-card .stepper')).toContainText('Ready to submit: 6 of 6');
    await app.locator('#camp-back').click();
    await expect(await approval('2613')).toHaveClass(/rej/);
    await app.locator('#camp-back').click();
    await expect(await approval('433')).toHaveClass(/done/);
  });

  test('Communication rules and Schedule need an explicit choice; nothing is preselected', async ({ app }) => {
    await openNewCampaign(app);
    const step = (i) => app.locator(`#camp-card .stepper button[data-step="${i}"]`);
    await step(4).click();
    await expect(app.locator('#camp-rmode .tcard.on')).toHaveCount(0);
    await expect(step(4)).not.toHaveClass(/done/);
    await app.locator('#camp-rmode [data-rmode="standard"]').click();
    await expect(step(4)).toHaveClass(/done/);
    await expect(app.locator('#camp-card .stdrules')).toContainText('Pre-sent period');
    await app.locator('#camp-rmode [data-rmode="custom"]').click();
    await expect(app.locator('#camp-card [data-ck="override"]')).toBeVisible();

    await step(5).click();
    await expect(app.locator('#camp-strig .tcard.on')).toHaveCount(0);
    await expect(step(5)).toHaveAttribute('title', /Choose Run now or Schedule/);
    await app.locator('#camp-strig [data-strig="Schedule"]').click();
    await expect(step(5)).toHaveClass(/done/);
    await expect(app.locator('#camp-card [data-sk="time"]')).toBeVisible();
  });

  test('missing fields are marked only after leaving the step, and the target counts only added segments', async ({ app }) => {
    await openNewCampaign(app);
    const step = (i) => app.locator(`#camp-card .stepper button[data-step="${i}"]`);
    await step(3).click();
    await expect(app.locator('#camp-card .miss')).toHaveCount(0);
    await step(1).click();
    const kpi = app.locator('#camp-card .tg .box + .box .bh .kpi');
    await expect(kpi).toContainText('includes 0 · excludes 0');
    await expect(kpi).toContainText(/global exclusion lists? (is|are) applied at send, per channel/);
    await step(3).click();
    await expect(app.locator('#camp-card .fld.miss')).not.toHaveCount(0);
  });

  test('Summary lists what is missing; Submit opens the list instead of submitting; Save is never blocked', async ({ app }) => {
    await openNewCampaign(app);
    await app.locator('#camp-card input[data-k="name"]').fill('Submit check');
    await app.locator('#camp-card .stepper button[data-step="7"]').click();
    const b4 = app.locator('#camp-b4sub');
    await expect(b4).toContainText('Before you can submit');
    await expect(b4).toContainText('Choose Run now or Schedule');
    await b4.locator('[data-goto="5"]').click();
    await expect(app.locator('#camp-card .stepper button.on')).toContainText('Schedule');

    await app.locator('#camp-card .stepper button[data-step="6"]').click();
    await app.locator('#camp-activate').click();
    const dlg = app.locator('#camp-miss-modal');
    await expect(dlg).toBeVisible();
    await expect(dlg).toContainText('Include at least one segment');
    await expect(app.locator('#camp-card .stepper button[data-step="6"]')).not.toHaveClass(/pend/);
    await app.keyboard.press('Escape');
    await expect(dlg).toHaveCount(0);

    await app.locator('#camp-save').click();
    await expect(app.locator('#toast div').first()).toContainText('Saved');
  });

  test('every step opens with its marketing-toned heading; the stepper labels stay short', async ({ app }) => {
    const HEADINGS = ['Tell us about your campaign', 'Who will you reach?', 'What will you offer?', 'How will you reach them?',
      'Set the ground rules', 'When will it go out?', 'Send it for approval', 'Ready to launch'];
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-table tr.row').first().click();
    await pickGoal(app, 'Retention');
    const stepper = app.locator('#camp-card .stepper button');
    for (let i = 0; i < STEPS.length; i++) {
      await stepper.nth(i).click();
      await expect(stepper.nth(i)).toContainText(STEPS[i]);
      await expect(app.locator('#camp-card h1.step-h')).toHaveText(HEADINGS[i]);
    }
  });

  test('a missing item in Summary jumps to its step and field', async ({ app }) => {
    await openNewCampaign(app);
    await app.locator('#camp-card .stepper button[data-step="7"]').click();
    await app.locator('#camp-b4sub [data-goto="0"]').first().click();
    await expect(app.locator('#camp-card .stepper button.on')).toContainText('Info');
    await expect(app.locator('#camp-card input[data-k="name"]')).toBeFocused();
  });

  test('a template is created from Channel & content and used at once (T4)', async ({ app }) => {
    await app.locator('.nav button[data-view="campaigns"]').click();
    await app.locator('#camp-card tr.row[data-id="436"] .lnk').click();
    await app.locator('#camp-card .stepper button[data-step="3"]').click();
    await app.locator('#camp-card [data-tplnew]').first().click();
    await expect(app.locator('#tpl-dlg')).toBeVisible();
    // The name is required.
    await app.locator('#ct-save').click();
    await expect(app.locator('#tpl-dlg')).toBeVisible();
    await app.locator('#ct-name-in').fill('Autumn push design');
    await app.locator('#ct-save').click();
    await expect(app.locator('#tpl-dlg')).toHaveCount(0);
    await expect(app.locator('#camp-card select[data-pk="content"] option:checked').first()).toHaveText('Autumn push design');
    // Escape closes the dialog without saving.
    await app.locator('#camp-card [data-tplnew]').first().click();
    await app.keyboard.press('Escape');
    await expect(app.locator('#tpl-dlg')).toHaveCount(0);
    // Edit beside the list opens the chosen design in the same dialog (T6).
    await app.locator('#camp-card [data-tpledit]').first().click();
    await expect(app.locator('#tpl-dlg h2')).toContainText('Edit');
    await expect(app.locator('#ct-name-in')).toHaveValue('Autumn push design');
    await app.locator('#ct-back').click();
  });

  test('Category and Sub Category are switched in Parameters and leave the form, the list and the filter (C39)', async ({ app }) => {
    const openInfo = async () => { await app.locator('.nav button[data-view="campaigns"]').click(); if (await app.locator('#camp-back').count()) await app.locator('#camp-back').click(); };
    await app.locator('.nav button[data-view="campaigns"]').click();
    await expect(app.locator('#camp-card tr.row[data-id="436"]')).toContainText('Upsell › Data add-on');
    await app.locator('#camp-card tr.row[data-id="436"] .lnk').click();
    await expect(app.locator('#camp-card select[data-catk="category"]')).toHaveValue('Upsell');
    await expect(app.locator('#camp-card select[data-catk="sub"]')).toHaveValue('Data add-on');
    // Another category brings its own sub categories.
    await app.locator('#camp-card select[data-catk="category"]').selectOption('Retention');
    await expect(app.locator('#camp-card select[data-catk="sub"]')).toHaveValue('Package renewal');
    await app.locator('#camp-card select[data-catk="category"]').selectOption('Upsell');
    // Sub Category off: one level everywhere.
    await setRole(app, 'admin');
    await app.locator('.nav button[data-view="parameters"]').click();
    await app.locator('#par-cfg input[data-cfg="subcategory"]').uncheck();
    await openInfo();
    await expect(app.locator('#camp-card tr.row[data-id="436"]')).toContainText('Upsell');
    await expect(app.locator('#camp-card tr.row[data-id="436"]')).not.toContainText('›');
    // Category off: gone from the list, the filter and the form.
    await app.locator('.nav button[data-view="parameters"]').click();
    await app.locator('#par-cfg input[data-cfg="category"]').uncheck();
    await expect(app.locator('#par-cfg input[data-cfg="subcategory"]')).toBeDisabled();
    await expect(app.locator('#par-cats')).toBeEmpty();
    await openInfo();
    await expect(app.locator('#camp-card tr.row[data-id="436"]')).not.toContainText('Upsell');
    await app.locator('#camp-adv').click();
    await expect(app.locator('#camp-card select[data-f="category"]')).toHaveCount(0);
    await app.locator('#camp-card tr.row[data-id="436"] .lnk').click();
    await expect(app.locator('#camp-card select[data-catk]')).toHaveCount(0);
  });

  test('Event and Survey are campaign types with their own requirement (C38)', async ({ app }) => {
    // The seeded Event and Survey campaigns keep their type.
    await app.locator('.nav button[data-view="campaigns"]').click();
    await expect(app.locator('#camp-card tr.row[data-id="434"] .typechip')).toHaveText('Event');
    expect(await app.evaluate(() => CAMPAIGNS.find((c) => c.id === '2511').type)).toBe('Survey');
    // Event: the Schedule step offers the event trigger and asks for the event.
    await app.locator('#camp-new').click();
    await app.locator('#cc-name').fill('Balance low nudge');
    await app.locator('#camp-card [data-cctype="Event"]').click();
    await app.locator('#cc-start').click();
    await expect(app.locator('#camp-card .stepper button:visible')).toHaveCount(8);
    await app.locator('#camp-card .stepper button[data-step="5"]').click();
    await app.locator('#camp-strig [data-strig="Event"]').click();
    await expect(app.locator('#camp-card .stepper button[data-step="5"]')).not.toHaveClass(/done/);
    await app.locator('#camp-card select[data-sk="event"]').selectOption({ index: 1 });
    await expect(app.locator('#camp-card .stepper button[data-step="5"]')).toHaveClass(/done/);
    // Another type has no event trigger, and the choice is asked again.
    await app.locator('#camp-typechip').click();
    await app.locator('#camp-typepop [data-ctype="Survey"]').click();
    await expect(app.locator('#camp-strig [data-strig]')).toHaveCount(2);
    await expect(app.locator('#camp-strig [data-strig].on')).toHaveCount(0);
    // Survey: a channel must carry a survey.
    await app.locator('#camp-card .stepper button[data-step="0"]').click();
    await app.locator('#camp-card .chsel button', { hasText: /^SMS/ }).first().click();
    const miss = () => app.evaluate(() => campReady(campDraft).missing.map((m) => m.t));
    expect(await miss()).toContain('Survey campaign: attach a survey to a channel');
    await app.locator('#camp-card .stepper button[data-step="3"]').click();
    await app.locator('#camp-card select[data-pk="survey"]').selectOption({ index: 1 });
    expect(await miss()).not.toContain('Survey campaign: attach a survey to a channel');
  });
});
