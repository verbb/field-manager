// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// The dialogs every screen shares. Each is built the first time it's needed and reused after that, so a page
// never holds more than one of each.
import { element, errorMessage, loadAllFields, openFieldEditor, submitForm, t, valueCounts, type FieldInfo } from './craft';

type DialogElement = HTMLElement & { open: boolean };
type ValueElement = HTMLElement & { value: string };
type CheckElement = HTMLElement & { checked: boolean; indeterminate: boolean };

// The colours Craft offers for entry types and other components (`craft\enums\Color`).
const COLORS = ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'gray'];

function dialog(label: string): DialogElement {
    const node = element('pk-dialog', { label, class: 'field-manager-dialog' }) as DialogElement;
    document.body.append(node);
    return node;
}

function button(label: string, primary = false): HTMLElement {
    return element('pk-button', primary ? { slot: 'footer', variant: 'primary' } : { slot: 'footer' }, label);
}

// pk-select has no label of its own, so it sits in a pk-field shell and carries the same text as its accessible name.
function labelledSelect(label: string, placeholder?: string, instructions?: string): { field: HTMLElement; select: ValueElement } {
    const field = element('pk-field', instructions ? { label, instructions } : { label });
    const select = element('pk-select', placeholder ? { 'aria-label': label, placeholder } : { 'aria-label': label }) as ValueElement;
    field.append(select);

    return { field, select };
}

async function run(request: () => Promise<{ data: Record<string, unknown> }>, success: string, onDone: () => void): Promise<boolean> {
    try {
        const response = await request();
        window.Craft.cp.displaySuccess(String(response.data.message ?? success));
        onDone();
        return true;
    } catch (error) {
        window.Craft.cp.displayError(errorMessage(error));
        return false;
    }
}

// Export
// ---------------------------------------------------------------------------

interface ExportPreview {
    fields: { id: number; name: string; handle: string; type: string; icon: string }[];
    nested: { id: number; name: string; handle: string; type: string; icon: string; usedBy: string[] }[];
    exportIds: number[];
    json: string;
}

let exportParts: {
    dialog: DialogElement;
    loading: HTMLElement;
    list: HTMLElement;
    note: HTMLElement;
    copy: HTMLElement;
    download: HTMLElement;
    fields: FieldInfo[];
    exportIds: number[];
    json: string;
    request: number;
    copiedTimer: number;
} | null = null;

/**
 * Exports fields as a JSON file, or copies the JSON. The dialog lists what the file holds, with the fields that
 * Matrix entry types and Neo block types use listed under them, ticked, so they can be left out.
 */
export function exportFields(fields: FieldInfo[]): void {
    if (!exportParts) {
        const node = dialog(t('Export fields'));
        const loading = element('div', { class: 'field-manager-export-loading', role: 'status' });
        const list = element('div', { class: 'field-manager-export-list' });
        const note = element('p', { class: 'light field-manager-export-note' }, t('The other site needs any field you untick, or the fields that use it won’t import.'));
        const hint = element('p', { class: 'light' }, t('Import this file on another site from Field Manager’s Import page.'));
        const download = button(t('Download'), true);
        const copy = button(t('Copy JSON'));
        const cancel = button(t('Cancel'));
        node.append(loading, list, note, hint, cancel, copy, download);

        cancel.addEventListener('click', () => { node.open = false; });
        copy.addEventListener('click', async () => {
            const parts = exportParts!;
            if (!parts.json) return;

            try {
                await navigator.clipboard.writeText(parts.json);
            } catch {
                window.Craft.cp.displayError(t('Couldn’t copy the JSON.'));
                return;
            }

            parts.copy.textContent = t('Copied');
            window.clearTimeout(parts.copiedTimer);
            parts.copiedTimer = window.setTimeout(() => { parts.copy.textContent = t('Copy JSON'); }, 2000);
        });
        download.addEventListener('click', () => {
            const parts = exportParts!;
            if (!parts.exportIds.length) return;
            submitForm('field-manager/base/export', { selectedFields: parts.exportIds.map(String), download: '1' });
            parts.dialog.open = false;
        });
        list.addEventListener('change', () => void loadExportPreview());

        exportParts = { dialog: node, loading, list, note, copy, download, fields: [], exportIds: [], json: '', request: 0, copiedTimer: 0 };
    }

    window.clearTimeout(exportParts.copiedTimer);
    exportParts.fields = fields;
    exportParts.exportIds = [];
    exportParts.json = '';
    exportParts.list.replaceChildren();
    exportParts.note.hidden = true;
    exportParts.copy.textContent = t('Copy JSON');
    exportParts.download.textContent = t('Download');
    exportParts.dialog.setAttribute('label', fields.length === 1 ? t('Export “{name}”', { name: fields[0].name }) : t('Export {count} fields', { count: fields.length }));
    exportParts.dialog.open = true;

    void loadExportPreview(true);
}

