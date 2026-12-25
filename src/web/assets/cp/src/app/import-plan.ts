// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// The import plan. Shows each changed field's settings comparison, warns when a field being created or updated
// uses another field from the file that's being skipped and isn't on this site, and says what the choices add up to.
// A kept import's choices are remembered for the browser tab, so refreshing the Review step keeps them.
import { safeJson, t } from './craft';

type PlanControl = HTMLInputElement | HTMLSelectElement;

// Where a kept import's Review choices are remembered, for as long as the browser tab is open.
function importChoicesKey(importId: string): string {
    return `field-manager-import:${importId}`;
}

interface PlanRow {
    row: HTMLTableRowElement;
    select: HTMLSelectElement | null;
    status: string;
    // Can't be imported, and isn't on this site either.
    unavailable: boolean;
    name: string;
    sourceUid: string;
    dependencies: string[];
    warning: HTMLElement | null;
    label: HTMLElement | null;
    names: HTMLElement | null;
}

export function mountImportPlan(root: HTMLElement): void {
    root.querySelectorAll<HTMLButtonElement>('[data-diff-toggle]').forEach((button) => button.addEventListener('click', () => {
        const diff = root.querySelector<HTMLElement>(`[data-diff="${CSS.escape(button.dataset.diffToggle ?? '')}"]`);
        if (!diff) return;
        diff.hidden = !diff.hidden;
        button.setAttribute('aria-expanded', String(!diff.hidden));
        button.closest('tr')?.classList.toggle('field-manager-plan-open', !diff.hidden);
    }));

    const rows: PlanRow[] = [...root.querySelectorAll<HTMLTableRowElement>('tr[data-plan-item]')].map((row) => ({
        row,
        select: row.querySelector<HTMLSelectElement>('select[name$="[action]"]'),
        status: row.dataset.status ?? '',
        unavailable: row.dataset.unavailable === '1',
        name: row.dataset.name ?? '',
        sourceUid: row.dataset.sourceUid ?? '',
        dependencies: ((safeJson(row.dataset.dependencies ?? '[]') as unknown[] | null) ?? []).map(String),
        warning: row.querySelector<HTMLElement>('[data-dependency-warning]'),
        label: row.querySelector<HTMLElement>('[data-plan-label]'),
        names: row.querySelector<HTMLElement>('[data-plan-names]'),
    }));
    const bySourceUid = new Map(rows.filter((item) => item.sourceUid).map((item) => [item.sourceUid, item]));

    const check = () => {
        rows.forEach((item) => {
            if (!item.warning) return;

            const action = item.select?.value ?? '';
            const missing = ['create', 'update'].includes(action)
                ? item.dependencies
                    .map((uid) => bySourceUid.get(uid))
                    .filter((dependency): dependency is PlanRow => !!dependency && (dependency.unavailable || (['new', 'conflict'].includes(dependency.status) && dependency.select?.value === 'skip')))
                : [];

            item.warning.hidden = !missing.length;
            item.warning.textContent = missing.length
                ? t('This field’s layouts use {fields}, which you’re not importing and this site doesn’t have.', { fields: missing.map((dependency) => `“${dependency.name}”`).join(', ') })
                : '';
        });
    };

    // The total sits in the wizard's footer, and the Import button is the Review step's primary action.
    const wizard = root.closest('pk-wizard');
    const total = wizard?.querySelector<HTMLElement>('[data-plan-total]') ?? null;
    const step = root.closest('pk-wizard-step');

    const summarise = () => {
        const count = (action: string) => rows.filter((item) => item.select?.value === action).length;
        const created = count('create');
        const updated = count('update');

        if (total) {
            if (created && updated) {
                total.textContent = t('Creates {created, plural, =1{# field} other{# fields}}, updates {updated}, and skips the rest.', { created, updated });
            } else if (created) {
                total.textContent = t('Creates {created, plural, =1{# field} other{# fields}}, and skips the rest.', { created });
            } else if (updated) {
                total.textContent = t('Updates {updated, plural, =1{# field} other{# fields}}, and skips the rest.', { updated });
            } else {
                total.textContent = t('Nothing will be created or updated with these choices.');
            }
        }

        step?.setAttribute('next-label', created + updated ? t('Import {count, plural, =1{# field} other{# fields}}', { count: created + updated }) : t('Import'));
    };

    // A field this site already has shows its name and handle inputs only while it's being created as a copy.
    const showNames = () => {
        rows.forEach((item) => {
            if (!item.label || !item.names) return;

            const creating = item.select?.value === 'create';
            item.label.hidden = creating;
            item.names.hidden = !creating;
            item.names.querySelectorAll('input').forEach((input) => { input.disabled = !creating; });
        });
    };

    const importId = root.closest<HTMLElement>('[data-import-id]')?.dataset.importId;
    const remember = importId ? rememberChoices(root, importChoicesKey(importId)) : () => {};

    rows.forEach((item) => item.select?.addEventListener('change', () => {
        showNames();
        check();
        summarise();
    }));
    root.addEventListener('change', remember);
    root.addEventListener('input', remember);
    showNames();
    check();
    summarise();

    // Only post what was changed. The rest falls back to the same defaults, and posting it all takes a large import
    // past PHP's `max_input_vars`.
    root.closest('form')?.addEventListener('formdata', (event) => {
        root.querySelectorAll<PlanControl>('[data-plan-item] input[name], [data-plan-item] select[name]').forEach((control) => {
            const unchanged = control instanceof HTMLSelectElement
                ? control.selectedOptions[0]?.defaultSelected
                : control.value === control.defaultValue;

            if (unchanged) event.formData.delete(control.name);
        });
    });
}

/**
 * Puts back the choices remembered for this import, and returns a function that remembers them again.
 */
function rememberChoices(root: HTMLElement, key: string): () => void {
    // Choices made before a field was created don't apply to it any more.
    const controls = () => [...root.querySelectorAll<PlanControl>('select[name], input[name]:not([type="hidden"])')].filter((control) => !control.closest('[data-created]'));
    const saved = (safeJson(readStorage(key) ?? '') ?? {}) as Record<string, unknown>;

    controls().forEach((control) => {
        if (!(control.name in saved)) return;

        const value = saved[control.name];

        if (control instanceof HTMLInputElement && control.type === 'checkbox') {
            control.checked = value === true;
        } else if (control instanceof HTMLSelectElement) {
            // The plan's built again on each visit, so a remembered choice is only used if it's still offered.
            if ([...control.options].some((option) => option.value === value)) control.value = String(value);
        } else if (typeof value === 'string') {
            control.value = value;
        }
    });

    return () => {
        const choices: Record<string, unknown> = {};
        controls().forEach((control) => {
            choices[control.name] = control instanceof HTMLInputElement && control.type === 'checkbox' ? control.checked : control.value;
        });
        writeStorage(key, JSON.stringify(choices));
    };
}

// Session storage can be turned off or full, and remembering choices isn't worth failing over.
function readStorage(key: string): string | null {
    try {
        return window.sessionStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStorage(key: string, value: string | null): void {
    try {
        if (value === null) {
            window.sessionStorage.removeItem(key);
        } else {
            window.sessionStorage.setItem(key, value);
        }
    } catch {
        // Nothing to do.
    }
}

/**
 * Forgets the Review choices remembered for an import.
 */
export function forgetImportChoices(importId: string): void {
    writeStorage(importChoicesKey(importId), null);
}
