// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

import type { PkStepChangeEvent } from '@verbb/plugin-kit-web';
import { element, safeJson, t } from './craft';
import { forgetImportChoices } from './import-plan';

// The import wizard. Moving on posts the page's form to the step's action, which Plugin Kit's wizard does itself.
// Each page's form only knows how to move forward, so going back, or opening an earlier step from the rail, opens
// Choose a File again.
export function mountImportWizard(wizard: HTMLElement): void {
    const restartUrl = wizard.dataset.restartUrl;

    if (wizard.dataset.wizardMounted) {
        return;
    }

    wizard.dataset.wizardMounted = 'true';

    // A finished import has nothing left to review, so its remembered choices go.
    if (wizard.dataset.importId && wizard.hasAttribute('data-import-done')) {
        forgetImportChoices(wizard.dataset.importId);
    }

    wizard.addEventListener('pk-step-change', (event) => {
        if ((event as PkStepChangeEvent).detail.direction === 'next' || !restartUrl) {
            return;
        }

        event.preventDefault();
        restart(wizard, restartUrl);
    });

    showLoadingWhileSubmitting(wizard);
}

// Moving on reloads the page, and reading the file or importing the fields can take a while, so Next shows a
// spinner until the next page arrives. The loading button also ignores clicks, so the step can't be sent twice.
function showLoadingWhileSubmitting(wizard: HTMLElement): void {
    const form = wizard.closest('form');
    const setLoading = (loading: boolean) => Object.assign(wizard, { loading });

    if (!form) {
        return;
    }

    // A step that refuses to move on, like Choose a File with a bad file, cancels before the form submits, so it never
    // shows a spinner.
    form.addEventListener('submit', (event) => {
        setLoading(true);

        // Another handler on the form may still stop the submit, which leaves the page where it is.
        setTimeout(() => {
            if (event.defaultPrevented) {
                setLoading(false);
            }
        });
    });

    // Coming back to this page from the browser's history restores it as it was left, spinner and all.
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) {
            setLoading(false);
        }
    });
}

// Opens Choose a File again. Pasted JSON goes back into the paste box, posted to the Import page, which shows
// whatever `data` it's given. A chosen file can't be put back into the file input, so it starts empty.
function restart(wizard: HTMLElement, url: string): void {
    const form = wizard.closest('form');
    const data = form?.querySelector<HTMLInputElement>('input[type="hidden"][name="data"]')?.value ?? '';
    const fromFile = !!form?.querySelector('input[name="fileName"]');

    if (!data || fromFile) {
        window.location.href = url;
        return;
    }

    // The review holds the JSON as one line, so lay it out again for the paste box.
    const parsed = safeJson(data);
    const pasted = parsed === null ? data : JSON.stringify(parsed, null, 4);

    const back = element('form', { method: 'post', action: url, hidden: '' }) as HTMLFormElement;
    const add = (name: string, value: string) => back.append(Object.assign(element('input', { type: 'hidden', name }), { value }));
    add(window.Craft.csrfTokenName, window.Craft.csrfTokenValue);
    add('data', pasted);
    document.body.append(back);
    back.submit();
}

// The Import page's drop area. Its file input covers the whole area, so the browser handles both clicking and
// dropping a file; this shows which file was chosen and marks the area while a file is dragged over it.
export function mountImport(root: HTMLElement): void {
    const drop = root.querySelector<HTMLElement>('[data-import-drop]');
    const input = root.querySelector<HTMLInputElement>('[data-import-file]');
    const name = root.querySelector<HTMLElement>('[data-import-file-name]');
    const status = root.querySelector<HTMLElement>('[data-import-file-status]');

    if (!drop || !input || !name || !status) {
        return;
    }

    // Choosing a file again while the last one is still being read shouldn't let the older file's result win.
    let reading = 0;

    const showFile = async () => {
        const file = input.files?.[0];
        const current = ++reading;

        name.hidden = !file;
        name.textContent = file ? file.name : '';
        status.hidden = true;
        status.textContent = '';
        input.setCustomValidity('');
        drop.classList.toggle('field-manager-dropzone-chosen', !!file);
        drop.classList.remove('field-manager-dropzone-invalid');

        if (!file) {
            return;
        }

        const summary = describeExport(await file.text().catch(() => ''));

        if (current !== reading) {
            return;
        }

        status.hidden = false;
        status.textContent = summary.error ?? t('{count, plural, =1{# field} other{# fields}} ready to review.', { count: summary.count });

        // Marks the file input invalid, so Next can refuse it below.
        if (summary.error) {
            input.setCustomValidity(summary.error);
            drop.classList.remove('field-manager-dropzone-chosen');
            drop.classList.add('field-manager-dropzone-invalid');
        }
    };

    input.addEventListener('change', showFile);
    input.addEventListener('dragenter', () => drop.classList.add('field-manager-dropzone-over'));
    ['dragleave', 'drop'].forEach((type) => input.addEventListener(type, () => drop.classList.remove('field-manager-dropzone-over')));

    // Craft's main form is `novalidate`, so the browser would send a file that can't import. Moving on stops here
    // instead, and the browser shows why beside the drop area.
    root.closest('[data-field-manager-wizard]')?.addEventListener('pk-step-change', (event) => {
        if ((event as PkStepChangeEvent).detail.direction === 'next' && !input.checkValidity()) {
            event.preventDefault();
            input.reportValidity();
        }
    });

    void showFile();
}

// A quick look at a chosen file, matching what `Import::getData()` accepts: JSON holding an object or a list, each
// entry one field. Anything subtler, like an unsupported field type, is left to the Review step.
function describeExport(json: string): { count: number; error?: string } {
    const data = safeJson(json);

    if (data === null || typeof data !== 'object') {
        return { count: 0, error: t('This file isn’t a Field Manager export. Choose a .json file exported from Field Manager.') };
    }

    const count = Object.keys(data).length;

    return count ? { count } : { count, error: t('This export has no fields in it. Choose another file.') };
}
