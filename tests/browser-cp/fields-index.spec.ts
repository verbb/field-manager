import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import { bulkAction, openBulkActions, cell, dialog, fieldEditor, fieldLink, fixture, layoutCell, openFields, openUsage, rowAction, select, source } from './support';

test('lists fields with where they’re used and their fill rates', async ({ page }) => {
    const errors = await openFields(page);

    await expect(cell(page, 'Lonely Field', 'used')).toContainText('Not in any layout');
    await expect(cell(page, 'Body', 'used')).toContainText('Article');
    await expect(cell(page, 'Page Builder', 'type')).toContainText('Matrix');
    // Fill rates were calculated by the seed: one of two articles has a summary.
    await expect(cell(page, 'Summary', 'fill')).toContainText('50%');
    // Every field is on one page.
    const fieldCount = await page.locator('pk-data-table > [data-cell="name"]').count();
    expect(fieldCount).toBeGreaterThanOrEqual(7);
    await expect(page.locator('pk-data-table > [data-cell="name"]:visible')).toHaveCount(fieldCount);
    // So the footer counts the fields rather than offering pages.
    const footer = page.locator('pk-data-table').locator('div[part="footer"]');
    await expect(footer).toContainText(`${fieldCount} fields`);
    await expect(footer.getByRole('navigation')).toHaveCount(0);
    expect(errors).toEqual([]);
});

test('narrows the table by source, search and type', async ({ page }) => {
    await openFields(page);

    await source(page, 'Not in any layout');
    await expect(fieldLink(page, 'Lonely Field')).toBeVisible();
    await expect(fieldLink(page, 'Body')).toBeHidden();

    await source(page, 'Flagged by Health');
    await expect(fieldLink(page, 'Summary 2')).toBeVisible();

    await source(page, 'All fields');
    // The data table's search sits in Craft's header, and also matches the layouts a field is used in.
    const search = page.locator('#header').getByRole('searchbox');
    await search.fill('text block');
    await expect(fieldLink(page, 'Heading')).toBeVisible();
    await expect(fieldLink(page, 'Body')).toBeHidden();

    await search.fill('');
    // The type filter is a combobox, so a site with many field types can search them.
    const typeFilter = page.getByRole('combobox', { name: 'Type' });
    await typeFilter.click();
    await typeFilter.fill('matr');
    await page.getByRole('option', { name: 'Matrix' }).click();
    await expect(fieldLink(page, 'Page Builder')).toBeVisible();
    await expect(fieldLink(page, 'Body')).toBeHidden();
    await expect(typeFilter).toHaveValue('Matrix');
});

test('shows what an export holds, then copies or downloads it', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await openFields(page);
    await select(page, 'Lonely Field');

    await openBulkActions(page);

    await bulkAction(page, 'Export…').click();
    const modal = dialog(page, 'Export “Lonely Field”');
    await expect(modal.locator('.field-manager-export-item')).toContainText('lonelyField');

    await modal.getByRole('button', { name: 'Copy JSON' }).click();
    await expect(modal.getByRole('button', { name: 'Copied' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('"handle": "lonelyField"');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        modal.getByRole('button', { name: 'Download', exact: true }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/^field-manager-export-\d{8}-\d{6}\.json$/);
    expect(fs.readFileSync(await download.path(), 'utf8')).toContain('"handle": "lonelyField"');
});

test('lists the fields a Matrix field’s entry types use in its export, so they can be left out', async ({ page }) => {
    await openFields(page);

    await rowAction(page, 'Page Builder', 'Export…');
    const modal = dialog(page, 'Export “Page Builder”');
    const heading = modal.getByRole('checkbox', { name: 'Include Heading' });
    await expect(heading).toBeChecked();
    await expect(modal.getByRole('button', { name: 'Download 2 fields' })).toBeVisible();

    await modal.locator('pk-checkbox[aria-label="Include Heading"]').click();
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        modal.getByRole('button', { name: 'Download', exact: true }).click(),
    ]);
    const json = fs.readFileSync(await download.path(), 'utf8');
    expect(json).toContain('"handle": "pageBuilder"');
    expect(json).not.toContain('"handle": "heading"');
});

