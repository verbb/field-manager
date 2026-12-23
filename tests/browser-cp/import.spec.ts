import { expect, test } from '@playwright/test';
import { fixture } from './support';

test('reviews and applies an import', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/import');

    const json = JSON.stringify([{
        name: 'Imported Teaser', handle: 'importedTeaser', type: 'craft\\fields\\PlainText', settings: {},
        uid: '0f9b3b52-6d55-4f1c-8f36-2a1d7c1d9e01',
    }]);
    await page.getByText('Paste JSON instead').click();
    await page.getByRole('textbox', { name: 'Or paste the JSON' }).fill(json);
    await Promise.all([
        page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Review import' }).click(),
    ]);

    // New fields can be renamed on the plan, so their name and handle are in inputs.
    const item = page.locator('[data-plan-group="new"]').getByRole('row', { name: /Imported Teaser/ });
    await expect(item).toBeVisible();
    await expect(item.getByRole('textbox').first()).toHaveValue('Imported Teaser');

    await Promise.all([
        page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: /^Import( \d+ fields?)?$/ }).click(),
    ]);

    await expect(page.locator('#field-manager-import-result')).toContainText('Created');
    await expect(page.getByText('Import complete.')).toBeVisible();
    await expect(page.locator('pk-wizard')).toHaveAttribute('value', 'done');
});

test('goes back from the review to choosing a file', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/import');

    const json = JSON.stringify([{
        name: 'Imported Back', handle: 'importedBack', type: 'craft\\fields\\PlainText', settings: {},
        uid: '5d2a7c41-8e3b-4f6a-b0c9-1e4d7f2a9b63',
    }]);
    await page.getByText('Paste JSON instead').click();
    await page.getByRole('textbox', { name: 'Or paste the JSON' }).fill(json);
    await Promise.all([
        page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Review import' }).click(),
    ]);

    // The rail says where the file came from once that step is done.
    await expect(page.locator('pk-wizard')).toHaveAttribute('value', 'review');
    await expect(page.locator('pk-wizard-step[value="file"]')).toHaveAttribute('summary', 'Pasted JSON');

    await Promise.all([
        page.waitForURL(/field-manager\/import/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Back', exact: true }).click(),
    ]);

    // The pasted JSON is back in the paste box, ready to change and review again.
    await expect(page.locator('pk-wizard')).toHaveAttribute('value', 'file');
    await expect(page.getByText('Drop an export file here')).toBeVisible();
    const pasted = page.getByRole('textbox', { name: 'Or paste the JSON' });
    await expect(pasted).toBeVisible();
    await expect(pasted).toHaveValue(/"handle": "importedBack"/);

    await Promise.all([
        page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Review import' }).click(),
    ]);
    await expect(page.locator('[data-plan-group="new"]').getByRole('row', { name: /Imported Back/ })).toBeVisible();
});

test('shows code a field would add, and only imports it once confirmed', async ({ page }) => {
    const json = JSON.stringify([{
        name: 'Imported Code', handle: 'importedCode', type: 'craft\\fields\\PlainText', settings: {},
        translationMethod: 'custom', translationKeyFormat: '{{ craft.app.sites.currentSite.handle }}',
        uid: '2c1e4a8d-3b7f-4e3a-9d51-6f0a2b4c8e10',
    }]);
    const review = async () => {
        await page.goto('/index.php?p=admin/field-manager/import');
        await page.getByText('Paste JSON instead').click();
        await page.getByRole('textbox', { name: 'Or paste the JSON' }).fill(json);
        await Promise.all([
            page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
            page.getByRole('button', { name: 'Review import' }).click(),
        ]);
    };
    const submit = () => Promise.all([
        page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: /^Import( \d+ fields?)?$/ }).click(),
    ]);

    await review();
    const item = page.locator('#field-manager-plan').getByRole('row', { name: /Imported Code/ });
    await expect(item).toContainText('Includes code that would run on this site');
    await expect(item.locator('pre code')).toHaveText('{{ craft.app.sites.currentSite.handle }}');

    // Without the confirmation, the field isn't created.
    await submit();
    await expect(page.locator('#field-manager-import-result')).toContainText('This field includes code that would run on this site');

    await review();
    await page.locator('label').filter({ hasText: 'I’ve checked the code in this import' }).click();
    await submit();
    await expect(page.locator('#field-manager-import-result')).toContainText('Created');
});

test('compares a changed field’s settings with this site', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/import');

    // The seeded Summary field, exported elsewhere with a longer character limit.
    const json = JSON.stringify([{
        name: 'Summary', handle: 'summary', type: 'craft\\fields\\PlainText', uid: fixture.fields.summary.uid,
        instructions: 'A short summary.', settings: { charLimit: 200 },
    }]);
    await page.getByText('Paste JSON instead').click();
    await page.getByRole('textbox', { name: 'Or paste the JSON' }).fill(json);
    await Promise.all([
        page.waitForURL(/.*/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Review import' }).click(),
    ]);

    const group = page.locator('[data-plan-group="changed"]');
    await group.getByRole('button', { name: '1 setting differs' }).click();
    const diff = group.locator('.field-manager-diff');
    await expect(diff).toContainText('charLimit');
    await expect(diff.locator('.field-manager-diff-was')).toHaveText('120');
    await expect(diff.locator('.field-manager-diff-now')).toHaveText('200');
});

