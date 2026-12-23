// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// Field Manager's control panel screens: Fields, Health, Import and the import plan. Each mounts on its own
// root element, and mounts again after a change refreshes the page's content. Plugin Kit's components are
// registered once by plugin-kit.js; this bundle only uses them.
import { onRefresh, openFieldEditor } from './app/craft';
import { createdField, mountFields } from './app/fields';
import { mountHealth } from './app/health';
import { mountImport, mountImportWizard } from './app/import';
import { mountImportPlan } from './app/import-plan';

const screens: [string, (root: HTMLElement) => void][] = [
    ['[data-field-manager-fields]', mountFields],
    ['[data-field-manager-health]', mountHealth],
    ['[data-field-manager-wizard]', mountImportWizard],
    ['[data-field-manager-import]', mountImport],
    ['[data-field-manager-plan]', mountImportPlan],
];

function mount(): void {
    screens.forEach(([selector, mountScreen]) => document.querySelectorAll<HTMLElement>(selector).forEach((root) => mountScreen(root)));
}

onRefresh(mount);

// Plugin Kit's dialogs are custom elements, so wait for them before anything can open one.
void customElements.whenDefined('pk-dialog').then(mount);

// New field opens Craft's field editor in a slideout, on the Fields page and its first-run page. Modified clicks
// still follow the link to Craft's own screen.
document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('[data-new-field]');
    const mouse = event as MouseEvent;
    if (!link || mouse.metaKey || mouse.ctrlKey || mouse.shiftKey || mouse.button !== 0) return;

    event.preventDefault();
    openFieldEditor('fields/edit-field', {}, (fieldId) => void createdField(fieldId));
});
