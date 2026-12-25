<?php
namespace verbb\fieldmanager\web\assets\cp;

use craft\web\AssetBundle;
use craft\web\View;

/**
 * Field Manager's control panel screens (Fields, Layouts, Health and the import plan), with the field panel and
 * dialogs they share. It uses the Plugin Kit components registered by `PluginKitAsset`.
 */
class AppAsset extends AssetBundle
{
    // Public Methods
    // =========================================================================

    public function init(): void
    {
        $this->sourcePath = '@verbb/fieldmanager/web/assets/cp/dist';

        $this->depends = [
            PluginKitAsset::class,
        ];

        $this->js = [
            'app.js',
        ];

        parent::init();
    }

    public function registerAssetFiles($view): void
    {
        parent::registerAssetFiles($view);

        // The strings app.ts passes to `Craft.t()`.
        if ($view instanceof View) {
            $view->registerTranslations('field-manager', [
                'Are you sure you want to delete these {count} fields and all their content?',
                'Are you sure you want to delete “{name}” and all its content?',
                'Cancel',
                'Clone…',
                'Color',
                'Copied',
                'Copy JSON',
                'Copy the command',
                'Couldn’t copy the JSON.',
                'Couldn’t delete “{name}”.',
                'Craft merges fields from the command line. It asks which field to keep, moves every layout onto it and copies the other fields’ content across.',
                'Craft writes a content migration for the merge. Commit it, then run Craft’s migrations on your other environments.',
                'Creates {created, plural, =1{# field} other{# fields}}, and skips the rest.',
                'Creates {created, plural, =1{# field} other{# fields}}, updates {updated}, and skips the rest.',
                'Delete field',
                'Delete fields',
                'Delete {count} fields',
                'Delete “{name}”',
                'Delete…',
                'Done',
                'Don’t change',
                'Download',
                'Download {count} fields',
                'Edit field',
                'Edit settings',
                'Edit settings for {count, plural, =1{# field} other{# fields}}',
                'Edit tags…',
                'Every entry type that uses “{name}” will use the field you choose instead, keeping the same label and handle. Values entries already have are kept and show in the new field. Fields that hold their own entries or blocks, such as Matrix, start empty. To keep those, merge the fields from the Health page instead.',
                'Export fields',
                'Export {count} fields',
                'Export “{name}”',
                'Export…',
                'Field deleted.',
                'Fields updated.',
                'Filled In',
                'Handle',
                'Import',
                'Import this file on another site from Field Manager’s Import page.',
                'Import {count, plural, =1{# field} other{# fields}}',
                'Include {name}',
                'Instructions',
                'It has a value in {count, plural, =1{# element} other{# elements}}, which will be deleted.',
                'It’ll be removed from {count, plural, =1{# field layout} other{# field layouts}}.',
                'Loading…',
                'Merge fields',
                'Merge {fields}',
                'Name',
                'New Tag',
                'New tag',
                'No',
                'No color',
                'No fields match.',
                'Not changed, so change these by hand: {layouts}',
                'Not translatable',
                'Nothing will be created or updated with these choices.',
                'Only the settings you change here are updated. Fields that don’t support the chosen translation method keep their own.',
                'Open',
                'Replace',
                'Replace With',
                'Replace in layouts',
                'Replace in layouts…',
                'Replace “{name}” in layouts',
                'Save',
                'Save tags',
                'Search fields, handles and layouts',
                'Searchable',
                'Shown as a source on the Fields page, and beside each field that has it.',
                'Such as “Commerce”',
                'Tag fields',
                'Tag saved.',
                'Tag {count} fields',
                'Tags are saved in project config, so they deploy with the rest of your fields. Each one is a source on the Fields page.',
                'Tags for “{name}”',
                'Tags saved.',
                'The color of the tag’s dot.',
                'The other site needs any field you untick, or the fields that use it won’t import.',
                'There are no other fields of this type to put in its place.',
                'These fields have values in {count, plural, =1{# element} other{# elements}}. Changing the translation method changes which sites share those values. Continue?',
                'These fields’ settings differ. The field you keep decides the settings, so check them before you merge.',
                'This export has no fields in it. Choose another file.',
                'This file isn’t a Field Manager export. Choose a .json file exported from Field Manager.',
                'They have a value in {count, plural, =1{# element} other{# elements}}, which will be deleted.',
                'They’ll be removed from {count, plural, =1{# field layout} other{# field layouts}}.',
                'This field’s layouts use {fields}, which you’re not importing and this site doesn’t have.',
                'Translate for each language',
                'Translate for each site',
                'Translate for each site group',
                'Translation Method',
                'Type',
                'Update fields',
                'Updates {updated, plural, =1{# field} other{# fields}}, and skips the rest.',
                'Used In',
                'Used by {fields}',
                'Yes',
                '{count} fields deleted.',
                '{count, plural, =1{# field} other{# fields}} ready to review.',
            ]);
        }
    }
}
