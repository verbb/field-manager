# Fields

Field Manager lists every field on your site in one table, so you can find, clone, export and tidy up fields without opening each one. Only admins can use it. Where [admin changes](https://craftcms.com/docs/5.x/reference/config/general.html#allowadminchanges) are turned off, such as on a production site, Field Manager is read-only and opens on the [Health page](health.md), since fill rates there count the site's live content. You can still browse and export fields, but not change them.

![The Fields page listing every field with its handle, type, the layouts it's used in, its fill rate and Health findings, with sources for tags and field layouts in the sidebar](../../screenshots/fields.png)

## The Fields Page

Each row shows a field's name, handle and type, along with:

- **Used In**: the first field layout the field is placed in, such as an entry type, a volume or a global set, and how many more there are. Click it to see them all (see [Where a Field Is Used](#where-a-field-is-used)). A field that isn't in any layout says **Not in any layout**.
- **Filled In**: the share of elements with a value for the field, once fill rates have been calculated on the [Health page](health.md).

- **Health**: what the [Health checks](health.md) found about the field, such as **No instructions** or **Might duplicate Summary 2**. When there's more than one finding, hover over it to see them all. Click it to open the Health page.

Coloured dots after a field's name are its tags.

Click a field's name to open it in Craft's own field editor, in a slideout, so you stay on the Fields page. The name also links to Craft's field screen, for opening it in a new tab. Where admin changes are off, the name opens Craft's read-only field screen instead, on Craft 5.6 and later.

The sidebar narrows the list:

- **All fields**.
- **Not in any layout**, for fields no edit screen uses.
- **Flagged by Health**, for fields that one of the [Health checks](health.md) has found something about.
- One source for each tag.
- One source for each field layout, grouped as Craft groups them (see [A Layout's Fields](#a-layouts-fields)). Click a group's name to collapse it.

The type filter, search box and **View** menu sit at the top of the page, beside **New field**. Search by name, handle, type, tag or the layouts a field is used in. To see only fields of one type, choose it from the type filter, which you can type into to find a type quickly. Click a column heading to sort by it, and use **View** to choose and reorder the columns. Every field is listed on one page.

## Where a Field Is Used

Click a field's **Used In** to list every layout it's in. Each shows:

- What the layout belongs to, such as a section or a Matrix field.
- The tab the field is on, any label or handle it has there, and whether it's required there.
- How many of the layout's elements have a value for it, once fill rates have been calculated, or **Never filled** when none do.

Click a layout's name to see its fields, or the arrow beside it to edit the layout in Craft. A Matrix or Neo field also lists its entry types or block types. **Replace in layouts…** puts another field in its place (see below).

Every kind of field layout counts: entry types, volumes, global sets, category and tag groups, users, and layouts that belong to plugins such as Neo, Vizy and Hyper. A field placed only in a Matrix field's entry types counts as used, and layouts that have been deleted don't count. Craft's own **Settings → Fields** page also shows how many layouts use each field.

A field that says **Not in any layout** isn't on any edit screen, but your templates might still refer to it, so search them for its handle before you delete it. For the same report in a build or CI pipeline, see the `field-manager/audit` command in [Console Commands](../developers/console-commands.md).

![The Used In list for a Hero Image field, showing each layout with its tab, label override and fill rate](../../screenshots/used-in.png)

## A Layout's Fields

Choose a layout in the sidebar to list its fields in the order they appear on its edit screen, under the label each has there. A field whose label differs from its own name shows its name after the label, and required fields are starred. The **Tab** column says which tab each field is on; sort by it to put the fields back in layout order. **Filled In** shows how many of that layout's elements have a value for each field.

The arrow beside the selected layout in the sidebar opens its settings in Craft. Hover over a layout to see what uses it, and layouts whose owner no longer exists are dimmed. Native fields such as Title aren't listed. Select all the fields and choose **Export…** to copy a layout's fields to another site.

![An Article entry type selected as a source, listing its fields in layout order with each field's tab and fill rate](../../screenshots/layout-source.png)

Layout sources replaced the Audit page in Field Manager 4.2, and the Audit page's old address opens the Fields page.

## Acting on Fields

Select fields with their checkboxes, or by clicking their rows, then choose an action at the bottom of the table:

- **Export…** to [export them](exporting-importing.md).
- **Edit settings…** to change their translation method, whether they're searchable, or their instructions, all at once. Only the settings you change are updated. Fields that don't support the chosen translation method keep their own, and Field Manager says how many elements have values before you change how they're translated.
- **Tag…** to add or remove tags.
- **Delete…** to delete them. Field Manager says how many elements have a value for them first, because their content is deleted too.

![The Edit settings dialog for two selected fields, with Translation Method, Searchable and Instructions](../../screenshots/bulk-edit.png)

Each row's menu has:

- **Edit field**, which opens Craft's field editor, like clicking its name.
- **Clone…**, to [start a new field from it](cloning.md).
- **Edit tags…**.
- **Export…**.
- **Replace in layouts…**, to put another field of the same type in its place in every entry type that uses it. The entry types keep showing the original label and handle, so authors and templates see no change. Values entries already have show in the new field, but fields that hold their own entries or blocks, such as Matrix, start empty. To keep those, merge the fields instead (see [Health](health.md)). Layouts that don't belong to an entry type are listed for you to change by hand.
- **Delete…**.

**New field** opens Craft's field editor in a slideout, so you stay on the Fields page. If a tag is the selected source, the new field gets that tag, so it shows in the list you were looking at. Craft's own **Settings → Fields** page lists the same fields, if you prefer it.

## Tags

Tags organise fields on this page the way field groups did before Craft 5. Add them to fields with **Tag…** or a field's **Edit tags…**, or choose **New tag** in the sidebar to add one before any field has it.

Rename, recolour, reorder or delete tags under **Settings → Tags**. Renaming a tag renames it on every field that has it, and deleting a tag removes it from them. Tags are saved in project config, so they deploy with the rest of your fields.

![The Tags settings page listing tags with their colours, in order](../../screenshots/tags-settings.png)