async function loadExportPreview(first = false): Promise<void> {
    const parts = exportParts!;
    const request = ++parts.request;
    const nestedIds = first ? undefined : [...parts.list.querySelectorAll<CheckElement & HTMLElement>('pk-checkbox[data-nested-id]')].filter((box) => box.checked).map((box) => box.dataset.nestedId);

    setExportBusy(parts, first ? 'loading' : 'updating');

    let preview: ExportPreview;

    try {
        const response = await window.Craft.sendActionRequest('POST', 'field-manager/base/export-preview', {
            data: { fieldIds: parts.fields.map((field) => field.id), ...(nestedIds ? { nestedIds } : {}) },
        });
        preview = response.data as unknown as ExportPreview;
    } catch (error) {
        if (request !== parts.request) return;

        // With nothing loaded yet, the dialog has nothing else to show, so the error goes where the list would be.
        if (first) {
            parts.loading.replaceChildren(element('p', { class: 'error' }, errorMessage(error)));
            return;
        }

        window.Craft.cp.displayError(errorMessage(error));
        setExportBusy(parts, null);
        return;
    }

    // A later change has asked again, so this answer is out of date.
    if (request !== parts.request) return;

    if (first) {
        const row = (item: ExportPreview['fields'][number], extra?: Node) => {
            const node = element('div', { class: 'field-manager-export-item' });
            const icon = element('span', { class: 'cp-icon small' });
            icon.innerHTML = item.icon;
            node.append(extra ?? icon, element('strong', {}, item.name), element('code', { class: 'light' }, item.handle), element('span', { class: 'flex-grow' }), element('span', { class: 'light' }, item.type));
            return node;
        };

        preview.fields.forEach((item) => parts.list.append(row(item)));
        preview.nested.forEach((item) => {
            const box = element('pk-checkbox', { checked: '', 'data-nested-id': String(item.id), 'aria-label': t('Include {name}', { name: item.name }) });
            const node = row(item, box);
            node.classList.add('field-manager-export-nested');
            node.querySelector('.flex-grow + .light')!.textContent = t('Used by {fields}', { fields: item.usedBy.join(', ') });
            parts.list.append(node);
        });

        parts.note.hidden = !preview.nested.length;
    }

    parts.exportIds = preview.exportIds;
    parts.json = preview.json;
    parts.download.textContent = preview.exportIds.length > 1 ? t('Download {count} fields', { count: preview.exportIds.length }) : t('Download');
    setExportBusy(parts, null);
}

/**
 * Shows that the export is loading. The first load has nothing to show yet, so a spinner takes the list's place.
 * Later loads, after a nested field is ticked or unticked, keep the list and spin the Download button.
 */
function setExportBusy(parts: NonNullable<typeof exportParts>, state: 'loading' | 'updating' | null): void {
    if (state === 'loading') {
        parts.loading.replaceChildren(element('pk-spinner', { size: 'md' }), element('span', { class: 'visually-hidden' }, t('Loading…')));
    }

    parts.loading.hidden = state !== 'loading';
    parts.download.toggleAttribute('loading', state === 'updating');
    parts.download.toggleAttribute('disabled', state === 'loading');
    parts.copy.toggleAttribute('disabled', state !== null);
}

