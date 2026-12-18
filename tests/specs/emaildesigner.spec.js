// @ts-check
const { test, expect } = require('./fixtures');

/**
 * Email designer (decision E1): the e-mail content editor of the current ECM, opened from the
 * e-mail card of a campaign's Channel & content step. Blocks on a canvas, Design / Code /
 * Preview, a template gallery and Brand kits.
 */
async function openDesigner(app) {
  await app.locator('.nav button[data-view="campaigns"]').click();
  await app.evaluate(() => { campOpen('2004'); campStep = 3; renderCampDetail(document.getElementById('camp-card')); });
  await app.locator('#camp-card [data-emldes]').first().click();
  await expect(app.locator('#eml-dlg')).toBeVisible();
}

test.describe('email designer', () => {
  test('opens from the campaign with the campaign\'s words on the canvas', async ({ app }) => {
    await openDesigner(app);
    const dlg = app.locator('#eml-dlg');
    await expect(dlg.locator('.emx-tabs')).toContainText('Emails');
    await expect(dlg.locator('.emx-tabs')).toContainText('Templates');
    await expect(dlg.locator('.emx-tabs')).toContainText('Brand kit');
    await expect(dlg.locator('#emx-subject')).toHaveValue('5G is ready for you, {{FIRST_NAME}}');
    await expect(dlg.locator('#emx-subn')).toHaveText('35/60');
    await expect(dlg.locator('#emx-canvas')).toContainText('Try 5G — first month free');
    await expect(dlg.locator('#emx-canvas')).toContainText('DEMO TELCO');
    await expect(dlg.locator('#emx-right')).toContainText('Email settings');
    for (const g of ['Saved blocks', 'Layouts', 'Basic', 'Rich content']) await expect(dlg.locator('.emx-left')).toContainText(g, { ignoreCase: true });
  });

  test('blocks are added, edited, undone; Save writes them to the campaign', async ({ app }) => {
    await openDesigner(app);
    const dlg = app.locator('#eml-dlg');
    const before = await dlg.locator('#emx-canvas [data-b]').count();
    await dlg.locator('.emx-left [data-add="new:text"]').click();
    await expect(dlg.locator('#emx-canvas [data-b]')).toHaveCount(before + 1);
    await expect(dlg.locator('#emx-right')).toContainText('Block settings');
    await dlg.locator('#emx-right [data-bp="text"]').fill('See you on 5G.');
    await expect(dlg.locator('#emx-canvas')).toContainText('See you on 5G.');
    await dlg.locator('.emx-left [data-add="layout:2"]').click();
    await expect(dlg.locator('#emx-canvas .emx-row').last().locator('.emx-cell')).toHaveCount(2);
    await dlg.locator('#emx-undo').click();
    await expect(dlg.locator('#emx-canvas .emx-row').last().locator('.emx-cell')).toHaveCount(1);
    // a bound block is the campaign's slot
    await dlg.locator('#emx-canvas [data-b]').first().click();
    await dlg.locator('#emx-right [data-bp="title"]').fill('5G, on us for a month');
    await dlg.locator('#emx-save').click();
    await dlg.locator('#emx-back').click();
    await expect(dlg).toBeHidden();
    await expect(app.locator('#camp-card [data-slot="headline"][data-v="A"]').first()).toHaveValue('5G, on us for a month');
    await expect(app.locator('#camp-card')).toContainText('Designed here');
    await expect(app.locator('#pv-0')).toContainText('See you on 5G.');
  });

  test('Code and Preview show the same design', async ({ app }) => {
    await openDesigner(app);
    const dlg = app.locator('#eml-dlg');
    await dlg.locator('[data-emode="code"]').click();
    await expect(dlg.locator('#emx-codeta')).toHaveValue(/<mjml lang="en">/);
    await expect(dlg.locator('#emx-valid')).toContainText('Valid');
    await dlg.locator('[data-ecode="json"]').click();
    await dlg.locator('#emx-codeta').fill('{ not json');
    await expect(dlg.locator('#emx-valid')).toContainText('Invalid');
    await dlg.locator('[data-ecode="html"]').click();
    await expect(dlg.locator('#emx-codeta')).toHaveValue(/<!doctype html>/);
    await dlg.locator('[data-emode="preview"]').click();
    await expect(dlg.locator('.emx-pvh')).toContainText('Laptop · 1366 × 768 px · Landscape');
    await dlg.locator('[data-dev="1"]').click();
    await expect(dlg.locator('.emx-pvh')).toContainText('Phone M · 375 × 667 px · Portrait');
    await expect(dlg.locator('#emx-fr')).toContainText('Try 5G');
  });

  test('templates and Brand kits', async ({ app }) => {
    await openDesigner(app);
    const dlg = app.locator('#eml-dlg');
    await dlg.locator('[data-etab="templates"]').click();
    await expect(dlg.locator('.emx-tc')).toHaveCount(9);
    await dlg.locator('[data-tuse="ST-BLANK"]').click();
    await expect(dlg.locator('#emx-canvas')).toContainText('Your email is empty');
    await dlg.locator('#emx-choose').click();
    await dlg.locator('[data-tuse="ST-NEWS"]').click();
    await expect(dlg.locator('#emx-canvas')).toContainText('Product update');
    await dlg.locator('[data-etab="kit"]').click();
    await expect(dlg.locator('.emx-kit')).toContainText('Default');
    await dlg.locator('#emx-kitnew').click();
    await dlg.locator('#emx-kitname').fill('Prepaid brand');
    await dlg.locator('[data-kp="text"]').fill('DEMO PREPAID');
    await expect(dlg.locator('#emx-kitpv')).toContainText('DEMO PREPAID');
    await dlg.locator('#emx-kitsave').click();
    await expect(dlg.locator('.emx-kit')).toHaveCount(2);
    // leaving with unsaved changes asks first
    await dlg.locator('[data-etab="email"]').click();
    await dlg.locator('#emx-back').click();
    await expect(dlg.locator('.emx-leave')).toBeVisible();
    await dlg.locator('#emx-leave').click();
    await expect(dlg).toBeHidden();
  });
});
