import { expect, test } from '@playwright/test';
import { fieldEditor } from './support';

test('lists duplicate fields with the command to merge them', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/health');

    const duplicates = page.locator('[data-check="duplicates"] .field-manager-duplicate').filter({ hasText: 'Summary 2' });
    await expect(duplicates).toContainText('Identical settings');
    await duplicates.getByRole('button', { name: 'Merge…' }).click();
    await expect(page.locator('pk-dialog[open]')).toContainText('php craft fields/merge summary summary2');
    await expect(page.locator('pk-dialog[open] pk-code-block').getByRole('button', { name: 'Copy the command' })).toBeVisible();
});

test('shows findings, and opens a field in Craft’s editor from them', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/health');

    const unused = page.locator('[data-check="unused"]');
    await expect(unused).toContainText('Lonely Field');
    await expect(page.locator('.field-manager-fill-rates-action')).toContainText('Fill rates from');

    await unused.getByRole('button', { name: 'Lonely Field', exact: true }).click();
    await expect(fieldEditor(page).getByRole('textbox', { name: 'Handle' })).toHaveValue('lonelyField');
});

test('queues a fill rate calculation', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/health');

    await Promise.all([
        page.waitForURL(/field-manager\/health/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Recalculate fill rates' }).click(),
    ]);

    await expect(page.getByText('Fill rates are being calculated.')).toBeVisible();
});

test('turns a check off and on again', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/health');

    await page.locator('[data-check="unused"]').getByRole('button', { name: 'Options for Fields not in any layout' }).click();
    await page.getByRole('button', { name: 'Turn off this check' }).click();
    await expect(page.locator('[data-check="unused"]')).toHaveCount(0);

    const turnedOff = page.locator('.field-manager-check-list').filter({ hasText: 'Turned Off' });
    await expect(turnedOff).toContainText('Fields not in any layout');

    await turnedOff.getByRole('button', { name: 'Turn on' }).first().click();
    await expect(page.locator('[data-check="unused"]')).toBeVisible();
});
