# Field Manager

Field Manager lists every field on your site in one place, so you can clone, export and import fields, and see which ones aren't placed in any field layout. Only admins can use it, and only where [admin changes](https://craftcms.com/docs/5.x/reference/config/general.html#allowadminchanges) are allowed.

![Field Manager's field overview and actions](../../screenshots/main.png)

## Fields
The Fields page lists each field with its handle and type. Click a field's name to edit it, or use **Clone** to start a new field from it.

A field labelled **Not in any layout** isn't placed in any entry type, volume, global set or other field layout, including layouts that belong to plugins such as Neo or Vizy. Craft's own **Settings → Fields** page also shows how many layouts use each field.

## Cloning
Cloning copies a field's configuration so you can reuse a setup without entering every option again. Give the clone a new name and handle, review its settings, then save it. Its translation method starts the same as the original's.

When you clone a Matrix field, Field Manager creates a copy of each of its entry types, named like “Text Block Copy”, with the same field layout and settings. The copies are separate entry types, so changing one doesn't change the original. Neo fields are cloned with copies of their block types and layouts.

The copied field is a separate configuration. Cloning doesn't copy any content into it, or add it to the layouts that use the original. Add it to the layouts where you need it.

## Export
Select fields on the Fields page and choose **Export selected**. Field Manager combines them into a JSON file you can download, or copy from the screen. Keep it for later, or use it to import the fields into another project.

Matrix exports include each entry type's name, handle and field layout. The fields inside those layouts are referenced, not included, so select them in the export too.

## Import
On the Import tab, paste the JSON from an export. Field Manager then lists each field, so you can choose which ones to include and change their names and handles. For Matrix and Neo fields, you can also leave out or rename individual entry types and block types.

![Importing fields with Field Manager](../../screenshots/import.png)

Import always creates new fields; it never changes existing ones. If a handle is already in use, the import reports it and you can choose a different handle.

Before anything is imported, the list marks fields that can't be imported, and says why:

- the field's type isn't installed on this site
- the field was exported from Craft 2
- a Matrix or Super Table field was exported from Craft 4 or earlier, when these fields used block types

Fields inside Matrix entry types and Neo block types need to exist on the site already. Fields that don't are marked **Import this field first**. Import them first, then import the Matrix or Neo field. If you import it anyway, Field Manager leaves those fields out of its layouts and tells you which entry types or block types are affected.

When some fields fail to import, the others are still imported, and Field Manager shows only the failed ones with their errors, so you can fix them and import them again.

## Craft Features That Overlap
Craft 5 has its own tools for some of these jobs:

- **Settings → Fields** lets you search fields and shows how many field layouts use each one.
- The `php craft fields/merge` and `php craft fields/auto-merge` commands merge fields that have identical settings, such as duplicates left by a Craft 4 upgrade.
- Project config keeps fields in sync between environments of the same project. Field Manager's import is for bringing fields into a different project.
