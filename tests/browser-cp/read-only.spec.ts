import fs from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { bulkAction, openBulkActions, cell, dialog, fieldLink, fixture, layoutCell, openFields, select, source } from './support';

// Every request in this file runs with `allowAdminChanges` off, as on a production site
// (see tests/runtime/web/index.php). Field Manager should still show, audit and export fields there.
test.use({ extraHTTPHeaders: { 'X-Verbb-Test-Read-Only': '1' } });

const notice = 'Admin changes are off here, so fields can be viewed and exported but not changed. Fill rates count this site’s live content, so Health’s checks are most accurate here.';
const healthNotice = 'Admin changes are off here, so nothing can be changed. Fill rates count this site’s live content, so the checks that use them are most accurate here.';

/**
 * Posts to a Field Manager action the way the CP does, with the page's CSRF token, and returns the status.
 */
async function postAction(page: Page, action: string, data: Record<string, unknown>): Promise<number> {
    return page.evaluate(async ({ action, data }) => {
        const craft = (window as unknown as { Craft: { sendActionRequest: (method: string, action: string, options: object) => Promise<unknown> } }).Craft;
        try {
            await craft.sendActionRequest('POST', action, { data });
            return 200;
        } catch (error) {
            return (error as { response?: { status: number } }).response?.status ?? 0;
        }
    }, { action, data });
}