test('keeps the review and its choices through a refresh, including a copy of a field this site has', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/import');

    const json = JSON.stringify([{
        name: 'Summary', handle: 'summary', type: 'craft\\fields\\PlainText', uid: fixture.fields.summary.uid,
        instructions: 'A short summary.', settings: { charLimit: 200 },
    }]);
    await page.getByText('Paste JSON instead').click();
    await page.getByRole('textbox', { name: 'Or paste the JSON' }).fill(json);
    await Promise.all([
        page.waitForURL(/field-manager\/import\/review/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Review import' }).click(),
    ]);

    // A field this site has only gets a name and handle once it's being created as a copy.
    const row = page.locator('[data-plan-group="changed"]').getByRole('row', { name: /Summary/ });
    const handle = row.getByRole('textbox', { name: 'Handle' });
    await expect(handle).toBeHidden();
    await row.getByRole('combobox', { name: 'What to do with “Summary”' }).selectOption('create');
    await expect(handle).toBeVisible();
    await expect(handle).toHaveValue(/^summary\d+$/);
    await row.getByRole('textbox', { name: 'Name' }).fill('Summary Copy');

    await page.reload({ waitUntil: 'domcontentloaded' });

    await expect(row.getByRole('combobox', { name: 'What to do with “Summary”' })).toHaveValue('create');
    await expect(row.getByRole('textbox', { name: 'Name' })).toHaveValue('Summary Copy');
    await expect(page.locator('[data-plan-total]')).toContainText('Creates 1 field');
});

test('says what a chosen file holds, and won’t send one that can’t import', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/import');

    const file = page.locator('[data-import-file]');
    const status = page.locator('[data-import-file-status]');

    await file.setInputFiles({ name: 'broken.json', mimeType: 'application/json', buffer: Buffer.from('{"summary": ') });
    await expect(status).toHaveText('This file isn’t a Field Manager export. Choose a .json file exported from Field Manager.');
    await expect(page.locator('[data-import-drop]')).toHaveClass(/field-manager-dropzone-invalid/);

    // Next refuses the file, so nothing is sent and the page keeps it, with its message, on Choose a File.
    await page.getByRole('button', { name: 'Review import' }).click();
    await expect(page.locator('pk-wizard')).toHaveAttribute('value', 'file');
    await expect(page.locator('[data-import-file-name]')).toHaveText('broken.json');
    await expect(status).toBeVisible();
    expect(await file.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(false);

    await file.setInputFiles({ name: 'empty.json', mimeType: 'application/json', buffer: Buffer.from('[]') });
    await expect(status).toHaveText('This export has no fields in it. Choose another file.');

    const json = JSON.stringify([
        { name: 'File One', handle: 'fileOne', type: 'craft\\fields\\PlainText', settings: {} },
        { name: 'File Two', handle: 'fileTwo', type: 'craft\\fields\\PlainText', settings: {} },
    ]);
    await file.setInputFiles({ name: 'fields.json', mimeType: 'application/json', buffer: Buffer.from(json) });
    await expect(status).toHaveText('2 fields ready to review.');
    await expect(page.locator('[data-import-drop]')).toHaveClass(/field-manager-dropzone-chosen/);

    await Promise.all([
        page.waitForURL(/field-manager\/import\/review/, { waitUntil: 'domcontentloaded' }),
        page.getByRole('button', { name: 'Review import' }).click(),
    ]);
    await expect(page.locator('pk-wizard-step[value="file"]')).toHaveAttribute('summary', 'fields.json');
});

test('shows a spinner on Next while the step is sent', async ({ page }) => {
    await page.goto('/index.php?p=admin/field-manager/import');

    const json = JSON.stringify([{ name: 'Slow Field', handle: 'slowField', type: 'craft\\fields\\PlainText', settings: {} }]);
    await page.getByText('Paste JSON instead').click();
    await page.getByRole('textbox', { name: 'Or paste the JSON' }).fill(json);

    // Send the form into a hidden frame, so this page stays put to check while the step is sent. Playwright waits
    // for a page's navigation before reading it, so the page can't be checked while it's leaving.
    await page.evaluate(() => {
        document.body.append(Object.assign(document.createElement('iframe'), { name: 'field-manager-sink', hidden: true }));
        document.querySelector('pk-wizard')?.closest('form')?.setAttribute('target', 'field-manager-sink');
    });

    const next = page.locator('pk-wizard pk-button.next');
    await expect(next).not.toHaveAttribute('loading');
    await page.getByRole('button', { name: 'Review import' }).click();
    await expect(next).toHaveAttribute('loading');

    // The step really was sent, and reached the Review step.
    await expect.poll(() => page.frame({ name: 'field-manager-sink' })?.url() ?? '').toMatch(/field-manager\/import\/review/);
});
