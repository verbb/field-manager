// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// Craft's globals and small helpers shared by every Field Manager screen.

interface GarnishEvents {
    on(event: string, callback: (event: { data?: Record<string, unknown> }) => void): void;
}

interface CraftSlideout extends GarnishEvents {
    open(): void;
    close(): void;
    destroy(): void;
}

interface CraftGlobal {
    t(category: string, message: string, params?: Record<string, string | number>): string;
    sendActionRequest(method: string, action: string, options?: { data?: unknown; params?: Record<string, unknown> }): Promise<{ data: Record<string, unknown> }>;
    getActionUrl(action: string): string;
    initUiElements(container?: HTMLElement): void;
    csrfTokenName: string;
    csrfTokenValue: string;
    cp: { displaySuccess(message: string): void; displayError(message?: string): void; displayNotice(message: string): void };
    CpScreenSlideout: new (action: string, settings: { params: Record<string, unknown> }) => GarnishEvents;
    Slideout: new (content: HTMLElement, settings?: { containerAttributes?: Record<string, string>; autoOpen?: boolean }) => CraftSlideout;
}

declare global {
    interface Window {
        Craft: CraftGlobal;
    }
}

/**
 * What the dialogs and the field panel need to know about a field.
 */
export interface FieldInfo {
    id: number;
    name: string;
    handle: string;
    typeClass: string;
    isMatrix: boolean;
    isNeo: boolean;
    missing: boolean;
    usedBy: number;
    tags: string[];
}

export type { CraftSlideout };

export const t = (message: string, params: Record<string, string | number> = {}): string => window.Craft?.t('field-manager', message, params) ?? message;

export function element<K extends keyof HTMLElementTagNameMap>(tag: K | string, attributes: Record<string, string> = {}, text?: string): HTMLElement {
    const node = document.createElement(tag);
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
    if (text !== undefined) node.textContent = text;
    return node;
}

export function errorMessage(error: unknown): string | undefined {
    return (error as { response?: { data?: { message?: string } } }).response?.data?.message;
}

// Posts to an action as a regular form, so a download can arrive as a file.
export function submitForm(action: string, params: Record<string, string | string[]>): void {
    const form = element('form', { method: 'post', action: window.Craft.getActionUrl(action), hidden: '' }) as HTMLFormElement;
    const add = (name: string, value: string) => form.append(Object.assign(element('input', { type: 'hidden', name }), { value }));
    add(window.Craft.csrfTokenName, window.Craft.csrfTokenValue);
    Object.entries(params).forEach(([name, value]) => (Array.isArray(value) ? value.forEach((item) => add(`${name}[]`, item)) : add(name, value)));
    document.body.append(form);
    form.submit();
    form.remove();
}

// How many elements hold a value for each field, shown before a change that could lose content.
export async function valueCounts(fieldIds: number[]): Promise<Record<string, number>> {
    try {
        const response = await window.Craft.sendActionRequest('POST', 'field-manager/base/field-impact', { data: { fieldIds } });
        return (response.data.counts ?? {}) as Record<string, number>;
    } catch {
        return {};
    }
}

// Every field, for choosing a replacement. Loaded once per page, since it covers the whole site.
let allFields: Promise<FieldInfo[]> | null = null;

export function loadAllFields(): Promise<FieldInfo[]> {
    allFields ??= window.Craft.sendActionRequest('GET', 'field-manager/base/fields-table-data')
        .then((response) => (Array.isArray(response.data.rows) ? response.data.rows : []).map((row: Record<string, unknown>) => fieldInfo(row)))
        .catch(() => {
            allFields = null;
            return [];
        });

    return allFields;
}

// Normalises field details from JSON or from a table row's data attributes.
export function fieldInfo(data: Record<string, unknown> | DOMStringMap): FieldInfo {
    const flag = (value: unknown) => value === true || value === '1';
    const tags = typeof data.tags === 'string' ? safeJson(data.tags) : data.tags;

    return {
        id: Number(data.id),
        name: String(data.name ?? ''),
        handle: String(data.handle ?? ''),
        typeClass: String(data.typeClass ?? ''),
        isMatrix: flag(data.isMatrix ?? data.matrix),
        isNeo: flag(data.isNeo ?? data.neo),
        missing: flag(data.missing),
        usedBy: Number(data.usedBy ?? data.used ?? 0),
        tags: Array.isArray(tags) ? tags.map(String) : [],
    };
}

export function safeJson(value: string): unknown {
    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
}

const refreshCallbacks: (() => void)[] = [];

/**
 * Runs a callback after `refreshPage()` swaps in fresh content, so a screen can bind to its new elements.
 */
export function onRefresh(callback: () => void): void {
    refreshCallbacks.push(callback);
}

/**
 * Reloads the page's content and sidebar in place after a change, so the success notice stays on screen.
 */
export async function refreshPage(): Promise<void> {
    try {
        const response = await fetch(window.location.href, { credentials: 'same-origin', headers: { Accept: 'text/html' } });
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');

        // The Fields page keeps its filters and bulk actions in the header toolbar.
        ['#content', '#sidebar', '#toolbar'].forEach((selector) => {
            const current = document.querySelector<HTMLElement>(selector);
            const next = page.querySelector<HTMLElement>(selector);

            if (current && next) {
                current.innerHTML = next.innerHTML;
                window.Craft.initUiElements(current);
            }
        });

        allFields = null;
        refreshCallbacks.forEach((callback) => callback());
    } catch {
        window.location.reload();
    }
}

/**
 * Opens a field in Craft's own field editor, in a slideout.
 */
export function editField(fieldId: number, onSaved: () => void): void {
    const slideout = new window.Craft.CpScreenSlideout('fields/edit-field', { params: { fieldId } });
    slideout.on('submit', onSaved);
}

/**
 * Opens a field screen in a slideout and passes the saved field's ID on: Craft's "Create a new field" screen, or
 * Field Manager's clone screen, which is Craft's field editor filled in from another field.
 */
export function openFieldEditor(action: string, params: Record<string, unknown>, onSaved: (fieldId: number) => void): void {
    const slideout = new window.Craft.CpScreenSlideout(action, { params });
    slideout.on('submit', (event) => onSaved(Number(event.data?.id ?? 0)));
}