// Clone
// ---------------------------------------------------------------------------

/**
 * Opens Craft's field editor filled in from the field, so anything can change before the copy is saved.
 */
export function cloneField(field: FieldInfo, onDone: (fieldId: number) => void): void {
    openFieldEditor('field-manager/fields/clone', { fieldId: field.id }, onDone);
}

// Bulk edit
// ---------------------------------------------------------------------------

let bulkParts: { dialog: DialogElement; translation: ValueElement; searchable: ValueElement; instructions: ValueElement; ids: number[]; onDone: () => void } | null = null;

/**
 * Changes the settings every field type shares, on several fields at once.
 */
export function bulkEditFields(ids: number[], onDone: () => void): void {
    if (!bulkParts) {
        const node = dialog(t('Edit settings'));
        const note = element('p', { class: 'light' }, t('Only the settings you change here are updated. Fields that don’t support the chosen translation method keep their own.'));
        const { field: translationField, select: translation } = labelledSelect(t('Translation Method'), t('Don’t change'));
        [['none', t('Not translatable')], ['site', t('Translate for each site')], ['siteGroup', t('Translate for each site group')], ['language', t('Translate for each language')]].forEach(([value, label]) => {
            translation.append(element('pk-option', { value }, label));
        });
        const { field: searchableField, select: searchable } = labelledSelect(t('Searchable'), t('Don’t change'));
        searchable.append(element('pk-option', { value: '1' }, t('Yes')), element('pk-option', { value: '0' }, t('No')));
        const instructions = element('pk-textarea', { label: t('Instructions'), placeholder: t('Don’t change'), rows: '3' }) as ValueElement;
        const save = button(t('Update fields'), true);
        const cancel = button(t('Cancel'));
        node.append(note, translationField, searchableField, instructions, cancel, save);

        cancel.addEventListener('click', () => { node.open = false; });
        save.addEventListener('click', async () => {
            const parts = bulkParts!;
            const data: Record<string, unknown> = { fieldIds: parts.ids };
            if (parts.translation.value) data.translationMethod = parts.translation.value;
            if (parts.searchable.value !== '') data.searchable = parts.searchable.value;
            if (parts.instructions.value) data.instructions = parts.instructions.value;

            // A translation change moves values between sites, so say how much content it touches.
            if (parts.translation.value) {
                const total = Object.values(await valueCounts(parts.ids)).reduce((sum, count) => sum + count, 0);
                if (total && !window.confirm(t('These fields have values in {count, plural, =1{# element} other{# elements}}. Changing the translation method changes which sites share those values. Continue?', { count: total }))) return;
            }

            const done = await run(() => window.Craft.sendActionRequest('POST', 'field-manager/base/bulk-edit', { data }), t('Fields updated.'), parts.onDone);
            if (done) node.open = false;
        });

        bulkParts = { dialog: node, translation, searchable, instructions, ids: [], onDone };
    }

    bulkParts.ids = ids;
    bulkParts.onDone = onDone;
    bulkParts.dialog.setAttribute('label', t('Edit settings for {count, plural, =1{# field} other{# fields}}', { count: ids.length }));
    bulkParts.translation.value = '';
    bulkParts.searchable.value = '';
    bulkParts.instructions.value = '';
    bulkParts.dialog.open = true;
}

// Tags
// ---------------------------------------------------------------------------

let tagParts: { dialog: DialogElement; list: HTMLElement; newTag: ValueElement; fields: FieldInfo[]; onDone: () => void } | null = null;

/**
 * Adds and removes tags on fields. A tag only some of the fields have starts partly ticked and is left alone
 * unless it's changed.
 */
