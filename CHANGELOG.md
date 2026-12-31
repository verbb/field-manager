# Changelog

## Unreleased

### Fixed
- Fixed a waiting “Calculating field fill rates” job stopping the rest of Craft’s queue while Field Manager is disabled. The job now fails instead, and can be retried from the queue manager once Field Manager is enabled again.
- Fixed a deprecation warning when viewing the Tags settings page.

## 4.3.0 - 2026-12-28

### Changed
- Improved the Fields page’s loading time on sites with a lot of content.
- Updated Plugin Kit to 2.6.2 and the frontend build toolchain to Vite 8.4.6.

### Fixed
- Fixed adding a tag, or turning a health check on or off, resetting the plugin’s other settings.
- Fixed Content Block fields being imported without their sub-fields, and updates emptying them.
- Fixed cloned Content Block fields sharing their layout with the original.
- Fixed updating Matrix fields from another project’s export replacing their entry types.
- Fixed updating CKEditor, Entries, Assets, Categories, Tags, Users and Link fields from another project’s export removing the entry types, sections, volumes and groups they use.
- Fixed the import not saying when a CKEditor, Entries, Assets, Categories, Tags, Users or Link field uses entry types, sections, volumes or groups that aren’t on the site.
- Fixed the import review not showing when a CKEditor field’s entry types differ.
- Fixed Hyper fields from another project’s export being imported or updated without any link types.
- Fixed the import not saying when fields in a Hyper field’s link types are left out.
- Fixed importing a Neo field with block type groups changing the groups of another Neo field.
- Fixed updating Neo fields from an import file.
- Fixed an error on the Fields, Health and Import pages on Craft 5.5 and earlier.
- Fixed an error when cloning or importing Matrix fields on Craft 5.5 and earlier.
- Fixed Matrix fields not exporting or cloning on Craft 5.6.0 to 5.6.6.
- Fixed an error when importing a Neo field with the `field-manager/import` command, when one of its block types has no fields.
- Fixed cloned, imported and updated Matrix fields losing the names, handles and descriptions they give their entry types.
- Fixed cloned entry types losing their card fields, thumbnail and generated fields.
- Fixed field conditions not working in imported Matrix and Neo fields.
- Fixed imported Matrix fields losing their card fields, thumbnails and default index columns.
- Fixed changes to entry types and block types being ignored when cloning a field.
- Fixed imports and clones losing a field’s tip and warning.
- Fixed entry types shared by several Matrix fields being imported more than once.
- Fixed fields exported from a later Craft 5 release not importing on an earlier one.
- Fixed updating a field clearing credentials that were left out of the export.
- Fixed Color, Entries, Icon and Link fields exported from older Craft 5 releases importing with the wrong settings.
- Fixed imported Hyper fields sharing their link type layouts with the original.
- Fixed an error when importing a file that lists a Matrix or Neo field before the fields it uses.
- Fixed retrying a partly failed import creating the successful fields again.
- Fixed an error when importing hundreds of fields at once from the Import page.
- Fixed the import review not showing when a field’s entry types or block types differ.
- Fixed the import review not warning about nested fields that can’t be imported.
- Fixed the import review suggesting choices it doesn’t offer when a handle belongs to another type of field.
- Fixed the import review suggesting a handle that another field in the file uses.
- Fixed the alert for fields that couldn’t be imported not showing as an error.
- Fixed the `field-manager/export` command’s `--all` option.
- Fixed deleting several fields being slow, and carrying on after Cancel was chosen.
- Fixed an error on the Fields page when a `defineFieldUsages` event adds a usage without a layout.
- Fixed the Fields page showing no fields after deleting the last field of the type it was filtered by.
- Fixed layouts not showing in the Fields page’s sidebar on Craft 5.8.0 and earlier.
- Fixed column choices on the Fields page resetting after a change.
- Fixed tagged fields sorting in the wrong place by name.
- Fixed links to a deleted or renamed tag opening an empty Fields page.
- Fixed fields with a hidden label being listed as “__blank__”.
- Fixed fields used more than once in a layout being counted as in several layouts.
- Fixed “Save as a new field” adding “Copy” to a name that was changed.
- Fixed “Replace in layouts” breaking conditions that check the replaced field.
- Fixed “Replace in layouts” saying that content stays with the replaced field.
- Fixed a blank navigation item when the Plugin Name setting is empty.
- Fixed fields losing a tag when another tag was renamed to match it.
- Fixed tags moving to other fields when the tags changed while the Tags settings page was open.
- Fixed tags with a numeric name losing their colour on the Fields page.
- Fixed fill rates and delete warnings leaving out fields in Content Blocks.
- Fixed fill rates and delete warnings for fields used more than once in a layout.
- Fixed fill rates counting relations and Matrix entries on elements that no longer have the field.
- Fixed Matrix fields counting as filled after their entries are deleted.
- Fixed fill rates counting blocks in drafts and revisions.
- Fixed entry types used by CKEditor fields being listed as unused.
- Fixed the user and address field layouts being shown as unused or without a name.
- Fixed Health saying Craft can’t merge some Matrix fields that it can.
- Fixed Health offering to merge fields that Craft can’t merge because they’re in the same layout.
- Fixed Health treating Neo fields with different block types as identical.
- Fixed Health offering to turn checks on and off when a config file sets them.