test('exports the fields a Matrix field’s entry types use before the Matrix field', async ({ page }) => {
    await openFields(page);

    await rowAction(page, 'Page Builder', 'Export…');
    const modal = dialog(page, 'Export “Page Builder”');
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        modal.getByRole('button', { name: 'Download 2 fields' }).click(),
    ]);
    // Nested fields come first, so an import creates them before the field that uses them.
    expect(fs.readFileSync(await download.path(), 'utf8')).toMatch(/"handle": "heading"[\s\S]*"handle": "pageBuilder"/);
});

test('opens a field in Craft’s editor from its name', async ({ page }) => {
    await openFields(page);

    await fieldLink(page, 'Heading').click();

    await expect(fieldEditor(page).getByRole('textbox', { name: 'Handle' })).toHaveValue('heading');
    expect(page.url()).toContain('field-manager');
});

test('says what Health found in each field’s Health column', async ({ page }) => {
    await openFields(page);

    await expect(cell(page, 'Summary', 'health').locator('.field-manager-health-link')).toHaveAttribute('aria-label', /Might duplicate Summary 2/);
    // Not being in a layout is left to the Used In column.
    await expect(cell(page, 'Lonely Field', 'health')).not.toContainText('layout');
});

test('lists where a field is used in its Used In popover, and opens a layout from it', async ({ page }) => {
    await openFields(page);

    const usage = await openUsage(page, 'Summary');
    await expect(usage).toContainText('used in');
    await expect(usage).toContainText('Article');
    await expect(usage).toContainText('Content tab');
    await expect(usage).toContainText('1 of 2');

    await usage.getByRole('link', { name: 'Article', exact: true }).click();
    await expect(page.locator('#sidebar [data-source].sel')).toContainText('Article');
    await expect(layoutCell(page, 'Summary', 'name')).toBeVisible();
    expect(page.url()).toContain('source=layout');
});

test('names a Matrix field’s entry types in its Used In popover', async ({ page }) => {
    await openFields(page);

    const usage = await openUsage(page, 'Page Builder');
    await expect(usage).toContainText('Entry types:');
    await expect(usage).toContainText('Text Block');
});

test('clones a field in Craft’s field editor, filled in from the original', async ({ page }) => {
    await openFields(page);

    await rowAction(page, 'Lonely Field', 'Clone…');

    const editor = fieldEditor(page);
    await expect(editor).toContainText('Copying every setting from Lonely Field.');
    await expect(editor.getByRole('textbox', { name: 'Name' })).toHaveValue('Lonely Field Copy');
    await expect(editor.getByRole('textbox', { name: 'Handle' })).toHaveValue('lonelyFieldCopy');
    await expect(editor.getByRole('textbox', { name: 'Default Instructions' })).toHaveValue('Not used anywhere.');
    await editor.getByRole('textbox', { name: 'Name' }).fill('Lonely Field Clone');
    await editor.getByRole('textbox', { name: 'Handle' }).fill('lonelyFieldClone');
    await editor.getByRole('button', { name: 'Clone field' }).click();

    await expect(fieldLink(page, 'Lonely Field Clone')).toBeVisible();
});