export function tagFields(fields: FieldInfo[], allTags: string[], onDone: () => void): void {
    if (!tagParts) {
        const node = dialog(t('Tag fields'));
        const list = element('div', { class: 'field-manager-tag-choices' });
        const newTag = element('pk-input', { label: t('New Tag'), placeholder: t('Such as “Commerce”') }) as ValueElement;
        const note = element('p', { class: 'light' }, t('Tags are saved in project config, so they deploy with the rest of your fields. Each one is a source on the Fields page.'));
        const save = button(t('Save tags'), true);
        const cancel = button(t('Cancel'));
        node.append(list, newTag, note, cancel, save);

        cancel.addEventListener('click', () => { node.open = false; });
        save.addEventListener('click', async () => {
            const parts = tagParts!;
            const add: string[] = [];
            const remove: string[] = [];

            parts.list.querySelectorAll<CheckElement>('pk-checkbox').forEach((checkbox) => {
                if (checkbox.indeterminate) return;
                (checkbox.checked ? add : remove).push(checkbox.dataset.tag ?? '');
            });

            if (parts.newTag.value.trim()) add.push(parts.newTag.value.trim());

            const done = await run(() => window.Craft.sendActionRequest('POST', 'field-manager/base/save-tags', {
                data: { fieldIds: parts.fields.map((field) => field.id), add, remove },
            }), t('Tags saved.'), parts.onDone);
            if (done) node.open = false;
        });

        tagParts = { dialog: node, list, newTag, fields: [], onDone };
    }

    tagParts.fields = fields;
    tagParts.onDone = onDone;
    tagParts.dialog.setAttribute('label', fields.length === 1 ? t('Tags for “{name}”', { name: fields[0].name }) : t('Tag {count} fields', { count: fields.length }));
    tagParts.newTag.value = '';
    tagParts.list.replaceChildren(...allTags.map((tag) => {
        const count = fields.filter((field) => field.tags.includes(tag)).length;
        const checkbox = element('pk-checkbox', { 'data-tag': tag }, tag) as CheckElement;
        checkbox.checked = count === fields.length;
        checkbox.indeterminate = count > 0 && count < fields.length;
        return checkbox;
    }));
    tagParts.list.hidden = !allTags.length;
    tagParts.dialog.open = true;
}

let newTagParts: { dialog: DialogElement; name: ValueElement; color: ValueElement; onDone: () => void } | null = null;

/**
 * Adds a tag before any field has it.
 */
export function newTag(onDone: () => void): void {
    if (!newTagParts) {
        const node = dialog(t('New tag'));
        const name = element('pk-input', {
            label: t('Name'),
            instructions: t('Shown as a source on the Fields page, and beside each field that has it.'),
            required: '',
        }) as ValueElement;
        const { field: colorField, select: color } = labelledSelect(t('Color'), t('No color'), t('The color of the tag’s dot.'));
        COLORS.forEach((value) => {
            const option = element('pk-option', { value }, window.Craft.t('app', value.charAt(0).toUpperCase() + value.slice(1)));
            option.prepend(element('pk-status', { slot: 'start', status: value }));
            color.append(option);
        });
        const save = button(t('Save'), true);
        const cancel = button(t('Cancel'));
        node.append(name, colorField, cancel, save);

        cancel.addEventListener('click', () => { node.open = false; });
        save.addEventListener('click', async () => {
            const parts = newTagParts!;
            if (!parts.name.value.trim()) return;
            const done = await run(() => window.Craft.sendActionRequest('POST', 'field-manager/base/create-tag', {
                data: { name: parts.name.value.trim(), color: parts.color.value },
            }), t('Tag saved.'), parts.onDone);
            if (done) node.open = false;
        });

        newTagParts = { dialog: node, name, color, onDone };
    }

    newTagParts.onDone = onDone;
    newTagParts.name.value = '';
    newTagParts.color.value = '';
    newTagParts.dialog.open = true;
}

// Replace in layouts
// ---------------------------------------------------------------------------

let replaceParts: { dialog: DialogElement; note: HTMLElement; target: ValueElement; field: FieldInfo | null; onDone: () => void } | null = null;

/**
 * Puts another field of the same type in this field's place in every entry type layout that uses it.
 *
 * @param preferredId A field to choose by default, such as the duplicate it's being replaced with.
 */
