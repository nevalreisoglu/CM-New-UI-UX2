// @ts-check
const { test, expect } = require('./fixtures');

async function openSegments(app) {
  await app.locator('.nav button[data-view="segmentation"]').click();
  await expect(app.locator('.view.active')).toHaveId('view-segmentation');
}

test.describe('segment workbench', () => {
  test('the list shows the saved segments and filters', async ({ app }) => {
    await openSegments(app);
    const rows = app.locator('#seg-table tbody tr');
    expect(await rows.count()).toBeGreaterThan(0);

    await app.locator('#seg-q').fill('zzz-no-such-segment');
    await expect(app.locator('#seg-table tbody')).toContainText('No');
  });

  test('a new segment opens the workbench with definition and audience side by side', async ({ app }) => {
    await openSegments(app);
    await app.locator('#seg-new').click();

    await expect(app.locator('#seg-name')).toBeVisible();
    await expect(app.locator('#seg-work')).toBeVisible();
    await expect(app.locator('#seg-insight')).toBeVisible();
    await expect(app.locator('#crumb .cur')).toHaveText('New segment');
  });

  test('Search counts the audience and opens the result rows', async ({ app }) => {
    await openSegments(app);
    await app.locator('#seg-new').click();
    await app.locator('#seg-name').fill('Regression audience');

    await app.locator('#seg-search').click();

    await expect(app.locator('#seg-live b')).not.toHaveText('—');
    const n = Number(await app.locator('#seg-live b').textContent());
    expect(Number.isFinite(n)).toBe(true);
    await expect(app.locator('#seg-prevwrap')).toHaveAttribute('open', '');
  });

  test('the natural-language assistant lives in a dialog, not the form', async ({ app }) => {
    await openSegments(app);
    await app.locator('#seg-new').click();

    await expect(app.locator('#seg-nl-modal')).toBeHidden();
    await app.locator('#seg-nl-open').click();
    await expect(app.locator('#seg-nl-modal')).toBeVisible();
    await expect(app.locator('#seg-nl')).toBeFocused();

    await app.locator('#seg-nl-close').click();
    await expect(app.locator('#seg-nl-modal')).toBeHidden();

    // Escape closes it too, like every other dialog in the prototype.
    await app.locator('#seg-nl-open').click();
    await expect(app.locator('#seg-nl-modal')).toBeVisible();
    await app.keyboard.press('Escape');
    await expect(app.locator('#seg-nl-modal')).toBeHidden();
  });

  test('the assistant turns a sentence into filters the user can still edit', async ({ app }) => {
    await openSegments(app);
    await app.locator('#seg-new').click();
    await app.locator('#seg-nl-open').click();

    await app.locator('#seg-nl').fill('prepaid customers in Kyiv with high churn risk');
    await app.locator('#seg-nl-go').click();

    await expect(app.locator('#seg-nl-modal')).toBeHidden();
    expect(await app.locator('#seg-filters [data-k="col"]').count()).toBeGreaterThan(0);
    await expect(app.locator('#toast div').first()).toContainText('Filters built');
  });

  test('segment groups are created in Segments (S6)', async ({ app }) => {
    await openSegments(app);
    await app.locator('#seg-listtabs [data-lt="groups"]').click();
    await expect(app.locator('#seg-table')).toBeHidden();
    const before = await app.locator('#seg-grp-table tbody tr').count();
    await app.locator('#seg-grp-new').click();
    await app.locator('#sg-save').click(); // the name is required
    await expect(app.locator('#seg-grp-dlg')).toHaveCount(1);
    await app.locator('#sg-name').fill('Churn save');
    await app.locator('#sg-desc').fill('Complaint-driven cancellation risk');
    await app.locator('#sg-save').click();
    await expect(app.locator('#seg-grp-dlg')).toHaveCount(0);
    await expect(app.locator('#seg-grp-table tbody tr')).toHaveCount(before + 1);
    // a group with segments cannot be deleted; an empty one can
    await expect(app.locator('#seg-grp-table tbody tr').first().locator('[data-gdel]')).toBeDisabled();
    // the new group is offered in the editor, and + New creates one from there
    await app.locator('#seg-listtabs [data-lt="segments"]').click();
    await app.locator('#seg-new').click();
    await app.locator('#seg-group').selectOption('Churn save');
    await app.locator('#seg-group-new').click();
    await app.locator('#sg-name').fill('Roaming');
    await app.locator('#sg-save').click();
    await expect(app.locator('#seg-group')).toHaveValue('Roaming');
  });

  test('the query builder has NOT, nested groups, duplicate and reorder (S5)', async ({ app }) => {
    await openSegments(app);
    await app.locator('#seg-new').click();
    const count = async () => parseInt(await app.locator('#seg-live b').textContent(), 10);
    const prepaid = await count();
    // NOT on the root turns the audience into its complement
    const total = await app.evaluate(() => new Set(DATAMART_ROWS.map((r) => r.CUSTOMER_ID)).size);
    await app.locator('#seg-filters [data-not=""]').click();
    expect(await count()).toBe(total - prepaid);
    await app.locator('#seg-filters [data-not=""]').click();
    // a nested OR group narrows the AND
    await app.locator('#seg-addgrp').click();
    await expect(app.locator('#seg-filters .qb-grp')).toHaveCount(2);
    await app.evaluate(() => { segDraft.filters[1].items = [{ col: 'REGION', op: 'equals', val: 'Kyiv' }, { col: 'REGION', op: 'equals', val: 'Odesa' }]; renderSegForm(); });
    const expected = await app.evaluate(() => new Set(DATAMART_ROWS.filter((r) => r.CUSTOMER_TYPE === 'prepaid' && ['Kyiv', 'Odesa'].includes(r.REGION)).map((r) => r.CUSTOMER_ID)).size);
    expect(await count()).toBe(expected);
    await expect(app.locator('#seg-kpi-inline')).toContainText('AND (REGION equals Kyiv OR REGION equals Odesa)');
    // duplicate, then move with the keyboard
    await app.locator('#seg-filters [data-dup="1.0"]').click();
    expect(await app.evaluate(() => segDraft.filters[1].items.length)).toBe(3);
    await app.locator('#seg-filters [data-drag="0"]').focus();
    await app.keyboard.press('ArrowDown');
    expect(await app.evaluate(() => !!segDraft.filters[0].items && segDraft.filters[1].col === 'CUSTOMER_TYPE')).toBe(true);
    // groups nest two levels deep, and a group can be removed
    await app.locator('#seg-filters [data-addg="0"]').click();
    await expect(app.locator('#seg-filters [data-addg="0.3"]')).toHaveCount(0);
    await app.locator('#seg-filters [data-delg="0"]').click();
    await expect(app.locator('#seg-filters .qb-grp')).toHaveCount(1);
    expect(await count()).toBe(prepaid);
  });
});
