// @ts-check
const { test, expect, openPage } = require('./fixtures');

/** Every page reachable from the left menu, with the view it must activate. */
const PAGES = [
  ['Dashboard', 'view-dashboard'],
  ['Program', 'view-programs'],
  ['Campaign', 'view-campaigns'],
  ['Journey Builder', 'view-journeys', 'Device back in stock'],
  ['Segments', 'view-segmentation'],
  ['Reports', 'view-reports'],
  // the open tab follows the page name in the breadcrumb
  ['Operation analysis', 'view-opsan', 'Deliveries'],
];

test.describe('navigation', () => {
  test('the prototype boots on the Dashboard as a marketer', async ({ app }) => {
    await expect(app.locator('.view.active')).toHaveId('view-dashboard');
    await expect(app.locator('.nav button.active')).toHaveAttribute('data-view', 'dashboard');
    await expect(app.locator('#role-lbl')).toHaveText('Marketer');
    await expect(app.locator('#crumb .cur')).toHaveText('Dashboard');
  });

  test('Dashboard is the first page in the menu, under Home', async ({ app }) => {
    const first = app.locator('.nav button[data-view]').first();
    await expect(first).toHaveAttribute('data-view', 'dashboard');
    await expect(first).toHaveAttribute('data-grp', 'home');
  });

  for (const [label, viewId, detail] of PAGES) {
    test(`the menu opens ${label}`, async ({ app }) => {
      await app.selectOption('#role-sel', 'admin');
      await openPage(app, label);
      await expect(app.locator('.view.active')).toHaveCount(1);
      await expect(app.locator('.view.active')).toHaveId(viewId);
      await expect(app.locator('#crumb .cur')).toHaveText(detail || label);
      await expect(app.locator('#crumb')).toContainText(label);
    });
  }

  test('Offers and Policies stay in the code but no role sees them', async ({ app }) => {
    for (const role of ['marketer', 'approver', 'admin', 'cmo']) {
      await app.selectOption('#role-sel', role);
      for (const v of ['offers', 'policies']) {
        await expect(app.locator(`.nav button[data-view="${v}"]`)).toBeHidden();
        await expect(app.locator(`#view-${v}`)).toHaveCount(1);
      }
    }
  });

  test('Decision API is gone; there is no Templates page (X13, T6)', async ({ app }) => {
    await app.selectOption('#role-sel', 'admin');
    await expect(app.locator('.nav button[data-view="api"], #view-api, .nav button[data-view="content"], #view-content')).toHaveCount(0);
    await expect(app.locator('.nav')).not.toContainText('Decision API');
    // Parameters is one section at a time, from its own menu.
    await app.locator('.nav button[data-view="parameters"]').click();
    await expect(app.locator('#par-subnav button')).toHaveText(['Campaign form', 'Communication rules', 'Channels & senders', 'Segment groups']);
    for (const sec of ['rules', 'chan', 'grp', 'form']) {
      await app.locator(`#par-subnav button[data-sec="${sec}"]`).click();
      await expect(app.locator('#par-card .par-sec:visible')).toHaveCount(1);
      await expect(app.locator(`#par-card .par-sec[data-sec="${sec}"]`)).toBeVisible();
    }
    await app.locator('#par-subnav button[data-sec="chan"]').click();
    await expect(app.locator('#par-ch-table')).not.toContainText('Decision API');
    // No Surveys page either: a survey is created where it is attached (SV8).
    await expect(app.locator('.nav button[data-view="surveys"]')).toHaveCount(0);
    // No Templates page: templates are created and edited inside the campaign (T6).
    await expect(app.locator('.nav button[data-view="templates"]')).toHaveCount(0);
  });

  test('the burger collapses the menu to an icon rail and back', async ({ app }) => {
    const shell = app.locator('.app');
    await expect(shell).not.toHaveClass(/nav-closed/);

    await app.locator('#btn-nav').click();
    await expect(shell).toHaveClass(/nav-closed/);
    await expect(app.locator('#btn-nav')).toHaveAttribute('title', 'Expand menu');
    // labels collapse into tooltips, so every button keeps its name in title=
    await expect(app.locator('.nav button[data-view="campaigns"]')).toHaveAttribute('title', 'Campaign');

    await app.locator('#btn-nav').click();
    await expect(shell).not.toHaveClass(/nav-closed/);
    await expect(app.locator('#btn-nav')).toHaveAttribute('title', 'Collapse menu');
  });

  test('the breadcrumb names the group and the page', async ({ app }) => {
    await openPage(app, 'Campaign');
    await expect(app.locator('#crumb')).toContainText('Plan & build');
    await expect(app.locator('#crumb .cur')).toHaveText('Campaign');
  });
});
