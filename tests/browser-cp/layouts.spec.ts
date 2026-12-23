import { expect, test } from '@playwright/test';
import { cell, fieldEditor, layoutCell, openFields, source } from './support';

// Layouts are sources on the Fields page. The Layouts page from earlier 4.2 builds and the 4.0 Audit page open them.

test('lists a layout’s fields in layout order, with its tab and fill rates, and links to edit it', async ({ page }) => {
    const errors = await openFields(page);

    await source(page, 'Article');

    // The selected layout links to its settings in Craft.
    await expect(page.locator('#sidebar').getByRole('link', { name: 'Edit Article in Craft' })).toBeVisible();
    await expect(page.locator('#sidebar').getByRole('link', { name: 'Edit Text Block in Craft' })).toBeHidden();
    await expect(layoutCell(page, 'Summary 2', 'name')).toBeVisible();
    await expect(layoutCell(page, 'Summary', 'fill')).toContainText('50%');
    // Fields in no layout aren't listed.
    await expect(cell(page, 'Lonely Field', 'name')).toBeHidden();
    expect(errors).toEqual([]);
});

test('opens a field in Craft’s editor from a layout', async ({ page }) => {
    await openFields(page);
    await source(page, 'Article');

    await layoutCell(page, 'Summary', 'name').locator('a[data-open-field]').click();
    await expect(fieldEditor(page).getByRole('textbox', { name: 'Handle' })).toHaveValue('summary');
});

test('collapses a group of layouts, and remembers it', async ({ page }) => {
    await openFields(page);

    const toggle = page.locator('#sidebar [data-source-group-toggle]').first();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await page.reload();
    await expect(page.locator('#sidebar [data-source-group-toggle]').first()).toHaveAttribute('aria-expanded', 'false');
    await page.locator('#sidebar [data-source-group-toggle]').first().click();
});

test('opens a layout from the old Layouts and Audit URLs', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/layouts');
    await expect(page.getByRole('table', { name: 'Fields' })).toBeVisible();

    await page.goto('/index.php?p=admin/field-manager/audit');
    await expect(page.getByRole('table', { name: 'Fields' })).toBeVisible();
});
