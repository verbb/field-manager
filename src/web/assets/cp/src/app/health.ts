// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// The Health page. Each finding's fix opens the dialog or Craft screen it needs, and checks are turned on and off
// from the page. A field's name opens it in Craft's field editor.
import { editField, errorMessage, fieldInfo, refreshPage, safeJson } from './craft';
import { deleteFields, replaceField, showMerge } from './dialogs';

export function mountHealth(root: HTMLElement): void {
    const refresh = () => void refreshPage();
    const jsonField = (value: string | undefined) => fieldInfo((safeJson(value ?? '') ?? {}) as Record<string, unknown>);

    root.querySelectorAll<HTMLElement>('[data-health-open]').forEach((button) => button.addEventListener('click', () => {
        editField(Number(button.dataset.healthOpen), refresh);
    }));

    root.querySelectorAll<HTMLElement>('[data-health-edit]').forEach((button) => button.addEventListener('click', () => {
        editField(Number(button.dataset.healthEdit), refresh);
    }));

    root.querySelectorAll<HTMLElement>('[data-health-delete]').forEach((button) => button.addEventListener('click', () => {
        void deleteFields([jsonField(button.dataset.healthDelete)], refresh);
    }));

    root.querySelectorAll<HTMLElement>('[data-health-delete-all]').forEach((button) => button.addEventListener('click', () => {
        const fields = safeJson(button.dataset.healthDeleteAll ?? '[]');
        if (Array.isArray(fields)) void deleteFields(fields.map((field) => fieldInfo(field as Record<string, unknown>)), refresh);
    }));

    root.querySelectorAll<HTMLElement>('[data-health-replace]').forEach((button) => button.addEventListener('click', () => {
        void replaceField(jsonField(button.dataset.healthReplace), refresh, Number(button.dataset.replacement));
    }));

    root.querySelectorAll<HTMLElement>('[data-health-merge]').forEach((button) => button.addEventListener('click', () => {
        const group = safeJson(button.dataset.healthMerge ?? '') as { command: string; identical: boolean; names: string[] } | null;
        if (group) showMerge(group);
    }));

    // Checks are turned on and off from the passed and turned-off lists, and from each check's menu. Craft can move a
    // disclosure menu out of the page when it sets it up, so the clicks are handled on the document, once.
    if (!toggleBound) {
        toggleBound = true;
        document.addEventListener('click', (event) => {
            const button = (event.target as HTMLElement).closest<HTMLElement>('[data-check-toggle]');
            if (button) void toggleCheck(button, refresh);
        });
    }

    root.querySelectorAll<HTMLElement>('[data-check]').forEach((check) => mountCheck(check));
}

let toggleBound = false;

async function toggleCheck(button: HTMLElement, refresh: () => void): Promise<void> {
    try {
        const response = await window.Craft.sendActionRequest('POST', 'field-manager/health/toggle-check', {
            data: { check: button.dataset.checkToggle, enabled: button.dataset.enabled },
        });
        window.Craft.cp.displaySuccess(String(response.data.message ?? ''));
        refresh();
    } catch (error) {
        window.Craft.cp.displayError(errorMessage(error));
    }
}

// Checks opened or closed on this page, which stay that way when the page's content refreshes after a fix.
const openChecks = new Map<string, boolean>();

/**
 * A check's card opens and closes from its header, apart from the header's menu.
 */
function mountCheck(check: HTMLElement): void {
    const handle = check.dataset.check ?? '';
    const header = check.querySelector<HTMLElement>('[data-check-header]');
    const toggle = check.querySelector<HTMLButtonElement>('[data-check-toggle-open]');
    const body = check.querySelector<HTMLElement>('.field-manager-check-body');

    if (!header || !toggle || !body) {
        return;
    }

    const setOpen = (open: boolean) => {
        toggle.setAttribute('aria-expanded', String(open));
        check.classList.toggle('field-manager-check-open', open);
        body.hidden = !open;
    };

    setOpen(openChecks.get(handle) ?? check.dataset.defaultOpen === '1');

    header.addEventListener('click', (event) => {
        if ((event.target as HTMLElement).closest('[data-disclosure-trigger], .menu')) {
            return;
        }

        const open = toggle.getAttribute('aria-expanded') !== 'true';
        openChecks.set(handle, open);
        setOpen(open);
    });
}