export async function replaceField(field: FieldInfo, onDone: () => void, preferredId?: number): Promise<void> {
    if (!replaceParts) {
        const node = dialog(t('Replace in layouts'));
        const note = element('p', { class: 'light' });
        const { field: targetField, select: target } = labelledSelect(t('Replace With'));
        const save = button(t('Replace'), true);
        const cancel = button(t('Cancel'));
        node.append(note, targetField, cancel, save);

        cancel.addEventListener('click', () => { node.open = false; });
        save.addEventListener('click', async () => {
            const parts = replaceParts!;
            if (!parts.field || !parts.target.value) return;
            try {
                const response = await window.Craft.sendActionRequest('POST', 'field-manager/base/replace-field', { data: { fieldId: parts.field.id, replacementId: parts.target.value } });
                const skipped = Array.isArray(response.data.skipped) ? response.data.skipped.map(String) : [];
                node.open = false;
                window.Craft.cp.displaySuccess(String(response.data.message ?? ''));
                if (skipped.length) window.Craft.cp.displayNotice(t('Not changed, so change these by hand: {layouts}', { layouts: skipped.join(', ') }));
                parts.onDone();
            } catch (error) {
                window.Craft.cp.displayError(errorMessage(error));
            }
        });

        replaceParts = { dialog: node, note, target, field: null, onDone };
    }

    const candidates = (await loadAllFields()).filter((candidate) => candidate.id !== field.id && candidate.typeClass === field.typeClass && !candidate.missing);

    replaceParts.field = field;
    replaceParts.onDone = onDone;
    replaceParts.dialog.setAttribute('label', t('Replace “{name}” in layouts', { name: field.name }));
    replaceParts.note.textContent = t('Every entry type that uses “{name}” will use the field you choose instead, keeping the same label and handle. Values entries already have are kept and show in the new field. Fields that hold their own entries or blocks, such as Matrix, start empty. To keep those, merge the fields from the Health page instead.', { name: field.name });
    replaceParts.target.replaceChildren(...candidates.map((candidate) => element('pk-option', { value: String(candidate.id) }, `${candidate.name} (${candidate.handle})`)));
    replaceParts.target.value = preferredId && candidates.some((candidate) => candidate.id === preferredId) ? String(preferredId) : '';

    if (!candidates.length) {
        window.Craft.cp.displayNotice(t('There are no other fields of this type to put in its place.'));
        return;
    }

    replaceParts.dialog.open = true;
}

// Delete
// ---------------------------------------------------------------------------

let deleteParts: { dialog: DialogElement; message: HTMLElement; impact: HTMLElement; list: HTMLElement; confirm: HTMLElement; fields: FieldInfo[]; onDone: () => void } | null = null;

/**
 * Deletes fields after saying how much content goes with them.
 */
