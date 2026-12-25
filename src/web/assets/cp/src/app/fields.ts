// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// The Fields page, on Plugin Kit's data table. The table searches, sorts and selects; this narrows its rows by
// the sidebar source and the type filter, and handles row actions and bulk actions. A layout as the source lists
// that layout's fields in layout order. A field's name opens it in Craft's field editor.
import type { DataTableAction, DataTableColumn, DataTableKey, DataTableQuery, DataTableRow, DataTableView } from '@verbb/plugin-kit-web/components/data-table.js';
import { editField, fieldInfo, refreshPage, safeJson, t, type FieldInfo } from './craft';
import { bulkEditFields, cloneField, deleteFields, exportFields, newTag, replaceField, tagFields } from './dialogs';

interface FieldRow extends DataTableRow {
    key: DataTableKey;
    id: number;
    name: string;
    handle: string;
    type: string;
    typeClass: string;
    usedBy: number;
    owners: string[];
    tags: string[];
    fill: number | null;
    flagged: boolean;
    findings: string[];
    isMatrix: boolean;
    isNeo: boolean;
    missing: boolean;
    editUrl: string;
}

// A field as one layout places it.
interface LayoutItem {
    key: string;
    position: number;
    fieldId: number;
    label: string;
    handle: string;
    tab: string;
    required: boolean;
    fill: number | null;
}

interface LayoutSource {
    id: number;
    label: string;
    fields: LayoutItem[];
}

type LayoutRow = FieldRow & { label: string; position: number; tab: string };

type DataTableElement = HTMLElement & {
    rows: DataTableRow[];
    columns: DataTableColumn[];
    rowKey: string;
    query: DataTableQuery;
    view: DataTableView;
    selectedKeys: DataTableKey[];
    defaultSort: { id: string; direction: 'asc' | 'desc' }[];
    rowLabel: string;
    rowActions?: (row: DataTableRow) => DataTableAction[];
    labels: Record<string, string>;
    setQuery(patch: Partial<DataTableQuery>): void;
};

// Collapsed layout groups in the sidebar, remembered in this browser.
const COLLAPSED_KEY = 'field-manager:collapsed-layout-groups';

const state = {
    source: new URLSearchParams(window.location.search).get('source') ?? 'all',
    type: '',
    search: '',
    // All fields and a single layout sort separately, since a layout opens in its own order.
    sort: null as DataTableQuery['sort'] | null,
    layoutSort: null as DataTableQuery['sort'] | null,
    // Which columns show and their order, also kept separately.
    view: null as DataTableView | null,
    layoutView: null as DataTableView | null,
    selected: [] as DataTableKey[],
};

/**
 * Adds a new field from Craft's field editor. On the Fields page, a field created while a tag is the source gets
 * that tag, so it shows in the list you were looking at.
 */
export async function createdField(fieldId: number): Promise<void> {
    const root = document.querySelector<HTMLElement>('[data-field-manager-fields]');

    // The first-run page has no table to refresh into, so it reloads as the Fields page.
    if (!root) {
        window.location.reload();
        return;
    }

    if (fieldId && state.source.startsWith('tag:')) {
        try {
            await window.Craft.sendActionRequest('POST', 'field-manager/base/save-tags', {
                data: { fieldIds: [fieldId], add: [state.source.slice(4)] },
            });
        } catch {
            // The field is saved either way; it just isn't tagged.
        }
    }

    await refreshPage();
}

