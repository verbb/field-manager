<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\integrations\fields\CkEditor;
use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\Field;
use craft\base\FieldInterface;
use craft\helpers\Json;
use craft\models\EntryType;
use craft\models\FieldLayout;

use yii\base\Component;

use Throwable;

class Cloning extends Component
{
    // Static Methods
    // =========================================================================

    /**
     * Returns the field attributes this version of Craft has beyond the ones every Craft 5 version has.
     *
     * @return string[]
     */
    public static function newerFieldAttributes(): array
    {
        // Craft added these in 5.12.
        return array_values(array_filter(['tip', 'warning'], static fn($attribute) => property_exists(Field::class, $attribute)));
    }


    // Public Methods
    // =========================================================================

    /**
     * Saves `$field` as a clone of `$originField`, creating copies of whatever the original depends on.
     *
     * @param bool $reuseEntryTypes Whether a Matrix clone shares the original's entry types instead of copying them.
     * @param bool $nestedTypesChosen Whether `$field` already has the entry types, block types or layout chosen for
     * the clone, as after Craft's field editor. Without it, the clone gets the original's.
     */
    public function cloneField(FieldInterface $field, FieldInterface $originField, bool $reuseEntryTypes = false, bool $nestedTypesChosen = false): bool
    {
        // Check the clone's own name and handle before creating anything it depends on, so a clash
        // (the clone form starts with the original's handle) never leaves orphaned entry types behind.
        if (!$this->validateNameAndHandle($field)) {
            FieldManager::error('Could not clone {name} - {errors}.', ['name' => $field->name, 'errors' => print_r($field->getErrors(), true)]);

            return false;
        }

        $context = new FieldContext(['reuseExistingEntryTypes' => $reuseEntryTypes, 'nestedTypesChosen' => $nestedTypesChosen]);

        try {
            FieldManager::$plugin->getFieldHandlers()->getHandler($field)->prepareClone($field, $originField, $context);

            // Send off to Craft's native fieldSave service for heavy lifting.
            if (Craft::$app->getFields()->saveField($field)) {
                return true;
            }

            FieldManager::error('Could not clone {name} - {errors}.', ['name' => $field->name, 'errors' => print_r($field->getErrors(), true)]);
        } catch (Throwable $e) {
            FieldManager::error('Could not clone {name} - {error}.', ['name' => $field->name, 'error' => $e->getMessage()]);
            $field->addError('type', $e->getMessage());
        }

        $this->rollBack($context);

        return false;
    }

    /**
     * Validates a field's name and handle on a throwaway copy of the field, adding any errors to `$field`.
     *
     * Some field types, such as Neo, work out their nested configuration the first time they're validated,
     * so the field itself is only validated once everything it needs is in place.
     */
    public function validateNameAndHandle(FieldInterface $field): bool
    {
        $probe = Craft::$app->getFields()->createField([
            'type' => $field::class,
            'id' => $field->id,
            'context' => $field->context,
            'name' => $field->name,
            'handle' => $field->handle,
        ]);

        // Some field types (Neo) add errors for their own settings on any validation, so only name and handle count.
        $probe->validate(['name', 'handle']);
        $errors = array_intersect_key($probe->getErrors(), array_flip(['name', 'handle']));

        if (!$errors) {
            return true;
        }

        $field->addErrors($errors);

        return false;
    }

    /**
     * Returns `$handle`, or `$handle` with the lowest number appended that no entry type uses yet.
     */
    public function getAvailableEntryTypeHandle(string $handle): string
    {
        $entries = Craft::$app->getEntries();
        $candidate = $handle;
        $i = 2;

        while ($entries->getEntryTypeByHandle($candidate)) {
            $candidate = $handle . $i++;
        }

        return $candidate;
    }

    /**
     * Returns `$name`, or on Craft 5.2 and earlier, where entry type names have to be unique, `$name` with the
     * lowest number appended that no entry type uses yet.
     */
    public function getAvailableEntryTypeName(string $name): string
    {
        if (version_compare(Craft::$app->getVersion(), '5.3.0', '>=')) {
            return $name;
        }

        $names = array_map(static fn($entryType) => mb_strtolower($entryType->name), Craft::$app->getEntries()->getAllEntryTypes());
        $candidate = $name;
        $i = 2;

        while (in_array(mb_strtolower($candidate), $names, true)) {
            $candidate = $name . ' ' . $i++;
        }

        return $candidate;
    }