export async function deleteFields(fields: FieldInfo[], onDone: () => void): Promise<void> {
    if (!deleteParts) {
        const node = dialog(t('Delete fields'));
        const message = element('p');
        const impact = element('pk-alert', { variant: 'error' });
        const list = element('ul', { class: 'field-manager-dialog-list' });
        const confirm = element('pk-button', { slot: 'footer', variant: 'primary' });
        const cancel = button(t('Cancel'));
        node.append(message, impact, list, cancel, confirm);

        cancel.addEventListener('click', () => { node.open = false; });
        // Closing the dialog couldn't stop the request, so it stays open until that's done.
        node.addEventListener('pk-hide', (event) => { if (confirm.hasAttribute('loading')) event.preventDefault(); });
        confirm.addEventListener('click', async () => {
            // A second click would send the same fields again.
            if (confirm.hasAttribute('loading')) return;

            const parts = deleteParts!;
            const setBusy = (busy: boolean) => {
                confirm.toggleAttribute('loading', busy);
                cancel.toggleAttribute('disabled', busy);
            };

            // One request, as Craft writes the whole project config after each one that changes it.
            setBusy(true);

            try {
                const response = await window.Craft.sendActionRequest('POST', 'field-manager/base/delete-fields', { data: { fieldIds: parts.fields.map((field) => field.id) } });
                const deleted = Number(response.data.deleted ?? 0);
                const failed = Array.isArray(response.data.failed) ? response.data.failed.map(String) : [];
                node.open = false;
                failed.forEach((name) => window.Craft.cp.displayError(t('Couldn’t delete “{name}”.', { name })));

                if (deleted) window.Craft.cp.displaySuccess(deleted === 1 ? t('Field deleted.') : t('{count} fields deleted.', { count: deleted }));

                // Refresh even if none were, as they might have been deleted elsewhere.
                parts.onDone();
            } catch (error) {
                window.Craft.cp.displayError(errorMessage(error));
            } finally {
                setBusy(false);
            }
        });

        deleteParts = { dialog: node, message, impact, list, confirm, fields: [], onDone };
    }

    const parts = deleteParts;
    const one = fields.length === 1;
    parts.fields = fields;
    parts.onDone = onDone;
    parts.dialog.setAttribute('label', one ? t('Delete “{name}”', { name: fields[0].name }) : t('Delete {count} fields', { count: fields.length }));
    parts.message.textContent = one ? t('Are you sure you want to delete “{name}” and all its content?', { name: fields[0].name }) : t('Are you sure you want to delete these {count} fields and all their content?', { count: fields.length });
    parts.confirm.textContent = one ? t('Delete field') : t('Delete {count} fields', { count: fields.length });
    parts.list.replaceChildren(...(one ? [] : fields.map((field) => element('li', {}, `${field.name} (${field.handle})`))));
    parts.impact.hidden = true;
    parts.dialog.open = true;

    // Say how much content goes with the fields once it's counted.
    const counts = await valueCounts(fields.map((field) => field.id));
    const values = Object.values(counts).reduce((sum, count) => sum + count, 0);
    const layouts = fields.reduce((sum, field) => sum + field.usedBy, 0);
    const notes = one ? [
        values ? t('It has a value in {count, plural, =1{# element} other{# elements}}, which will be deleted.', { count: values }) : '',
        layouts ? t('It’ll be removed from {count, plural, =1{# field layout} other{# field layouts}}.', { count: layouts }) : '',
    ] : [
        values ? t('They have a value in {count, plural, =1{# element} other{# elements}}, which will be deleted.', { count: values }) : '',
        layouts ? t('They’ll be removed from {count, plural, =1{# field layout} other{# field layouts}}.', { count: layouts }) : '',
    ];
    const impact = notes.filter(Boolean);

    parts.impact.textContent = impact.join(' ');
    parts.impact.hidden = !impact.length;
}

// Merge
// ---------------------------------------------------------------------------

let mergeParts: { dialog: DialogElement; command: HTMLElement; settings: HTMLElement } | null = null;

/**
 * Explains merging and shows Craft's `fields/merge` command, which asks which field to keep and moves content.
 */
export function showMerge(group: { command: string; identical: boolean; names: string[] }): void {
    if (!mergeParts) {
        const node = dialog(t('Merge fields'));
        const intro = element('p', {}, t('Craft merges fields from the command line. It asks which field to keep, moves every layout onto it and copies the other fields’ content across.'));
        const command = element('pk-code-block', {
            language: 'shell',
            'region-label': t('Merge command'),
            'copy-label': t('Copy the command'),
        });
        const migration = element('p', { class: 'light' }, t('Craft writes a content migration for the merge. Commit it, then run Craft’s migrations on your other environments.'));
        const settings = element('pk-alert', { variant: 'warning' }, t('These fields’ settings differ. The field you keep decides the settings, so check them before you merge.'));
        const done = button(t('Done'), true);
        node.append(intro, command, migration, settings, done);
        done.addEventListener('click', () => { node.open = false; });

        mergeParts = { dialog: node, command, settings };
    }

    mergeParts.dialog.setAttribute('label', t('Merge {fields}', { fields: group.names.join(', ') }));
    // As text content rather than `code`, so the command stays in the dialog's own text, not only the shadow root.
    mergeParts.command.textContent = group.command;
    mergeParts.settings.hidden = group.identical;
    mergeParts.dialog.open = true;
}