export function mountFields(root: HTMLElement): void {
    const table = root.querySelector<DataTableElement>('pk-data-table');
    if (!table) return;

    const canMakeChanges = root.dataset.canMakeChanges === '1';
    const allTags = (safeJson(root.dataset.tags ?? '[]') as string[] | null) ?? [];
    const rows = ((safeJson(root.dataset.rows ?? '[]') as FieldRow[] | null) ?? []);
    const layouts = ((safeJson(root.dataset.layouts ?? '[]') as LayoutSource[] | null) ?? []);
    const byId = new Map(rows.map((row) => [row.id, row]));
    const layoutsById = new Map(layouts.map((layout) => [String(layout.id), layout]));
    const info = (row: FieldRow): FieldInfo => fieldInfo(row);

    const typeFilter = document.querySelector<HTMLElement & { value: string }>('[data-type-filter]');
    const sources = [...document.querySelectorAll<HTMLAnchorElement>('#sidebar [data-source]')];
    const refresh = () => void refreshPage();

    // A source that's gone, such as a layout or tag deleted since the link was made, falls back to every field.
    const currentLayout = (): LayoutSource | null => (state.source.startsWith('layout:') ? layoutsById.get(state.source.slice(7)) ?? null : null);
    if (state.source.startsWith('layout:') && !currentLayout()) state.source = 'all';
    if (state.source.startsWith('tag:') && !allTags.includes(state.source.slice(4))) state.source = 'all';

    // A layout's rows are its fields in layout order, under the label and handle the layout gives them.
    const layoutRows = (layout: LayoutSource): LayoutRow[] => layout.fields.flatMap((item) => {
        const field = byId.get(item.fieldId);
        return field ? [{ ...field, key: item.key, label: item.label, handle: item.handle, fill: item.fill, position: item.position, tab: item.tab }] : [];
    });

    // The table searches and sorts by a column's value. A tab sorts before anything else in a name, so the tags
    // after it are found by a search without changing the order.
    const withTags = (name: string, row: DataTableRow) => `${name}\t${(row.tags as string[]).join(' ')}`;

    // The cells with the plugin's own styles are slotted in from the template.
    const fieldColumns: DataTableColumn[] = [
        { id: 'name', label: t('Name'), type: 'custom', sortable: true, hideable: false, value: (row) => withTags(String(row.name), row) },
        { id: 'handle', label: t('Handle'), type: 'handle', sortable: true },
        { id: 'type', label: t('Type'), type: 'custom', sortable: true, value: (row) => row.type },
        { id: 'used', label: t('Used In'), type: 'custom', sortable: true, value: (row) => (row.owners as string[]).join(', ') },
        { id: 'fill', label: t('Filled In'), type: 'custom', sortable: true, searchable: false, value: (row) => row.fill ?? -1 },
        { id: 'health', label: t('Health'), type: 'custom', sortable: true, value: (row) => (row.findings as string[]).join(' ') },
    ];

    // Sorting by tab puts the rows back in layout order.
    const layoutColumns: DataTableColumn[] = [
        { id: 'name', label: t('Name'), type: 'custom', sortable: true, hideable: false, value: (row) => withTags(`${row.label}\t${row.name}`, row) },
        { id: 'handle', label: t('Handle'), type: 'handle', sortable: true },
        { id: 'type', label: t('Type'), type: 'custom', sortable: true, value: (row) => row.type },
        { id: 'tab', label: t('Tab'), type: 'custom', sortable: true, searchable: false, value: (row) => row.position, renderCell: ({ row }) => String(row.tab) },
        { id: 'fill', label: t('Filled In'), type: 'custom', sortable: true, searchable: false, value: (row) => row.fill ?? -1 },
        { id: 'health', label: t('Health'), type: 'custom', sortable: true, value: (row) => (row.findings as string[]).join(' ') },
    ];

    table.rowKey = 'key';
    // The table shows every field on one page, so its footer counts them instead of paging. Plugin Kit fills in `{total}`.
    table.labels = {
        ...table.labels,
        search: t('Search fields, handles and layouts'),
        empty: t('No fields match.'),
        noResults: t('No fields match.'),
        total: t('{total} fields'),
        totalOne: t('{total} field'),
    };
    table.rowActions = (row) => rowActions(row as FieldRow, canMakeChanges, root.dataset.canOpenFields === '1');

    // Selected keys are field IDs, or a layout's row keys when a layout is the source.
    const fieldsFor = (keys: DataTableKey[]): FieldRow[] => {
        const layout = currentLayout();
        const ids = keys.map((key) => (layout ? layout.fields.find((item) => item.key === key)?.fieldId : Number(key)));

        return [...new Set(ids)].map((id) => (id ? byId.get(id) : undefined)).filter((row): row is FieldRow => !!row);
    };

    const matches = (row: FieldRow): boolean => {
        if (state.source === 'unused' && row.usedBy > 0) return false;
        if (state.source === 'flagged' && !row.flagged) return false;
        if (state.source.startsWith('tag:') && !row.tags.includes(state.source.slice(4))) return false;

        return !state.type || row.type === state.type;
    };

    let mode: 'fields' | 'layout' | null = null;

    const render = () => {
        const layout = currentLayout();
        const nextMode = layout ? 'layout' : 'fields';

        // Switching between every field and one layout swaps the columns, and each keeps its own sort.
        if (nextMode !== mode) {
            if (mode) {
                if (mode === 'layout') state.layoutSort = table.query.sort; else state.sort = table.query.sort;
            }

            mode = nextMode;
            table.columns = layout ? layoutColumns : fieldColumns;
            table.rowLabel = layout ? 'label' : 'name';
            table.defaultSort = layout ? [{ id: 'tab', direction: 'asc' }] : [{ id: 'name', direction: 'asc' }];
            table.setQuery({ sort: (layout ? state.layoutSort : state.sort) ?? [] });
            table.view = (layout ? state.layoutView : state.view) ?? { hiddenColumns: [], columnOrder: [] };
        }

        table.rows = layout ? layoutRows(layout).filter(matches) : rows.filter(matches);
        sources.forEach((link) => link.classList.toggle('sel', link.dataset.source === state.source));

        // The group holding the selected layout stays open.
        document.querySelector<HTMLAnchorElement>('#sidebar [data-source].sel')?.closest<HTMLElement>('[data-source-group]')?.classList.remove('field-manager-source-group-collapsed');
    };

    const setSource = (source: string) => {
        state.source = source;
        state.selected = [];
        table.selectedKeys = [];

        const url = new URL(window.location.href);
        if (state.source === 'all') url.searchParams.delete('source'); else url.searchParams.set('source', state.source);
        window.history.replaceState(null, '', url);

        render();
    };

    // Search, sort and selection survive a refresh, but not fields that have gone.
    const validKeys = new Set([...rows.map((row) => String(row.key)), ...layouts.flatMap((layout) => layout.fields.map((item) => item.key))]);
    state.selected = state.selected.filter((key) => validKeys.has(String(key)));
    table.selectedKeys = state.selected;
    table.setQuery({ search: state.search });

    if (typeFilter) {
        // The last field of the chosen type may have gone, and its option with it.
        if (!typeFilter.querySelector(`pk-option[value="${CSS.escape(state.type)}"]`)) state.type = '';
        typeFilter.value = state.type;
        typeFilter.addEventListener('change', () => {
            state.type = typeFilter.value;
            render();
        });
    }

    table.addEventListener('pk-query-change', (event) => {
        const query = (event as CustomEvent<{ query?: DataTableQuery }>).detail?.query ?? table.query;
        state.search = query.search;
        if (mode === 'layout') state.layoutSort = query.sort; else state.sort = query.sort;
    });

    table.addEventListener('pk-view-change', (event) => {
        const { view } = (event as CustomEvent<{ view: DataTableView }>).detail;
        if (mode === 'layout') state.layoutView = view; else state.view = view;
    });

    table.addEventListener('pk-selection-change', (event) => {
        state.selected = [...((event as CustomEvent<{ selectedKeys: DataTableKey[] }>).detail.selectedKeys ?? [])];
    });

    sources.forEach((link) => link.addEventListener('click', (event) => {
        event.preventDefault();
        setSource(link.dataset.source ?? 'all');
    }));

    mountSourceGroups();

    // Craft's "New tag" link sits in the sidebar with the sources.
    document.querySelector<HTMLElement>('#sidebar [data-new-tag]')?.addEventListener('click', (event) => {
        event.preventDefault();
        newTag(refresh);
    });

    root.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        const mouse = event as MouseEvent;
        const plainClick = !(mouse.metaKey || mouse.ctrlKey || mouse.shiftKey || mouse.button !== 0);

        // A field's name opens Craft's field editor in a slideout. It's also a link to Craft's field screen, for
        // opening in a new tab. Where admin changes are off, the link goes to Craft's read-only field screen, since
        // Craft's slideout would still offer Save.
        const name = target.closest<HTMLAnchorElement>('[data-open-field]');
        if (name && plainClick && canMakeChanges) {
            event.preventDefault();
            editField(Number(name.dataset.openField), refresh);
            return;
        }

        // A layout in a Used In popover shows that layout's fields.
        const layoutLink = target.closest<HTMLAnchorElement>('[data-source-link]');
        if (layoutLink && plainClick) {
            event.preventDefault();
            closePopover(layoutLink);
            setSource(layoutLink.dataset.sourceLink ?? 'all');
            return;
        }

        const replace = target.closest<HTMLElement>('[data-usage-replace]');
        const replaceRow = replace ? byId.get(Number(replace.dataset.usageReplace)) : undefined;
        if (replace && replaceRow) {
            closePopover(replace);
            void replaceField(info(replaceRow), refresh);
        }
    });

    table.addEventListener('pk-row-action', (event) => {
        const { action, row } = (event as CustomEvent<{ action: string; row: FieldRow }>).detail;
        const field = info(row);

        ({
            edit: () => (canMakeChanges ? editField(field.id, refresh) : window.location.assign(row.editUrl)),
            clone: () => cloneField(field, (fieldId) => void createdField(fieldId)),
            export: () => exportFields([field]),
            tags: () => tagFields([field], allTags, refresh),
            replace: () => void replaceField(field, refresh),
            delete: () => void deleteFields([field], refresh),
        } as Record<string, () => void>)[action]?.();
    });

    root.querySelector('[data-bulk-menu]')?.addEventListener('pk-select', (event) => {
        const fields = fieldsFor(table.selectedKeys).map(info);
        const clearAndRefresh = () => {
            state.selected = [];
            refresh();
        };

        ({
            export: () => exportFields(fields.filter((field) => !field.missing)),
            settings: () => bulkEditFields(fields.map((field) => field.id), refresh),
            tags: () => tagFields(fields, allTags, refresh),
            delete: () => void deleteFields(fields, clearAndRefresh),
        } as Record<string, () => void>)[(event as CustomEvent<{ value: string }>).detail.value]?.();
    });

    render();
}

