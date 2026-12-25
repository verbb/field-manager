<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\integrations\fields\Matrix as MatrixHandler;
use verbb\fieldmanager\integrations\fields\Neo as NeoHandler;
use verbb\fieldmanager\models\FieldContext;
use verbb\fieldmanager\models\Settings;

use Craft;
use craft\base\FieldInterface;
use craft\helpers\Component as ComponentHelper;
use craft\models\EntryType;
use craft\models\FieldLayout;

use yii\base\Component;

use benf\neo\elements\Block;

/**
 * @deprecated in 4.2.0. Use the `cloning` and `usage` services. These methods remain as proxies.
 */
class Service extends Component
{
    // Public Methods
    // =========================================================================

    public function isCpSectionEnabled(): bool
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();

        return isset($settings['cpSectionEnabled']) && $settings['cpSectionEnabled'];
    }

    /**
     * @deprecated in 4.2.0. Use `FieldManager::$plugin->getCloning()->cloneField()`.
     */
    public function cloneField(FieldInterface $field, FieldInterface $originField): bool
    {
        return FieldManager::$plugin->getCloning()->cloneField($field, $originField);
    }

    /**
     * @deprecated in 4.2.0. Use `FieldManager::$plugin->getUsage()->getUnusedFields()`.
     */
    public function getUnusedFields(): array
    {
        return FieldManager::$plugin->getUsage()->getUnusedFields();
    }

    /**
     * Creates copies of a Matrix field's entry types for a clone, and returns them as usage configs.
     *
     * @deprecated in 4.2.0. Cloning is handled by the Matrix field handler.
     * @param EntryType[] $createdEntryTypes Receives each entry type saved, so a failed clone can remove them.
     */
    public function processCloneMatrix(FieldInterface $originField, array &$createdEntryTypes = []): array
    {
        $handler = new MatrixHandler();
        $usages = [];

        foreach ($originField->getEntryTypes() as $entryType) {
            $copy = $handler->cloneEntryType($entryType);
            $createdEntryTypes[] = $copy;
            $usage = [];

            if (isset($entryType->group) && $entryType->group !== '') {
                $usage['group'] = $entryType->group;
            }

            $usages[] = MatrixHandler::entryTypeUsage($copy->id, $usage);
        }

        return $usages;
    }

    /**
     * @deprecated in 4.2.0. Cloning is handled by the Neo field handler.
     */
    public function processCloneNeo(FieldInterface $originField): array
    {
        return (new NeoHandler())->cloneBlockTypeConfigs($originField);
    }

    /**
     * @deprecated in 4.2.0. Cloning is handled by the Neo field handler.
     */
    public function processCloneNeoGroups(FieldInterface $originField): array
    {
        return (new NeoHandler())->cloneGroupConfigs($originField);
    }

    /**
     * @deprecated in 4.1.0. Super Table 4 fields extend Matrix and are cloned as Matrix fields.
     */
    public function processCloneSuperTable(FieldInterface $originField): array
    {
        return $this->processCloneMatrix($originField);
    }

    /**
     * @deprecated in 4.2.0. Use `FieldManager::$plugin->getCloning()->getAvailableEntryTypeHandle()`.
     */
    public function getAvailableEntryTypeHandle(string $handle): string
    {
        return FieldManager::$plugin->getCloning()->getAvailableEntryTypeHandle($handle);
    }

    /**
     * @deprecated in 4.2.0. Use `FieldManager::$plugin->getCloning()->validateNameAndHandle()`.
     */
    public function validateNameAndHandle(FieldInterface $field): bool
    {
        return FieldManager::$plugin->getCloning()->validateNameAndHandle($field);
    }

    /**
     * @deprecated in 4.2.0. Use `FieldManager::$plugin->getCloning()->deleteEntryTypes()`.
     */
    public function deleteEntryTypes(array $entryTypes): void
    {
        FieldManager::$plugin->getCloning()->deleteEntryTypes($entryTypes);
    }

    public function createFieldLayoutFromConfig(array $config, ?string $type = null): FieldLayout
    {
        $layout = FieldLayout::createFromConfig(ComponentHelper::cleanseConfig($config));
        $layout->type = $type ?? Block::class;

        return $layout;
    }
}