    /**
     * Puts `$to` in place of `$from` in every entry type layout that uses `$from`, as Craft's field merge does:
     * where the old field's name, handle or instructions differ, they're kept as overrides on the new placement,
     * so authors and templates see the same names. Values stored with the entry stay in place and belong to the new field. Nested entries and blocks don't. Layouts owned by anything other than
     * an entry type are listed in `skipped` for changing by hand.
     *
     * @return array{replaced: int, skipped: string[]}
     */
    public function replaceFieldInLayouts(FieldInterface $from, FieldInterface $to): array
    {
        $entries = Craft::$app->getEntries();
        $handledLayouts = [];
        $replaced = 0;
        $skipped = [];

        foreach ($entries->getAllEntryTypes() as $entryType) {
            $layout = $entryType->getFieldLayout();
            $elements = $layout->getCustomFieldElements();
            $matches = array_filter($elements, static fn($element) => $element->getFieldUid() === $from->uid);

            if (!$matches) {
                continue;
            }

            $handledLayouts[$layout->uid] = true;
            $alreadyHasTo = (bool)array_filter($elements, static fn($element) => $element->getFieldUid() === $to->uid);

            if ($alreadyHasTo && !$to::isMultiInstance()) {
                $skipped[] = Craft::t('field-manager', '{owner} (already has “{field}”)', ['owner' => $entryType->name, 'field' => $to->name]);

                continue;
            }

            // Building the config builds the conditions, and some of those need the old field to be in the layout.
            $layout->getConfig();

            foreach ($matches as $element) {
                $element->label = $this->_override($to->name, $from->name, $element->label);
                $element->handle = $this->_override($to->handle, $from->handle, $element->handle);
                $element->instructions = $this->_override($to->instructions, $from->instructions, $element->instructions);
                $element->setField($to);
            }

            // Conditions and card settings in the layout can refer to the field too.
            $config = Json::decode(str_replace($from->uid, $to->uid, Json::encode($layout->getConfig())));
            $newLayout = FieldLayout::createFromConfig($config);
            $newLayout->id = $layout->id;
            $newLayout->uid = $layout->uid;
            $newLayout->type = $layout->type;
            $newLayout->provider = $entryType;
            $entryType->setFieldLayout($newLayout);

            if ($entries->saveEntryType($entryType)) {
                $replaced++;
            } else {
                $skipped[] = $entryType->name;
            }
        }

        $owners = FieldManager::$plugin->getUsage()->getLayoutOwners();

        foreach (Craft::$app->getFields()->getAllLayouts() as $layout) {
            if (isset($handledLayouts[$layout->uid])) {
                continue;
            }

            foreach ($layout->getCustomFieldElements() as $element) {
                if ($element->getFieldUid() === $from->uid) {
                    $skipped[] = $owners[$layout->uid]['label'] ?? Craft::t('field-manager', 'Layout #{id}', ['id' => $layout->id]);

                    break;
                }
            }
        }

        return ['replaced' => $replaced, 'skipped' => $skipped];
    }

    /**
     * Removes what was created for a field that then failed to save.
     */
    public function rollBack(FieldContext $context): void
    {
        $this->deleteEntryTypes($context->createdEntryTypes);
        $context->entryTypeMap = array_diff($context->entryTypeMap, array_column($context->createdEntryTypes, 'uid'));

        foreach ($context->createdLayoutIds as $layoutId) {
            try {
                Craft::$app->getFields()->deleteLayoutById($layoutId);
            } catch (Throwable $e) {
                FieldManager::error('Could not remove field layout {id} after a failed save - {error}.', ['id' => $layoutId, 'error' => $e->getMessage()]);
            }
        }

        try {
            (new CkEditor())->deleteConfigs($context->createdCkeConfigUids);
        } catch (Throwable $e) {
            FieldManager::error('Could not remove CKEditor configs after a failed save - {error}.', ['error' => $e->getMessage()]);
        }

        $context->resetCreated();
    }

    /**
     * @param EntryType[] $entryTypes
     */
    public function deleteEntryTypes(array $entryTypes): void
    {
        foreach ($entryTypes as $entryType) {
            try {
                Craft::$app->getEntries()->deleteEntryType($entryType);
            } catch (Throwable $e) {
                FieldManager::error('Could not remove entry type {handle} after a failed save - {error}.', ['handle' => $entryType->handle, 'error' => $e->getMessage()]);
            }
        }
    }


    // Private Methods
    // =========================================================================

    /**
     * The override a layout element needs to keep showing the outgoing field's value, or `null` if the new field's matches.
     */
    private function _override(?string $newValue, ?string $oldValue, ?string $override): ?string
    {
        $newValue = $newValue === '' ? null : $newValue;
        $expected = ($override === '' ? null : $override) ?? ($oldValue === '' ? null : $oldValue);

        return $newValue !== $expected ? $expected : null;
    }
}