function closePopover(inside: HTMLElement): void {
    const popover = inside.closest<HTMLElement & { open: boolean }>('pk-popover');
    if (popover) popover.open = false;
}

/**
 * Layout groups in the sidebar open and close from their heading, and stay that way in this browser.
 */
function mountSourceGroups(): void {
    let collapsed: string[] = [];

    try {
        collapsed = (safeJson(window.localStorage.getItem(COLLAPSED_KEY) ?? '[]') as string[] | null) ?? [];
    } catch {
        // Storage can be unavailable; every group starts open.
    }

    document.querySelectorAll<HTMLElement>('#sidebar [data-source-group]').forEach((group) => {
        const name = group.dataset.sourceGroup ?? '';
        const toggle = group.querySelector<HTMLButtonElement>('[data-source-group-toggle]');
        const hasSelected = !!group.querySelector('[data-source].sel');

        const set = (open: boolean) => {
            group.classList.toggle('field-manager-source-group-collapsed', !open);
            toggle?.setAttribute('aria-expanded', String(open));
        };

        set(hasSelected || !collapsed.includes(name));

        toggle?.addEventListener('click', () => {
            const open = toggle.getAttribute('aria-expanded') !== 'true';
            set(open);
            collapsed = open ? collapsed.filter((item) => item !== name) : [...new Set([...collapsed, name])];

            try {
                window.localStorage.setItem(COLLAPSED_KEY, JSON.stringify(collapsed));
            } catch {
                // Not remembered, but the group still opens and closes.
            }
        });
    });
}

function rowActions(row: FieldRow, canMakeChanges: boolean, canOpenFields: boolean): DataTableAction[] {
    const actions: DataTableAction[] = [];

    if (canOpenFields && !row.missing) {
        actions.push({ id: 'edit', label: canMakeChanges ? t('Edit field') : t('View field') });
    }

    if (canMakeChanges && !row.missing) {
        actions.push({ id: 'clone', label: t('Clone…') });
    }

    if (!row.missing) {
        actions.push({ id: 'export', label: t('Export…') });
    }

    if (canMakeChanges) {
        actions.push({ id: 'tags', label: t('Edit tags…') });
    }

    if (canMakeChanges && row.usedBy && !row.missing) {
        actions.push({ id: 'replace', label: t('Replace in layouts…') });
    }

    if (canMakeChanges) {
        actions.push({ id: 'delete', preset: 'delete', label: t('Delete…'), display: 'menu' });
    }

    return actions;
}
