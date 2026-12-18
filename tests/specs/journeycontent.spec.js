// Journey content page (decision J4): a Delivery step's content is created on its own page and added to the journey.
const { test, expect } = require('./fixtures');

async function canvas(page) {
  await page.evaluate(() => { showView('journeys'); jOpen(JOURNEYS[0].id); });
}
const firstDelivery = (page, ch) => page.evaluate(ch => {
  const j = JOURNEYS.find(x => x.id === curJ), n = j.nodes.find(x => x.type === 'delivery');
  n.cfg.channel = ch; n.cfg.content = contentsFor(ch)[0]; n.cfg.text = ''; delete n.cfg.slots; delete n.cfg.design;
  selNode = n.id; renderCanvas(); renderNodePanel(); return n.id;
}, ch);

test('a delivery step creates its content on a separate page and adds it to the journey', async ({ app: page }) => {
  await canvas(page);
  const nid = await firstDelivery(page, 'push');
  await expect(page.locator('#jp-body #f-text')).toHaveCount(0);
  await expect(page.locator('#btn-jcontent')).toHaveText('Create content');
  await page.click('#btn-jcontent');
  await expect(page.locator('#jsplit')).toBeHidden();
  await expect(page.locator('#jct-card')).toBeVisible();
  // nothing is added while something required is empty
  await page.fill('#jct-card [data-jslot="body"]', 'Your balance is low, {{FIRST_NAME}}.');
  await page.click('#jct-add');
  await expect(page.locator('#jct-card')).toBeVisible();
  await page.fill('#jct-card [data-jslot="title"]', 'Top up today');
  await expect(page.locator('#jct-pv')).toContainText('Top up today');
  await page.click('#jct-add');
  await expect(page.locator('#jsplit')).toBeVisible();
  await expect(page.locator('#jct-box')).toContainText('Top up today');
  await expect(page.locator('#btn-jcontent')).toHaveText('Edit content');
  const cfg = await page.evaluate(id => { const n = JOURNEYS.find(x => x.id === curJ).nodes.find(x => x.id === id); return { t: n.cfg.text, s: n.cfg.slots.title }; }, nid);
  expect(cfg).toEqual({ t: 'Your balance is low, {{FIRST_NAME}}.', s: 'Top up today' });
  // the test send shows the step's own content
  await page.evaluate(() => tsOpen('journey', curJ, 'push'));
  await expect(page.locator('#ts-dlg, .modal-bg:not([hidden])').first()).toContainText('Top up today');
});

test('Cancel leaves the step as it was', async ({ app: page }) => {
  await canvas(page);
  await firstDelivery(page, 'sms');
  await page.click('#btn-jcontent');
  await page.fill('#jct-card [data-jslot="body"]', 'Not kept');
  await page.click('#jct-cancel');
  await expect(page.locator('#jsplit')).toBeVisible();
  await expect(page.locator('#btn-jcontent')).toHaveText('Create content');
});

test('an e-mail step opens the email designer on the content page', async ({ app: page }) => {
  await canvas(page);
  const nid = await firstDelivery(page, 'email');
  await page.click('#btn-jcontent');
  await expect(page.locator('#jct-card #eml-dlg #emx-canvas')).toBeVisible();
  await page.fill('#emx-subject', 'Your plan renews soon');
  await page.click('#eml-dlg [data-add="new:text"]');
  await page.click('#jct-add');
  await expect(page.locator('#jsplit')).toBeVisible();
  const cfg = await page.evaluate(id => { const n = JOURNEYS.find(x => x.id === curJ).nodes.find(x => x.id === id); return { s: n.cfg.slots.subject, d: emlCount(n.cfg.design) }; }, nid);
  expect(cfg.s).toBe('Your plan renews soon');
  expect(cfg.d).toBeGreaterThan(0);
  await expect(page.locator('#jct-box')).toContainText('Your plan renews soon');
});