test('lists fields without the controls that change them', async ({ page }) => {
    const errors = await openFields(page);

    await expect(page.getByText(notice)).toBeVisible();
    await expect(cell(page, 'Lonely Field', 'used')).toContainText('Not in any layout');
    await expect(cell(page, 'Summary', 'fill')).toContainText('50%');
    await expect(page.getByRole('link', { name: 'New field' })).toHaveCount(0);
    await expect(page.locator('#sidebar').getByRole('link', { name: 'New tag' })).toHaveCount(0);

    // A row's menu offers only what doesn't change anything.
    await page.getByRole('button', { name: 'Actions for Lonely Field', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'Export…' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Clone…' })).toHaveCount(0);
    await expect(page.getByRole('menuitem', { name: 'Delete…' })).toHaveCount(0);
    await page.keyboard.press('Escape');

    await select(page, 'Lonely Field');
    await openBulkActions(page);
    await expect(bulkAction(page, 'Export…')).toBeVisible();
    await expect(bulkAction(page, 'Edit settings…')).toHaveCount(0);
    await expect(bulkAction(page, 'Tag…')).toHaveCount(0);
    expect(errors).toEqual([]);
});

test('still exports fields', async ({ page }) => {
    await openFields(page);
    await select(page, 'Lonely Field');

    await openBulkActions(page);
    await bulkAction(page, 'Export…').click();
    const modal = dialog(page, 'Export “Lonely Field”');
    await expect(modal.locator('.field-manager-export-item')).toContainText('lonelyField');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        modal.getByRole('button', { name: 'Download', exact: true }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/^field-manager-export-\d{8}-\d{6}\.json$/);
    expect(fs.readFileSync(await download.path(), 'utf8')).toContain('"handle": "lonelyField"');
});

test('opens Craft’s read-only field screen from a field’s name, without “Save as a new field”', async ({ page }) => {
    await openFields(page);

    await Promise.all([
        page.waitForURL(new RegExp(`settings(%2F|/)fields(%2F|/)edit(%2F|/)${fixture.fields.lonely.id}`), { waitUntil: 'domcontentloaded' }),
        fieldLink(page, 'Lonely Field').click(),
    ]);

    await expect(page.getByText('Changes to these settings aren’t permitted in this environment.')).toBeVisible();
    await expect(page.getByText('Save as a new field')).toHaveCount(0);
});

test('opens Field Manager’s Fields page from Craft’s own Fields page', async ({ page }) => {
    await page.goto('/index.php?p=admin/settings/fields');

    // Craft's "New field" goes, but the way into Field Manager stays.
    const actions = page.locator('#action-buttons');
    await expect(actions.getByRole('link', { name: 'New field' })).toHaveCount(0);

    await Promise.all([
        page.waitForURL(/field-manager(%2F|\/)fields/, { waitUntil: 'domcontentloaded' }),
        actions.getByRole('link', { name: 'Open Field Manager' }).click(),
    ]);

    await expect(page.getByText(notice)).toBeVisible();
});

test('opens on Health, and hides import and settings and refuses their URLs', async ({ page }) => {
    await openFields(page);

    // Field Manager's own nav item, whose subnav lists its pages. Craft's top-level Settings sits outside it.
    const subnav = page.getByRole('navigation', { name: 'Primary' }).getByRole('listitem').filter({ has: page.getByRole('link', { name: /^Field Manager/ }) });
    // Health comes first, since fill rates count the live content here, and Fields is still the current page.
    await expect(subnav.getByRole('link', { name: /^(Health|Fields)$/ })).toHaveText(['Health', 'Fields']);

    // Field Manager's own address opens Health.
    await page.goto('/index.php?p=admin/field-manager');
    await expect(page).toHaveURL(/field-manager(%2F|\/)health/);
    await expect(page.getByText(healthNotice)).toBeVisible();
    await expect(subnav.getByRole('link', { name: 'Layouts', exact: true })).toHaveCount(0);
    await expect(subnav.getByRole('link', { name: 'Import', exact: true })).toHaveCount(0);
    await expect(subnav.getByRole('link', { name: 'Settings', exact: true })).toHaveCount(0);

    for (const path of ['field-manager/import', 'field-manager/settings', 'field-manager/settings/tags']) {
        const response = await page.goto(`/index.php?p=admin/${path}`);
        expect(response?.status(), path).toBe(403);
    }
});

test('refuses every action that changes fields', async ({ page }) => {
    await openFields(page);
    const id = fixture.fields.lonely.id;

    const actions: Record<string, Record<string, unknown>> = {
        'field-manager/base/clone-field': { fieldId: id, type: 'craft\\fields\\PlainText', name: 'Read Only Copy', handle: 'readOnlyCopy' },
        'field-manager/fields/clone': { fieldId: id },
        'field-manager/fields/save-clone': { originFieldId: id, type: 'craft\\fields\\PlainText', name: 'Read Only Copy', handle: 'readOnlyCopy' },
        'field-manager/base/save-field': { fieldId: id, type: 'craft\\fields\\PlainText', name: 'Renamed', handle: 'lonelyField' },
        'field-manager/base/bulk-edit': { fieldIds: [id], instructions: 'Changed' },
        'field-manager/base/delete-fields': { fieldIds: [id] },
        'field-manager/base/save-tags': { fieldIds: [id], tags: 'Changed' },
        'field-manager/base/create-tag': { name: 'Changed' },
        'field-manager/health/toggle-check': { check: 'unused', enabled: 0 },
        'field-manager/base/replace-field': { fromId: id, toId: fixture.fields.body.id },
        'field-manager/base/review-import': {},
        'field-manager/base/apply-import': { data: '{}' },
        'field-manager/health/save-checks': { enabledChecks: [] },
        'fields/delete-field': { id },
    };

    for (const [action, data] of Object.entries(actions)) {
        expect(await postAction(page, action, data), action).toBe(403);
    }

    await page.reload();
    await expect(page.getByRole('table', { name: 'Fields' })).toBeVisible();
    await expect(fieldLink(page, 'Lonely Field')).toBeVisible();
    await expect(fieldLink(page, 'Read Only Copy')).toHaveCount(0);
});

test('shows the Health page without the controls that change anything', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/health');

    await expect(page.getByText(healthNotice)).toBeVisible();
    await page.locator('[data-check="duplicates"] .field-manager-duplicate').filter({ hasText: 'Summary 2' }).getByRole('button', { name: 'Show merge command' }).click();
    await expect(page.locator('pk-dialog[open]')).toContainText('php craft fields/merge summary summary2');
    await page.locator('pk-dialog[open]').getByRole('button', { name: 'Done' }).click();
    await expect(page.getByRole('button', { name: 'Turn off' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Delete…' })).toHaveCount(0);

    // Recalculating only refreshes cached counts, so it's allowed here.
    await Promise.all([
        page.waitForURL(/field-manager\/health/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Recalculate fill rates' }).click(),
    ]);
    await expect(page.getByText('Fill rates are being calculated.')).toBeVisible();
});

test('shows a layout’s fields, and opens the old Layouts URL', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto('/index.php?p=admin/field-manager/layouts');

    await expect(page.getByText(notice)).toBeVisible();
    await source(page, 'Article');
    await expect(layoutCell(page, 'Summary', 'name')).toBeVisible();
    // The popover offers no Replace in layouts.
    await expect(page.locator('[data-usage-replace]')).toHaveCount(0);
    expect(errors).toEqual([]);
});
