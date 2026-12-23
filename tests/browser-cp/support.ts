import { expect, type Locator, type Page } from '@playwright/test';
import fs from 'node:fs';

export const fixture = JSON.parse(fs.readFileSync('.cache/verbb-tests/browser.json', 'utf8'));

export async function login(page: Page): Promise<void> {
    await page.goto('/index.php?p=admin/login');
    await page.getByRole('textbox', { name: 'Username or Email' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password', exact: true }).fill('testing-only-password');
    // Authentication and the first CP page can outlast an assertion's polling window on a cold app.
    await Promise.all([
        page.waitForURL((url) => url.searchParams.get('p') !== 'admin/login', { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Sign in', exact: true }).click(),
    ]);
}

/**
 * Opens the Fields page and waits for the table, failing on any script error the page throws.
 */
export async function openFields(page: Page): Promise<string[]> {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    // Fields' own address, since `field-manager` opens Health where admin changes are off.
    await page.goto('/index.php?p=admin/field-manager/fields');
    await expect(page.getByRole('table', { name: 'Fields' })).toBeVisible();

    return errors;
}

/**
 * One of a field's cells on the Fields page: `name`, `type`, `used`, `fill` or `health`. Plugin Kit's data table renders its
 * rows in its shadow root, and these cells are slotted in from the page, so they're found by field name.
 */
export function cell(page: Page, name: string, column: 'name' | 'type' | 'used' | 'fill' | 'health') {
    return page.locator(`pk-data-table > [data-cell="${column}"][data-name="${name}"]`);
}

/**
 * A field's name link on the Fields page, which opens it in Craft's field editor. It's hidden when the field's row
 * isn't shown.
 */
export function fieldLink(page: Page, name: string) {
    // Found without roles, since an open slideout hides the page behind it from the accessibility tree.
    return cell(page, name, 'name').locator('a[data-open-field]');
}

/**
 * One of a field's cells when a layout is the source, found by the label the layout gives it: `name`, `type` or
 * `fill`.
 */
export function layoutCell(page: Page, label: string, column: 'name' | 'type' | 'fill') {
    return page.locator(`pk-data-table > [data-layout-cell="${column}"][data-name="${label}"]`);
}

/**
 * Opens a field's Used In popover from its Used In cell, and returns the popover's content.
 */
export async function openUsage(page: Page, name: string): Promise<Locator> {
    const used = cell(page, name, 'used');
    await used.locator('[slot="trigger"]').click();

    return used.locator('.field-manager-usage');
}

/**
 * Ticks or unticks a Plugin Kit checkbox. Its drawn control sits over the input, so click the component.
 */
export async function toggle(checkbox: Locator): Promise<void> {
    await checkbox.page().locator('pk-checkbox').filter({ has: checkbox }).click();
}

export async function select(page: Page, name: string): Promise<void> {
    const checkbox = page.getByRole('checkbox', { name: `Select ${name}`, exact: true });
    await toggle(checkbox);
    await expect(checkbox).toBeChecked();
}

/**
 * Chooses an action from a row's actions menu.
 */
export async function rowAction(page: Page, name: string, action: string): Promise<void> {
    await page.getByRole('button', { name: `Actions for ${name}`, exact: true }).click();
    await page.getByRole('menuitem', { name: action, exact: true }).click();
}

/**
 * Opens the actions menu in the data table's footer, shown for the selected fields.
 */
export async function openBulkActions(page: Page): Promise<void> {
    await page.locator('[slot="selection-actions"]').getByRole('button', { name: 'Actions', exact: true }).click();
}

/**
 * An item in the footer's actions menu. Open the menu with `openBulkActions()` first.
 */
export function bulkAction(page: Page, label: string) {
    return page.locator('[data-bulk-menu]').getByRole('menuitem', { name: label, exact: true });
}

/**
 * Craft's own slideout for a field screen (New field, Edit field and Clone).
 */
export function fieldEditor(page: Page) {
    return page.locator('.slideout').filter({ has: page.getByRole('textbox', { name: 'Handle' }) });
}

/**
 * Clicks a source in the Fields page's sidebar.
 */
export async function source(page: Page, name: string): Promise<void> {
    await page.locator('#sidebar').getByRole('link', { name: new RegExp(`^${name}\\b`) }).click();
}

/**
 * An open Plugin Kit dialog. Its fields are slotted into the host element rather than rendered inside the
 * shadow `role="dialog"` element, so locate them from the host.
 */
export function dialog(page: Page, label: string) {
    return page.locator(`pk-dialog[open][label="${label}"]`);
}
