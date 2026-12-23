import { expect, test } from '@playwright/test';
import { fixture } from './support';

test('saves a field as a new field from Craft’s own field screen', async ({ page }) => {
    await page.goto(`/index.php?p=admin/settings/fields/edit/${fixture.fields.lonely.id}`);

    // "Save as a new field" sits in the save button's menu, beside Craft's own alternatives.
    await page.getByRole('button', { name: 'Save', exact: true }).locator('..').getByRole('button').last().click();
    await Promise.all([
        page.waitForURL(/settings\/fields\/edit\/\d+/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Save as a new field' }).click(),
    ]);

    await expect(page.getByRole('textbox', { name: 'Handle' })).toHaveValue(/^lonelyFieldCopy\d*$/);
    expect(page.url()).not.toContain(`/edit/${fixture.fields.lonely.id}`);
});

test('opens Field Manager from Craft’s own Fields page', async ({ page }) => {
    await page.goto('/index.php?p=admin/settings/fields');

    // The button sits beside Craft's "New field".
    const actions = page.locator('#action-buttons');
    await expect(actions.getByRole('link', { name: 'New field' })).toBeVisible();

    await Promise.all([
        page.waitForURL(/field-manager(%2F|\/)fields/, { waitUntil: 'domcontentloaded' }),
        actions.getByRole('link', { name: 'Open Field Manager' }).click(),
    ]);

    await expect(page.getByRole('table', { name: 'Fields' })).toBeVisible();
});