## 4.2.0 - 2026-12-24

### Added
- Added a new Fields page, with every field on one page, search, a type filter, sorting and a choice of columns. Sources list fields not in any layout, fields Health has flagged, each tag and each field layout. Columns show the layouts each field is used in, how many elements have a value for it and what Health found about it. ([#58](https://github.com/verbb/field-manager/issues/58), [#62](https://github.com/verbb/field-manager/issues/62), [#105](https://github.com/verbb/field-manager/issues/105))
- Added a Health page that finds duplicate fields, fields not in any layout, fields never filled in, missing field types, relation fields without a limit, unused entry types, fields without instructions and handles that break the site’s naming. Each finding has a button for its fix, and each check can be turned off from its menu. ([#63](https://github.com/verbb/field-manager/issues/63))
- Added duplicate field detection, showing whether Craft can merge each group and the `fields/merge` command to run. Fields with identical settings only count as duplicates when they also share a name, handle or instructions. ([#101](https://github.com/verbb/field-manager/issues/101))
- Added fill rates, calculated in a queue job, showing how many elements have a value for each field and the most items any element relates to.
- Added a new import that compares an export with the site before anything changes. Each field shows whether it’s new, the same as here, different here or has a handle in use, with each changed setting’s value here and in the file, and you choose to create it, keep the existing field, update it, create a copy beside it under a new name and handle, or leave it out. ([#14](https://github.com/verbb/field-manager/issues/14))
- Added choosing or dropping an export file on the Import page, alongside pasting its JSON. The page says how many fields the file holds, or why it can’t be imported, before you review it.
- Added a URL for the import’s Review step, so refreshing it keeps the file and the choices made on it for a day.
- Added the option to export the fields that Matrix entry types and Neo block types use, so importing into another site keeps their entry type and block type layouts. ([#89](https://github.com/verbb/field-manager/issues/89), [#56](https://github.com/verbb/field-manager/issues/56))
- Added an export preview, listing the fields in an export, including the fields Matrix entry types and Neo block types use, with a button to copy the file’s JSON.
- Added each field layout as a source on the Fields page, grouped by what owns it, listing its fields in layout order with the label each has there and its fill rate in that layout. ([#22](https://github.com/verbb/field-manager/issues/22))
- Added a list of every layout a field is used in, opened from its Used In column, with the tab it’s on, any label or handle it has there, whether it’s required and how many of that layout’s elements have a value for it, plus a Matrix or Neo field’s entry types or block types.
- Added tags for organising fields, each a source on the Fields page, with colours and a Tags settings page for renaming, reordering and deleting them. Tags are saved in project config. ([#81](https://github.com/verbb/field-manager/issues/81))
- Added editing the translation method, searchable setting and instructions of several fields at once.
- Added “Replace in layouts” to put another field in a field’s place in every entry type that uses it.
- Added a count of the elements holding a value before deleting a field or changing how fields are translated.
- Added the choice, when cloning a Matrix field, to share its entry types with the original instead of copying them. ([#106](https://github.com/verbb/field-manager/issues/106))
- Added “Save as a new field” to Craft’s field edit screen.
- Added an “Open Field Manager” button to Craft’s Fields page, for admins.
- Added the `field-manager/export`, `field-manager/import` and `field-manager/audit` console commands.
- Added the `registerFieldHandlers` event, for plugins to teach Field Manager how to export, import and clone their field types.
- Added the `defineFieldUsages` event, for plugins that store field layouts outside Craft to report where fields are used.
- Added the `pluginName`, `disabledHealthChecks`, `fieldTags` and `tags` settings.

### Changed
- Field Manager is now available read-only where admin changes are turned off, opening on the Health page, so fill rates and the checks that use them count a production site’s live content. Fields can still be viewed and exported there.
- Clicking a field’s name now opens Craft’s field editor in a slideout, in place of Field Manager’s own edit modal. Where admin changes are off, it opens Craft’s read-only field screen, on Craft 5.6 and later.
- Cloning a field now opens Craft’s field editor, filled in from the original, so any setting can change before the copy is saved.
- New field now opens Craft’s field editor in a slideout on the Fields page, rather than leaving Field Manager.
- Field usage now finds the owner of every field layout through Craft, including plugin layouts such as Neo and Vizy, and loads in a fixed number of queries rather than one per layout. ([#104](https://github.com/verbb/field-manager/issues/104))
- Imports now show any JavaScript, CSS, Twig or templates a field would add to the site, such as a CKEditor field’s config JavaScript or an entry type’s title format, and only create or update those fields once you confirm you trust the code. The `field-manager/import` command skips them unless you pass `--allow-code`.
- Exports now leave out settings that look like credentials, such as API keys and passwords, unless they refer to an environment variable. The import lists the settings that were left out, so you can set them on the other site. Pass `--include-secrets` to the `field-manager/export` command to keep them.
- Exports now include each field’s UID and Field Manager’s format version, and each Matrix entry type’s UID and settings. Earlier versions of Field Manager ignore the additions and can still import these files.
- Export files are now named with the date and time they were made, such as `field-manager-export-20261202-205412.json`, rather than `export.json`.
- Imports now raise PHP’s time and memory limits while they save fields, so a large import doesn’t stop partway.
- Field Manager’s pages are now listed under it in the control panel navigation, rather than as tabs.
- Field Manager no longer shows in the control panel navigation for users who aren’t admins.

### Deprecated
- Deprecated `FieldManager::$plugin->getService()`. Use `getCloning()` and `getUsage()` instead.
- Deprecated `Service::processCloneMatrix()`, `Service::processCloneNeo()`, `Service::processCloneNeoGroups()`, `Export::processMatrix()`, `Export::processNeo()`, `Export::processCkEditor()`, `Import::processNeo()`, `Import::processPosition()` and `Import::processCkEditor()`. Field types are now handled by field handlers.

### Removed
- Removed the Audit page. Each field layout is now a source on the Fields page, and the Audit page’s URL opens it.

## 4.1.1 - 2026-12-02

### Changed
- Correct the version in deprecation notices.

## 4.1.0 - 2026-11-29

### Changed
- Imports now explain why a field couldn’t be imported, and show only the fields that failed, so you can fix them and import them again without repeating the ones that worked.
- Imports now warn when a Matrix or Neo field’s layouts use fields that aren’t on the site, rather than reporting success. ([#89](https://github.com/verbb/field-manager/issues/89))
- Imports now refuse fields exported from Craft 2, and Matrix or Super Table fields exported from Craft 4 or earlier, with an explanation, instead of failing part-way through.
- The import screen now lists the fields in each Matrix entry type and Neo block type, marking any that aren’t on the site, in place of the per-field “Don’t Import” options that had no effect.
- Exports now keep numeric-looking values, such as dropdown option values like “01” or “1.50”, as text.
- Cloning a Matrix field now names the copied entry types “{name} Copy” with a matching handle, and carries over their settings such as title, slug and status options, description, icon and colour.
- Imported entry types whose handle is already taken now get the next free number, such as `textBlock2`, instead of a random suffix.
- The “Unused” label on the Fields page is now “Not in any layout”, and no longer counts field layouts that have been deleted.
- Field Manager no longer registers its own `displayName()` Twig function, as Verbb Base provides the same function.

### Fixed
- Fixed editing a field through Field Manager resetting its translation method to “Not translatable”.
- Fixed cloned fields losing the original field’s translation method.
- Fixed editing a field through Field Manager clearing its column suffix.
- Fixed an error when cloning a Neo field.
- Fixed cloned Neo block types sharing field layout elements with the original field.
- Fixed Neo block type colours and icons being left out of clones and exports.
- Fixed an error when importing a Neo block type without a sort order.
- Fixed errors when exporting, cloning or importing Super Table fields.
- Fixed an error when importing a CKEditor field exported with CKEditor 4 into a site running CKEditor 5.
- Fixed failed Matrix and Neo clones and imports leaving entry types, field layouts or CKEditor configs behind.
- Fixed fields whose type isn’t installed being skipped without a message during import.
- Fixed errors when Field Manager actions receive a missing field, an unknown field type or no selected fields.

### Deprecated
- Deprecated `Service::processCloneSuperTable()`, `Export::processSuperTable()`, `Import::processMatrix()` and `Import::processSuperTable()`. Super Table fields are now handled as Matrix fields.
- Deprecated `craft.fieldManager.createFieldLayoutFromConfig()`.
- Deprecated `verbb\fieldmanager\web\twig\Extension`.

## 4.0.13 - 2026-11-24

### Added
- Added a “Create your first field” screen to the Fields page for sites with no fields yet.
- Added an empty state to the Audit page when no field layouts use fields yet.

### Fixed
- Fixed the Fields page not updating after its last field was deleted.

## 4.0.12 - 2026-11-05

### Fixed
- Fixed an error when importing invalid JSON, which now shows the “Could not parse JSON data.” message.
- Fixed an error when a Matrix field failed to import.
- Fixed the Export breadcrumb linking to a page with no export data.

## 4.0.11 - 2026-11-01

### Fixed
- Fixed the Audit page not listing entry types.
- Fixed the Audit page throwing an error when a field layout contains a deleted field.

## 4.0.10 - 2026-10-22

### Changed
- Updated the frontend build toolchain to Vite 8.3.4.

## 4.0.9 - 2026-10-07

### Changed
- Require Verbb Base 3.0.20 or later so shared control-panel layouts use the current asset bundle namespace. ([verbb-base#3](https://github.com/verbb/verbb-base/issues/3))

## 4.0.8 - 2026-10-02

### Changed
- Updated the required version of `verbb/base` to 3.0.19.

### Fixed
- Fixed a high-severity insufficient authorization vulnerability.
- Fixed a moderate-severity cross-site scripting vulnerability.
- Fixed a low-severity prototype pollution vulnerability.

## 4.0.7 - 2026-09-30

### Changed
- Route plugin settings through the plugin’s authorized settings controller.

### Fixed
- Fixed imported field configuration accepting Yii event and behavior keys.

## 4.0.6 - 2026-09-14

### Changed
- Updated documentation for clearer, more consistent guidance.
- Clarified optional PHP configuration with focused examples and linkable setting details.

## 4.0.5 - 2026-09-13

### Changed
- Normalize plugin settings.

## 4.0.4 - 2026-05-14

### Changed
- Preserve Matrix entry-type groups when cloning fields.

## 4.0.3 - 2024-10-20

### Changed
- Improve Matrix field importing when an existing entry type was already found.

### Fixed
- Fix an issue when importing Matrix fields.

## 4.0.2 - 2024-07-21

### Added
- Add support for CKEditor and separate editor configs.

### Changed
- Update English translations.

### Fixed
- Fix an error importing and exporting Matrix fields.
- Fix an error exporting Neo fields.

## 4.0.1 - 2024-06-22

### Changed
- Cloned Matrix fields now have their entry types cloned, but fields on the entry type are reused and not cloned.
- Update English translations.

### Fixed
- Fix an error cloning Matrix fields.

## 4.0.0 - 2024-05-13

### Changed
- Now requires PHP `8.2.0+`.
- Now requires Craft `5.0.0+`.

## 3.0.9 - 2024-07-21

### Added
- Add support for CKEditor and separate editor configs.

### Changed
- Update English translations.

## 3.0.8 - 2023-10-25

### Fixed
- Fix an error when viewing the audit screen.
- Fix lack of validation checks when creating or editing fields.

## 3.0.7 - 2023-07-11

### Added
- Add better guards for Super Table and Neo fields, when plugin not installed.

### Fixed
- Fix an issue where some fields in Matrix and Super Table fields weren’t having their settings created correctly.

## 3.0.6 - 2023-05-27

### Changed
- Only admins are now allowed to access plugin settings.

### Fixed
- Fix Neo groups being moved to clone field instead of cloned. (thanks @ttempleton).
- Export/clone new Neo properties up to 3.6.0. (thanks @ttempleton).

## 3.0.5 - 2023-01-05

### Fixed
- Fix Audit items showing field layouts with no fields.
- Fix an error when running Audit on elements where their plugin is disabled, but installed.
- Fix error when importing Neo block type with null field layout. (thanks @ttempleton).

## 3.0.4 - 2022-10-13

### Fixed
- Fix an error when exporting Super Table fields.

## 3.0.3 - 2022-10-12

### Fixed
- Fix an error when cloning Neo fields.
- Fix an error when creating new fields.

## 3.0.2 - 2022-08-09

### Fixed
- Fix an error when cloning Neo fields.

## 3.0.1 - 2022-07-27

### Added
- Add English translations.

### Changed
- Replace deprecated `Craft.postActionRequest()` for JS.

### Fixed
- Fix an error when cloning a Matrix and Super Table combination.

## 3.0.0 - 2022-07-10

### Added
- Add checks for registering events for performance.

### Changed
- Now requires PHP `8.0.2+`.
- Now requires Craft `4.0.0+`.
- Rename base plugin methods.

## 2.2.5 - 2021-07-10

### Changed
- Revamp Neo import/export handling to support field layout elements.

### Fixed
- Improve `displayName` twig function.
- Fix an error when exporting Neo fields with child blocks configured.

## 2.2.4 - 2021-06-30

### Fixed
- Fix cloning and exporting Neo fields. Ensure you also upgrade to [Neo 2.9.12](https://github.com/spicywebau/craft-neo/releases/tag/2.9.12).

## 2.2.3 - 2021-05-30

### Fixed
- Fix incorrectly labelled “Save” button for importing fields.

## 2.2.2 - 2021-01-05

### Fixed
- Fix error when cloning or importing Neo fields.

## 2.2.1 - 2020-09-28

### Fixed
- Fix error when cloning Matrix fields. (thanks @brimby).

## 2.2.0 - 2020-09-05

### Changed
- Editing the name of an existing field no longer re-generates the field handle.
- Now required Craft 3.5+.

### Fixed
- Fix field widths not being retained when cloning Matrix fields.
- Fix error when cloning Matrix + Super Table fields.
- Add width property to import for Matrix.
- Add width property to export for Matrix.

## 2.1.8 - 2020-07-26

### Fixed
- Fix error when saving a Table field with a dropdown column option.

## 2.1.7 - 2020-07-23

### Fixed
- Fix being unable to clone Super Table field that has Matrix field.

## 2.1.6 - 2020-05-13

### Fixed
- Fix being unable to clone Matrix/Super Table/Neo fields correctly.
- Fix `searchable` attribute on fields not cloning, importing or exporting.

## 2.1.5 - 2020-04-18

### Fixed
- Fix missing field attributes when editing a field.

## 2.1.4 - 2020-04-18

### Fixed
- Fix error thrown when trying to resolve verbb-base resources.

## 2.1.3 - 2020-04-16

### Fixed
- Fix logging error `Call to undefined method setFileLogging()`.

## 2.1.2 - 2020-04-15

### Added
- Craft 3.4 compatibility.

### Changed
- File logging now checks if the overall Craft app uses file logging.
- Log files now only include `GET` and `POST` additional variables.

## 2.1.1 - 2019-11-27

### Added
- Allow selected field group to be remembered on page-loads.
- Update “New Field” button to populate the group based on the sidebar selection.

## 2.1.0 - 2019-05-11

### Added
- Add Neo support for cloning, importing and exporting.
- Add support for picking blocks and block fields for Super Table, Matrix and Neo fields when importing. This means you can choose specific fields or entire blocktypes to import, rename or exclude.
- Add field audit functionality. See what elements are using what fields, and also if there are any orphaned field layouts (field layouts that belong to an element group no longer there).
- Add translatable column to field index.
- Add option to download export JSON, or view output.

### Changed
- Now requires Craft 3.1.x.

### Fixed
- Enforce plugin to be hidden when `allowAdminChanges` is set.
- Fix some missing translations.

## 2.0.6 - 2019-05-11

### Fixed
- Fix cloning Matrix and Super Table fields, where fields weren’t getting their blocks and blocktypes correctly cloned.

## 2.0.5 - 2019-02-10

### Fixed
- Neo fields no longer clone (not supported yet).
- Fix Matrix/Super Table blocktypes not creating new field layouts.

## 2.0.4 - 2018-10-24

### Fixed
- Fix errors thrown when creating a new field

## 2.0.3 - 2018-02-25

### Fixed
- Fix Super Table parsing causing errors
- Updated field modal with the latest changes from Craft base. Helps with translation/site and field changes.

## 2.0.2 - 2018-02-25

### Changed
- Improve import support for `rias\positionfieldtype\fields\Position`
- Improve SuperTable/Matrix validation for import
- Improve Craft 2 migration of importing (caused fatal errors in some cases)
- Set minimum requirement to `^3.0.0-RC11`

## 2.0.1 - 2018-02-12

### Fixed
- Fix plugin icon in some circumstances

## 2.0.0 - 2017-12-12

### Added
- Craft 3 initial release.

## 1.5.5 - 2017-11-04

### Fixed
- Minor fix for sidebar icon.
- Fixed import issue where last group dropdown wasn't being set

## 1.5.4 - 2017-10-17

### Added
- Verbb marketing (new plugin icon, readme, etc).

### Fixed
- Fix for handle generation overriding import handle changes

## 1.5.3 - 2016-09-04

### Added
- Added import support for Smart Map, which needs a special-case.

## 1.5.2 - 2016-07-30

### Changed
- Now checks for installed fieldtypes on import/clone.
- Added auto-handle generation on mapping screen when importing.
- Now uses `fieldType->prepSettings` when cloning fields. Ensures fields are setup correctly when cloning.

### Fixed
- Fixed issue with Position Select not importing properly
- Fixed issue with Matrix / Super Table fields moving fields to new cloned fields

## 1.5.1 - 2016-07-15

### Fixed
- Fixed issue with Matrix/Super Table cloning not applying changes made on the edit screen.

## 1.5.0 - 2016-06-14

### Added
- Added clone, import/export support for Matrix > SuperTable > Matrix field configuration (phew!).

### Changed
- Changed export/import JSON structure for better consistency, readability and for Matrix/SuperTable support. Supports older exports with deprecation notice.
- Allow `metaKey` (cmd+click) functionality. Thanks to [@timkelty](https://github.com/timkelty)
- Refactored cloning logic for all fields (now much simpler)
- Better logging and UI feedback for various tasks
- Better clone, import/export support for Matrix-SuperTable combination
- Better logging and flow for import - doesn't die so much when things go wrong

### Fixed
- Fix issue for Matrix and SuperTable fields not being created properly on import/clone.
- Fix where field modals disappeared when failing validation.
- Fix for reordering dropdown fields (and other option fields) and not persisting order.
- Fix field options not updating when changing field type.

## 1.4.5 - 2016-03-15

### Fixed
- Ensure database handling methods take into account custom database names. Thanks to [@tcsehv](https://github.com/tcsehv).

## 1.4.4 - 2016-03-13

### Fixed
- Normalise all modal save/cancel/clone event handlers.

## 1.4.3 - 2016-02-21

### Added
- Create new fields directly from the Field Manager page [#16](https://github.com/verbb/field-manager/issues/16).
- Fields are shown if they are unused - handy to keep your fields clean [#16](https://github.com/verbb/field-manager/issues/16).

### Fixed
- Fixed issue when cloning Matrix field and not carrying over instructions [#17](https://github.com/verbb/field-manager/issues/17).
- Instructions were missing when importing/exporting Matrix & Super Table field.
- Additional fixes for Matrix/Super Table nested cloning and importing.

## 1.4.2 - 2016-01-13

### Fixed
- Fixed issue with plugin release feed url.

## 1.4.1 - 2015-12-27

### Fixed
- Better support for SuperTable cloning [#13](https://github.com/verbb/field-manager/issues/13).
- Fixed issue with Matrix and SuperTable fields not properly setting their content columns after import.

## 1.4.0 - 2015-12-02

### Added
- Craft 2.5 support, including release feed and icons.

## 1.3.5 - 2015-12-02

### Fixed
- Fixed import/export issue with Position Select field - [#9](https://github.com/verbb/field-manager/issues/9).

## 1.3.4 - 2015-12-02

### Changed
- Fully support import/export Matrix-in-SuperTable and SuperTable-in-Matrix.
- Refactor import/export services.

## 1.3.3 - 2015-12-02

### Added
- Added support for [SuperTable](https://github.com/engram-design/SuperTable).

### Fixed
- Fix for 'Show in CP Nav' setting - [#5](https://github.com/verbb/field-manager/issues/5).
- Fix when exporting Matrix fields, field settings weren't getting exported - [#6](https://github.com/verbb/field-manager/issues/6).
- Minor cosmetic fixes.

## 1.3.2 - 2015-12-02

### Added
- Added support for exporting Matrix fields.

## 1.3.1 - 2015-12-02

### Added
- Added full-featured import mapping. Allows changing of field name, handle and group assignment for each field for import.

## 1.3.0 - 2015-12-02

### Added
- Added import/exporting of fields.

## 1.2.0 - 2015-12-02

### Changed
- Edit fields or field groups directly from the FieldManager screen. Just click the blue links on the left-hand side of the table.
- Better error-handling for `saveField()`
- Swapped HUD for Modal when cloning single field. Allows editing of all field settings/properties, not just group, name and handle.

## 1.1.0 - 2015-12-02

### Added
- Added an option to provide a `prefix` to be used for all fields handle value when cloning group. This is because field handles need to be unique!

## 1.0.0 - 2015-12-02

- Initial release.