test('creates a field without leaving Field Manager, tagged with the selected tag', async ({ page }) => {
    await openFields(page);
    await select(page, 'Lonely Field');
    await openBulkActions(page);
    await bulkAction(page, 'Tag…').click();
    const tags = dialog(page, 'Tags for “Lonely Field”');
    await tags.getByRole('textbox', { name: 'New Tag' }).fill('Drafts');
    await tags.getByRole('button', { name: 'Save tags' }).click();
    await source(page, 'Drafts');

    await page.getByRole('link', { name: 'New field' }).click();
    const editor = fieldEditor(page);
    await editor.getByRole('textbox', { name: 'Name' }).fill('Created Here');
    await expect(editor.getByRole('textbox', { name: 'Handle' })).toHaveValue('createdHere');
    await editor.getByRole('button', { name: 'Save', exact: true }).click();

    expect(page.url()).toContain('field-manager');
    // Drafts is still the source, so the new field shows only because it was given the tag.
    await expect(fieldLink(page, 'Created Here')).toBeVisible();
    await expect(cell(page, 'Created Here', 'name').locator('[title="Drafts"]')).toHaveCount(1);
});

test('bulk edits settings on the selected fields', async ({ page }) => {
    await openFields(page);
    await select(page, 'Replacement Body');

    await openBulkActions(page);

    await bulkAction(page, 'Edit settings…').click();
    const modal = dialog(page, 'Edit settings for 1 field');
    await modal.getByRole('textbox', { name: 'Instructions' }).fill('Edited in bulk');
    await modal.getByRole('button', { name: 'Update fields' }).click();

    await expect(page.getByText('Updated 1 field.')).toBeVisible();
});

test('tags fields, and lists each tag as a source', async ({ page }) => {
    await openFields(page);
    await select(page, 'Heading');

    await openBulkActions(page);

    await bulkAction(page, 'Tag…').click();
    const modal = dialog(page, 'Tags for “Heading”');
    await modal.getByRole('textbox', { name: 'New Tag' }).fill('Blocks');
    await modal.getByRole('button', { name: 'Save tags' }).click();

    await source(page, 'Blocks');
    await expect(fieldLink(page, 'Heading')).toBeVisible();
    await expect(fieldLink(page, 'Body')).toBeHidden();
});

test('adds a tag before any field has it', async ({ page }) => {
    await openFields(page);

    await page.locator('#sidebar').getByRole('link', { name: 'New tag' }).click();
    const modal = dialog(page, 'New tag');
    await modal.getByRole('textbox', { name: 'Name' }).fill('Marketing');
    await modal.getByRole('button', { name: 'Color' }).click();
    // Each colour shows its swatch, and the chosen one carries over to the closed select.
    await expect(page.locator('pk-option[value="blue"] pk-status[status="blue"]')).toHaveCount(1);
    await modal.locator('pk-option[value="blue"]').click();
    await expect(modal.getByRole('button', { name: 'Color' })).toContainText('Blue');
    await modal.getByRole('button', { name: 'Save', exact: true }).click();

    const tag = page.locator('#sidebar').getByRole('link', { name: /^Marketing/ });
    await expect(tag).toContainText('0');
    await expect(tag.locator('.field-manager-tag-dot')).toHaveAttribute('style', /--blue-500/);
});

test('says how much content a field has before deleting it', async ({ page }) => {
    await openFields(page);

    await rowAction(page, 'Summary', 'Delete…');

    const modal = dialog(page, 'Delete “Summary”');
    await expect(modal).toContainText('It has a value in 1 element');
    await modal.getByRole('button', { name: 'Cancel' }).click();
    await expect(fieldLink(page, 'Summary')).toBeVisible();
});

test('replaces a field in the layouts that use it', async ({ page }) => {
    await openFields(page);

    await rowAction(page, 'Body', 'Replace in layouts…');

    const modal = dialog(page, 'Replace “Body” in layouts');
    // Plugin Kit's select opens from a button named by its field label.
    await modal.getByRole('button', { name: 'Replace With' }).click();
    await page.getByRole('option', { name: `${fixture.fields.replacement.name} (${fixture.fields.replacement.handle})` }).click();
    await modal.getByRole('button', { name: 'Replace', exact: true }).click();

    await expect(cell(page, 'Body', 'used')).toContainText('Not in any layout');
    await expect(cell(page, 'Replacement Body', 'used')).toContainText('Article');
});
