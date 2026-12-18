// @ts-check
const { test, expect, setRole } = require('./fixtures');

/** The Journey tab is the embedded Journey Builder (decision X15): a shadow root on #jbx-host. */
const H = '#jbx-host ';
async function openBuilder(app, id) {
  await app.locator('.nav button[data-view="journeys"]').click();
  if (id) await app.evaluate((j) => jOpen(j), id);
  await expect(app.locator(H + '#bBack')).toBeVisible();
}
async function addStep(app, type) {
  await app.locator(H + '.plus').first().click({ force: true });
  await app.locator(H + `.menu button[data-t="${type}"]`).click();
}

test.describe('journey builder and monitor', () => {
  test('the Journey tab is the builder; the old list, creation screen and canvas are not shown', async ({ app }) => {
    await openBuilder(app);
    await expect(app.locator('#jbx-host')).toBeVisible();
    await expect(app.locator('#jl-card')).toBeHidden();
    await expect(app.locator('#jsplit')).toBeHidden();
    await expect(app.locator(H + '.node').first()).toBeVisible();
    const name = await app.evaluate(() => JBX.state().journey.name);
    await expect(app.locator('#crumb .cur')).toHaveText(name);
    // no screen says "prototype" (X8), and the brand is Etya
    const txt = await app.evaluate(() => JBX.root.textContent + JBX.root.innerHTML);
    expect(txt).not.toMatch(/prototype|Etiya/i);
  });

  test('Journeys lists the seeded journeys and the app’s, and opens one', async ({ app }) => {
    await openBuilder(app);
    await app.locator(H + '#bBack').click();
    const rows = app.locator(H + '.modal .jrow');
    expect(await rows.count()).toBe(await app.evaluate(() => JOURNEYS.length));
    await expect(app.locator(H + '.modal')).toContainText('Churn prevention — prepaid');
    await rows.filter({ hasText: 'Churn prevention — prepaid' }).locator('button').click();
    await expect(app.locator('#crumb .cur')).toHaveText('Churn prevention — prepaid');
    expect(await app.evaluate(() => JBX.current())).toBe('JRN-07');
    // an app journey keeps its offer, external call and wait steps
    const types = await app.evaluate(() => JBX.cur().steps.map((s) => s.type));
    expect(types).toEqual(expect.arrayContaining(['event', 'offer', 'delivery', 'wait', 'external', 'exit']));
  });

  test('Create journey: a name is required; the new journey is a Draft for the rest of the app', async ({ app }) => {
    await openBuilder(app);
    const before = await app.evaluate(() => JOURNEYS.length);
    await app.evaluate(() => jCreate());
    await app.locator(H + '#nj-go').click();
    await expect(app.locator(H + '#nj-n')).toHaveClass(/bad/);
    await app.locator(H + '#nj-n').fill('Package expiring — renewal nudge');
    await app.locator(H + '#nj-go').click();
    await expect(app.locator('#crumb .cur')).toHaveText('Package expiring — renewal nudge');
    const j = await app.evaluate(() => { const x = JOURNEYS[JOURNEYS.length - 1]; return { n: JOURNEYS.length, name: x.name, status: x.status, entry: x.nodes[0].type }; });
    expect(j).toEqual({ n: before + 1, name: 'Package expiring — renewal nudge', status: 'Draft', entry: 'entry' });
  });

  test('Offer, Next best offer, Parallel, External call and Call journey are steps of the builder', async ({ app }) => {
    await openBuilder(app);
    await app.evaluate(() => jCreate());
    await app.locator(H + '#nj-n').fill('Step types');
    await app.locator(H + '#nj-go').click();
    for (const t of ['offer', 'nbo', 'parallel', 'external', 'callJourney', 'delivery:webpush', 'delivery:wsc']) {
      await expect(app.locator(H + `.pitem[data-t="${t}"]`)).toBeVisible();
      await addStep(app, t);
    }
    const steps = await app.evaluate(() => JBX.cur().steps.map((s) => s.type + (s.delivery ? ':' + s.delivery.channel : '')));
    expect(steps).toEqual(expect.arrayContaining(['offer', 'nbo', 'parallel', 'external', 'callJourney', 'delivery:webpush', 'delivery:wsc']));
    // each has its own settings
    const id = (t) => app.evaluate((ty) => JBX.cur().steps.find((s) => s.type === ty).id, t);
    for (const [t, field] of [['offer', 'offer'], ['nbo', 'scope'], ['parallel', 'join'], ['external', 'system'], ['callJourney', 'journey']]) {
      await app.evaluate((i) => JBX.select(i), await id(t));
      await expect(app.locator(H + `[data-x="${field}"]`)).toBeVisible();
    }
    // the rest of the app sees them as its own step types
    const nodes = await app.evaluate(() => JOURNEYS[JOURNEYS.length - 1].nodes.map((n) => n.type));
    expect(nodes).toEqual(expect.arrayContaining(['offer', 'nbo', 'par', 'ext', 'call']));
  });

  test('Send for approval waits for an approver; Approve & activate makes the journey Active', async ({ app }) => {
    await openBuilder(app);
    await app.evaluate(() => jCreate());
    await app.locator(H + '#nj-n').fill('Roaming welcome');
    await app.locator(H + '#nj-go').click();
    await app.locator(H + '[data-a="recipe"]').filter({ hasText: 'Payment failed' }).click();
    await addStep(app, 'delivery:sms');
    await app.locator(H + '[data-ct="new"]').click();
    await app.fill('#jct-name', 'Roaming SMS');
    await app.fill('#jct-card [data-jslot="body"]', 'Welcome {{FIRST_NAME}}');
    await app.click('#jct-add');
    await app.locator(H + '#bSend').click();
    await app.locator(H + '.modal .mf .btn.primary').click();
    expect(await app.evaluate(() => JBX.cur().status)).toBe('pending');
    await expect(app.locator(H + '#bApprove')).toHaveCount(0); // maker / checker
    await setRole(app, 'approver');
    await app.locator('.nav button[data-view="journeys"]').click();
    await app.locator(H + '#bApprove').click();
    const j = await app.evaluate(() => { const x = JOURNEYS[JOURNEYS.length - 1]; return { v: JBX.cur().status, s: x.status, d: x.nodes.filter((n) => n.type === 'delivery').length }; });
    expect(j).toEqual({ v: 'active', s: 'Active', d: 1 });
    // Monitor opens Journey Monitor on this journey
    await app.locator(H + '#bMonitor').click();
    await expect(app.locator('.view.active')).toHaveId('view-monitor');
    expect(await app.evaluate(() => msel.value)).toBe(await app.evaluate(() => JOURNEYS[JOURNEYS.length - 1].id));
  });

  test.describe('event and clock strip', () => {
    test('the monitor strip holds the clock controls without a demo badge', async ({ app }) => {
      await app.locator('.nav button[data-view="monitor"]').click();
      const bar = app.locator('#view-monitor .simbar');
      await expect(bar).toBeVisible();
      expect(await bar.locator('.simtag').count()).toBe(0);
      await expect(bar.locator('#btn-tick')).toHaveAttribute('title', /simulated clock one day forward/);
      await expect(bar.locator('#btn-tick5')).toBeVisible();
      await expect(bar.locator('#btn-reset')).toBeVisible();
      expect(await app.locator('.simbar .btn.primary').count()).toBe(0);
    });

    test('Advance 1 day moves the simulated clock', async ({ app }) => {
      await app.locator('.nav button[data-view="monitor"]').click();
      await expect(app.locator('#daypill')).toHaveText('Day 3');
      await app.locator('#btn-tick').click();
      await expect(app.locator('#daypill')).toHaveText('Day 4');
      await app.locator('#btn-tick5').click();
      await expect(app.locator('#daypill')).toHaveText('Day 9');
      await app.locator('#btn-reset').click();
      await expect(app.locator('#daypill')).toHaveText('Day 0');
    });
  });
});
