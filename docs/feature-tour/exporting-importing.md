# Exporting & Importing

Export fields to a JSON file, then import them into another Craft project. Import compares the file with the site first and shows you what will happen to each field before anything changes.

To keep the fields of one project in sync between its environments, use Craft's [project config](https://craftcms.com/docs/5.x/system/project-config.html). Field Manager's import is for bringing fields into a different project.

## Export

Select fields on the Fields page and choose **Export…**, or choose **Export…** from a field's menu. The dialog lists the fields in the export and previews the file, with a button to copy it. Choose **Download** for a `.json` file.

![The Export dialog for a Page Builder Matrix field, listing the fields its entry types use, ticked, with Copy JSON and Download buttons](../../screenshots/export.png)

A Matrix field's entry types and a Neo field's block types only refer to the fields in their layouts, so the other site needs those fields too. The dialog lists them under the field that uses them, ticked, and adds them to the export ahead of the fields that use them. Untick any that the other site already has.

Exports include each field's settings, and for Matrix fields, each entry type's name, handle, field layout and settings.

Settings that look like credentials, such as an API key, secret, password or token, are left out of exports, because export files are often shared. A setting that refers to an [environment variable](https://craftcms.com/docs/5.x/configure.html#control-panel-settings), such as `$MAPS_API_KEY`, is kept, since it carries no secret. The import lists the settings that were left out, so you can set them on the other site. Updating a field keeps the values that site already has, except for ones inside a list of items, which you'll need to set again.

## Import

On the Import page, choose an export file or paste its JSON, then choose **Review import**. Field Manager groups the fields by how they compare with this site, with the ones that need a decision first:

![The import review, with fields grouped as handle in use, different here, new and same as here, and the choices for each](../../screenshots/import-plan.png)


| Status | Meaning | What you can do |
| --- | --- | --- |
| New | No field like it is on this site. | Create it, or don’t import it. |
| Same as here | The same field, from this site or a copy of it, with the same settings. | Keep the existing field. |
| Different here | The same field, but some settings differ. Expand the field to compare each setting's value here and in the file. | Keep the existing field, or update it with the file's settings. |
| Handle in use | A different field already uses this handle. | Create it with another handle, keep or update the field using that handle if it’s the same type, or don’t import it. |
| Can't import | The field's type isn't installed, or the file is too old to import. | Nothing. The reason is shown. |

![A field that's different here expanded in the import review, comparing each changed setting's value on this site and in the file](../../screenshots/import-diff.png)

Updating a field replaces its settings on this site and keeps its content. A Matrix field keeps using this site's entry types where their handles match, and entry types it doesn't have are created. An entry type's own fields and settings aren't changed by an update, because other fields can use it, so the review tells you when they differ. A Neo field also keeps any block types that aren't in the file, because deleting one deletes its blocks. Keeping a field imports nothing for it, but other fields in the file that use it, such as a Matrix field whose entry types contain it, point at the existing field.

A CKEditor field's entry types, an Entries field's sections and an Assets field's volumes aren't part of the export. Neither are the groups that Categories, Tags and Users fields use, or the sections, volumes and category groups a Link field is limited to. If the file uses any that this site doesn't have, the review says so. An update then keeps the ones the field uses here, and adds any others from the file that this site has. For a new field, or a link type that the update adds to a Link field, choose them in its settings after importing.

A Hyper field that uses one of Hyper's shared sets of link types works in the same way, except that a new field gets this site's default set. A Hyper field with its own link types brings them with it, but not the custom fields in their layouts, unless this site already has them.

Each Matrix and Neo field also lists the fields in its entry types or block types. A field that's neither on this site nor in the file is marked, because Craft leaves it out of the imported layout. If you create or update a field whose layouts use another field from the file that you're not importing, and this site doesn't have it, Field Manager warns you before you import. It also tells you which layouts were affected when the import finishes.

The two sites don't have to be on the same Craft 5 release. If the file is from a later one, Field Manager leaves out settings this site's version doesn't have, and the review names any that were changed from their default.

Some settings run as code on the site they're imported into: a CKEditor field's config JavaScript, CSS and config files, Twig in an entry type's title or label format or an Assets field's upload path, and Template elements in a layout. Field Manager shows that code under each field that has it. Read it, and only import code from a site or person you trust. Fields with code are only created or updated once you tick **I’ve checked the code in this import and trust where it came from**.

Choose **Import** to apply your choices. Fields are imported in an order that puts the fields used by entry types and block types ahead of the Matrix and Neo fields that need them. If a field fails, the others are still imported, and the results page lists each field with what happened to it. If another admin changes the fields involved after you reviewed the import, Field Manager asks you to review it again rather than applying an out-of-date plan.

Field Manager can't import fields exported from Craft 2, or Matrix and Super Table fields exported from Craft 4 or earlier, when these fields used block types.

You can also import from the command line. See [Console Commands](../developers/console-commands.md).
