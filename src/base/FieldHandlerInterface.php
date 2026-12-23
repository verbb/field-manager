<?php
namespace verbb\fieldmanager\base;

use verbb\fieldmanager\models\FieldContext;

use craft\base\FieldInterface;

/**
 * Teaches Field Manager how to export, import and clone one field type, so the three can't drift apart.
 */
interface FieldHandlerInterface
{
    // Static Methods
    // =========================================================================

    /**
     * The field class this handler supports.
     */
    public static function fieldType(): string;


    // Public Methods
    // =========================================================================

    /**
     * Returns the settings to write to an export.
     */
    public function exportSettings(FieldInterface $field, array $settings): array;

    /**
     * Returns the UIDs of other fields an exported field's settings depend on, such as the fields in its nested layouts.
     */
    public function getDependencyUids(array $settings): array;

    /**
     * Returns the nested layouts in exported settings, keyed as they appear there, each as `['name' => string, 'fieldLayout' => array]`.
     */
    public function getNestedLayouts(array $settings): array;

    /**
     * Returns why an exported field can't be imported, or `null`.
     */
    public function getImportIssue(array $fieldInfo): ?string;

    /**
     * Returns the exported settings that would run as code on the importing site, such as JavaScript, CSS,
     * Twig or a template path, each as `['label' => string, 'code' => string]`. The import plan shows them,
     * and fields with code are only created or updated once the person importing confirms it.
     */
    public function getCode(array $fieldInfo, array $settings): array;

    /**
     * Turns exported settings into settings for a new field, creating whatever the field depends on.
     * Anything created is recorded on `$context` so it can be removed if the field fails to save.
     */
    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array;

    /**
     * Prepares a clone of `$origin`, creating copies of whatever it depends on.
     */
    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void;
}
