// Journey content page (decisions J4, X15): a Delivery step's content is created on its own page and added to the journey.
const { test, expect } = require('./fixtures');

const H = '#jbx-host ';
async function draftWith(page, ch) {
  await page.locator('.nav button[data-view="journeys"]').click();
  await page.evaluate(() => jCreate());
  await page.locator(H + '#nj-n').fill('Content journey');
  await page.locator(H + '#nj-go').click();
  await page.locator(H + '.plus').first().click({ force: true });
  await page.locator(H + `.menu button[data-t="delivery:${ch}"]`).click();
}
const delivery = (page) => page.evaluate(() => { const s = JBX.cur().steps.find((x) => x.type === 'delivery'); const c = JBX.state().journey && s.delivery.contentId; return { id: c, step: s.id }; });

test('a delivery step creates its content on a separate page and adds it to the journey', async ({ app: page }) => {
  await draftWith(page, 'push');
  await page.locator(H + '[data-ct="new"]').click();
  await expect(page.locator('#jbx-host')).toBeHidden();
  await expect(page.locator('#jct-card')).toBeVisible();
  // nothing is added while something required is empty
  await page.fill('#jct-name', 'Top-up push');
  await page.fill('#jct-card [data-jslot="body"]', 'Your balance is low, {{FIRST_NAME}}.');
  await page.click('#jct-add');
  await expect(page.locator('#jct-card')).toBeVisible();
  await page.fill('#jct-card [data-jslot="title"]', 'Top up today');
  await expect(page.locator('#jct-pv')).toContainText('Top up today');
  await page.click('#jct-add');
  await expect(page.locator('#jbx-host')).toBeVisible();
  expect((await delivery(page)).id).toMatch(/^c-own-/);
  await expect(page.locator(H + '[data-ct="edit"]')).toBeVisible();
  await expect(page.locator(H + '.node').filter({ hasText: 'Top-up push' })).toBeVisible();
  // the app's journey carries the text, and Preview on devices shows it
  const cfg = await page.evaluate(() => { const n = JOURNEYS[JOURNEYS.length - 1].nodes.find((x) => x.type === 'delivery'); return { t: n.cfg.text, s: n.cfg.slots.title }; });
  expect(cfg).toEqual({ t: 'Your balance is low, {{FIRST_NAME}}.', s: 'Top up today' });
  await page.locator(H + '#bTest').click();
  await page.locator(H + '#t-dev').click();
  await expect(page.locator('#ts-modal')).toContainText('Top up today');
});

test('Cancel leaves the step as it was', async ({ app: page }) => {
  await draftWith(page, 'sms');
  const before = (await delivery(page)).id;
  await page.locator(H + '[data-ct="new"]').click();
  await page.fill('#jct-card [data-jslot="body"]', 'Not kept');
  await page.click('#jct-cancel');
  await expect(page.locator('#jbx-host')).toBeVisible();
  expect((await delivery(page)).id).toBe(before);
});

test('an e-mail step opens the email designer on the content page', async ({ app: page }) => {
  await draftWith(page, 'email');
  await page.locator(H + '[data-ct="new"]').click();
  await expect(page.locator('#jct-card #eml-dlg #emx-canvas')).toBeVisible();
  await page.fill('#jct-name', 'Renewal mail');
  await page.fill('#emx-subject', 'Your plan renews soon');
  await page.click('#eml-dlg [data-add="new:text"]');
  await page.click('#jct-add');
  await expect(page.locator('#jbx-host')).toBeVisible();
  const cfg = await page.evaluate(() => { const n = JOURNEYS[JOURNEYS.length - 1].nodes.find((x) => x.type === 'delivery'); return { s: n.cfg.slots.subject, d: emlCount(n.cfg.design) }; });
  expect(cfg.s).toBe('Your plan renews soon');
  expect(cfg.d).toBeGreaterThan(0);
});
