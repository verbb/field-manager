<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\events\DefineFieldUsagesEvent;

use Craft;
use craft\base\Chippable;
use craft\base\CpEditable;
use craft\base\ElementInterface;
use craft\base\FieldInterface;
use craft\db\Query;
use craft\db\Table;
use craft\fieldlayoutelements\BaseField;
use craft\elements\Address;
use craft\elements\Asset;
use craft\elements\Category;
use craft\elements\Entry;
use craft\elements\GlobalSet;
use craft\elements\Tag;
use craft\elements\User;
use craft\fieldlayoutelements\CustomField;
use craft\fields\Matrix;
use craft\fields\MissingField;
use craft\helpers\Cp;
use craft\helpers\Component as ComponentHelper;
use craft\helpers\UrlHelper;
use craft\models\FieldLayout;

use yii\base\Component;

use Throwable;

/**
 * Works out where fields are used, from Craft's own field layouts and their providers.
 */
class Usage extends Component
{
    // Constants
    // =========================================================================

    /**
     * @event DefineFieldUsagesEvent Lets plugins that store layouts outside Craft's field layouts report usages.
     */
    public const EVENT_DEFINE_FIELD_USAGES = 'defineFieldUsages';

    // Core element types whose layouts always belong to something, so a layout without an owner is orphaned.
    private const OWNED_LAYOUT_TYPES = [
        Asset::class => 'Asset Volumes',
        Category::class => 'Category Groups',
        Entry::class => 'Entry Types',
        GlobalSet::class => 'Global Sets',
        Tag::class => 'Tag Groups',
        User::class => 'Users',
        'craft\commerce\elements\Order' => 'Orders',
        'craft\commerce\elements\Product' => 'Product Types',
        'craft\commerce\elements\Variant' => 'Variants',
    ];

    // Core element types with a single layout: what Craft calls it, and where it's edited.
    private const SINGLE_LAYOUT_TYPES = [
        Address::class => ['Address Fields', 'settings/addresses'],
        User::class => ['User Profile Fields', 'settings/users/fields'],
    ];


    // Static Methods
    // =========================================================================

    /**
     * Returns the label a layout gives a field, or `null` if it doesn't have one of its own. Craft stores a hidden
     * label as `__blank__`.
     */
    public static function getVisibleLabel(mixed $label): ?string
    {
        return is_string($label) && $label !== '' && $label !== '__blank__' ? $label : null;
    }


    // Public Methods
    // =========================================================================

    /**
     * Returns the UIDs of fields that aren't placed in any active field layout or reported by `EVENT_DEFINE_FIELD_USAGES`.
     */
    public function getUnusedFields(): array
    {
        $usages = $this->getFieldUsages();
        $allFields = array_map(static fn(FieldInterface $field) => $field->uid, Craft::$app->getFields()->getAllFields(false));

        return array_values(array_filter($allFields, static fn(?string $uid) => $uid && empty($usages[$uid])));
    }

    /**
     * Counts the layouts in one field's usages. A field can be in the same layout more than once.
     */
    public static function countLayouts(array $usages): int
    {
        $layoutIds = array_filter(array_column($usages, 'layoutId'));

        // Usages from other plugins might not have a layout, so each of those counts.
        return count(array_unique($layoutIds)) + count($usages) - count($layoutIds);
    }

    /**
     * Returns where each field is used, keyed by field UID. Each usage is
     * `['owner' => string, 'group' => string, 'url' => ?string, 'layoutId' => ?int, 'label' => ?string, 'handle' => ?string, 'nestedIn' => string[], 'tab' => ?string, 'required' => bool]`.
     */
    public function getFieldUsages(): array
    {
        $owners = $this->getLayoutOwners();
        $nestedIn = $this->_getMatrixFieldNamesByEntryTypeId();
        $usages = [];

        // Craft's own layouts, which exclude soft-deleted ones. Layouts of any type count, so fields
        // placed only in plugin builders such as Neo, Vizy or Hyper are never reported as unused.
        foreach (Craft::$app->getFields()->getAllLayouts() as $layout) {
            $owner = $owners[$layout->uid] ?? $this->_unknownOwner($layout);

            foreach ($layout->getTabs() as $tab) {
                foreach ($tab->getElements() as $element) {
                    if (!$element instanceof CustomField) {
                        continue;
                    }

                    $usages[$element->getFieldUid()][] = [
                        'owner' => $owner['label'],
                        'group' => $owner['group'],
                        'url' => $owner['url'],
                        'layoutId' => $layout->id,
                        'elementUid' => $element->uid,
                        'label' => self::getVisibleLabel($element->label),
                        'handle' => $element->handle ?: null,
                        'nestedIn' => $owner['entryTypeId'] ? ($nestedIn[$owner['entryTypeId']] ?? []) : [],
                        'tab' => $tab->name,
                        'required' => (bool)$element->required,
                    ];
                }
            }
        }

        if ($this->hasEventHandlers(self::EVENT_DEFINE_FIELD_USAGES)) {
            $event = new DefineFieldUsagesEvent(['usages' => $usages]);
            $this->trigger(self::EVENT_DEFINE_FIELD_USAGES, $event);

            // Plugins only have to give an owner and a group.
            $usages = array_map(static fn(array $fieldUsages) => array_map(static fn(array $usage) => $usage + [
                'owner' => '',
                'group' => '',
                'url' => null,
                'layoutId' => null,
                'label' => null,
                'handle' => null,
                'nestedIn' => [],
                'tab' => null,
                'required' => false,
            ], $fieldUsages), $event->usages);
        }

        return $usages;
    }

    /**
     * Returns how many different fields each Matrix or Neo field's entry types or block types use, keyed by field ID.
     */
    public function getNestedFieldCounts(): array
    {
        $counts = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            $layouts = [];

            if ($field instanceof Matrix) {
                $layouts = array_map(static fn($entryType) => $entryType->getFieldLayout(), $field->getEntryTypes());
            } elseif (method_exists($field, 'getBlockTypes') && $field::class === 'benf\neo\Field') {
                $layouts = array_map(static fn($blockType) => $blockType->getFieldLayout(), $field->getBlockTypes());
            } else {
                continue;
            }

            $uids = [];

            foreach ($layouts as $layout) {
                foreach ($layout?->getCustomFieldElements() ?? [] as $element) {
                    $uids[$element->getFieldUid()] = true;
                }
            }

            $counts[$field->id] = count($uids);
        }

        return $counts;
    }

    /**
     * Returns the owner of each field layout that has one, keyed by layout UID, as
     * `['label' => string, 'group' => string, 'url' => ?string, 'entryTypeId' => ?int]`.
     */
    public function getLayoutOwners(): array
    {
        $owners = [];
        $types = array_unique(array_filter(array_map(static fn(FieldLayout $layout) => $layout->type, Craft::$app->getFields()->getAllLayouts())));

        foreach ($types as $type) {
            if (!ComponentHelper::validateComponentClass($type, ElementInterface::class)) {
                continue;
            }

            try {
                // Element types supply their layouts with providers attached, as Craft's "Used by" does.
                foreach ($type::fieldLayouts(null) as $layout) {
                    $provider = $layout->provider;

                    if (!$provider || !$layout->uid) {
                        continue;
                    }

                    $owners[$layout->uid] = [
                        'label' => $provider instanceof Chippable ? $provider->getUiLabel() : (string)($provider->name ?? $layout->uid),
                        'group' => $this->_groupName($type),
                        'url' => $this->_providerUrl($provider),
                        'entryTypeId' => $provider instanceof \craft\models\EntryType ? $provider->id : null,
                    ];
                }
            } catch (Throwable) {
                // An element type registered by a disabled plugin can throw here; its layouts show as unowned.
            }
        }

        // Craft has one layout each for users and addresses, which it doesn't attach a provider to.
        foreach (self::SINGLE_LAYOUT_TYPES as $type => [$label, $path]) {
            $layout = Craft::$app->getFields()->getLayoutByType($type);

            if ($layout->uid && !isset($owners[$layout->uid])) {
                $owners[$layout->uid] = [
                    'label' => Craft::t('app', $label),
                    'group' => $this->_groupName($type),
                    'url' => UrlHelper::cpUrl($path),
                    'entryTypeId' => null,
                ];
            }
        }

        return $owners;
    }

    /**
     * Returns the Audit page's groups: group name => list of `['name', 'url', 'tabs']`, or `['error']` for orphaned layouts.
     */
    public function getAuditGroups(): array
    {
        $owners = $this->getLayoutOwners();
        $groups = [];

        foreach (Craft::$app->getFields()->getAllLayouts() as $layout) {
            if (!$layout->getCustomFieldElements()) {
                continue;
            }

            if (isset($owners[$layout->uid])) {
                $owner = $owners[$layout->uid];
                $groups[$owner['group']][] = ['name' => $owner['label'], 'url' => $owner['url'], 'tabs' => $layout->getTabs()];

                continue;
            }

            $unknown = $this->_unknownOwner($layout);

            if (isset(self::OWNED_LAYOUT_TYPES[$layout->type])) {
                $groups[$unknown['group']][] = ['error' => 'Orphaned layout #' . $layout->id];
            } else {
                $groups[$unknown['group']][] = ['name' => $unknown['label'], 'url' => null, 'tabs' => $layout->getTabs()];
            }
        }

        ksort($groups);

        return $groups;
    }

    /**
     * Returns every field layout with at least one field in it, for the Layouts page. Each is
     * `['id', 'uid', 'label', 'group', 'url', 'usedIn' => string[], 'elementCount' => int, 'orphaned' => bool, 'tabs']`,
     * where each tab is `['name', 'fields']` and each field is `['native' => bool, 'label', 'fieldId', 'name', 'handle',
     * 'renamed', 'required', 'type', 'icon', 'missing']`. Layouts are sorted by group, then label.
     */
    public function getLayouts(bool $countElements = true): array
    {
        $owners = $this->getLayoutOwners();
        $usedIn = $this->_getEntryTypeUses();
        $layouts = [];

        // One grouped query for every layout's element count, leaving out drafts, revisions and deleted elements. It's slow on a site with a lot of content.
        $elementCounts = !$countElements ? [] : (new Query())
            ->select(['fieldLayoutId', 'count' => 'COUNT(*)'])
            ->from(Table::ELEMENTS)
            ->where(['draftId' => null, 'revisionId' => null, 'dateDeleted' => null])
            ->andWhere(['not', ['fieldLayoutId' => null]])
            ->groupBy(['fieldLayoutId'])
            ->pairs();

        foreach (Craft::$app->getFields()->getAllLayouts() as $layout) {
            if (!$layout->getCustomFieldElements()) {
                continue;
            }

            $owner = $owners[$layout->uid] ?? null;
            $unknown = $owner ? null : $this->_unknownOwner($layout);
            $tabs = [];

            foreach ($layout->getTabs() as $tab) {
                $fields = [];

                foreach ($tab->getElements() as $element) {
                    if ($element instanceof CustomField) {
                        try {
                            $field = $element->getField();
                        } catch (Throwable) {
                            continue;
                        }

                        // Craft names the field after its label in the layout, hidden or not, so a hidden one needs the field's own.
                        $label = self::getVisibleLabel($element->label);
                        $name = $label ?? (Craft::$app->getFields()->getFieldByUid($field->uid)?->name ?? $field->name);

                        $fields[] = [
                            'native' => false,
                            'elementUid' => $element->uid,
                            'label' => $name,
                            'fieldId' => $field->id,
                            'name' => $field->name,
                            'handle' => $element->handle ?: $field->handle,
                            'renamed' => ($label !== null && $label !== $field->name) || ($element->handle && $element->handle !== $field->handle),
                            'required' => (bool)$element->required,
                            'type' => $field instanceof MissingField ? $field->expectedType : $field::displayName(),
                            'icon' => Cp::iconSvg($field::icon()),
                            'missing' => $field instanceof MissingField,
                        ];
                    } elseif ($element instanceof BaseField) {
                        // Native fields such as Title, shown so the layout reads as it does in Craft.
                        $fields[] = [
                            'native' => true,
                            'label' => $element->label() ?? $element->attribute(),
                            'fieldId' => null,
                            'name' => null,
                            'handle' => $element->attribute(),
                            'renamed' => false,
                            'required' => (bool)$element->required,
                            'type' => null,
                            'icon' => null,
                            'missing' => false,
                        ];
                    }
                }

                $tabs[] = ['name' => $tab->name, 'fields' => $fields];
            }

            $layouts[] = [
                'id' => $layout->id,
                'uid' => $layout->uid,
                'label' => $owner['label'] ?? $unknown['label'],
                'group' => $owner['group'] ?? $unknown['group'],
                'url' => $owner['url'] ?? null,
                'usedIn' => isset($owner['entryTypeId']) ? ($usedIn[$owner['entryTypeId']] ?? []) : [],
                'elementCount' => (int)($elementCounts[$layout->id] ?? 0),
                'orphaned' => !$owner && isset(self::OWNED_LAYOUT_TYPES[$layout->type]),
                'tabs' => $tabs,
            ];
        }

        usort($layouts, static fn(array $a, array $b) => [$a['group'], $a['label']] <=> [$b['group'], $b['label']]);

        return $layouts;
    }

    /**
     * Usage isn't memoised, since fields and layouts can change within a request. Kept so callers can reset safely.
     */
    public function reset(): void
    {
    }


    // Private Methods
    // =========================================================================

    private function _getMatrixFieldNamesByEntryTypeId(): array
    {
        $names = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            if ($field instanceof Matrix) {
                foreach ($field->getEntryTypes() as $entryType) {
                    $names[$entryType->id][] = $field->name;
                }
            }
        }

        return $names;
    }

    /**
     * Names of the sections and Matrix fields each entry type belongs to, keyed by entry type ID. Craft 5 entry types
     * can be shared between several of each.
     */
    private function _getEntryTypeUses(): array
    {
        $uses = [];

        foreach (Craft::$app->getEntries()->getAllSections() as $section) {
            foreach ($section->getEntryTypes() as $entryType) {
                $uses[$entryType->id][] = $section->name;
            }
        }

        foreach ($this->_getMatrixFieldNamesByEntryTypeId() as $entryTypeId => $names) {
            $uses[$entryTypeId] = [...($uses[$entryTypeId] ?? []), ...$names];
        }

        return $uses;
    }

    private function _unknownOwner(FieldLayout $layout): array
    {
        $type = $layout->type;
        $group = $type ? $this->_groupName($type) : Craft::t('field-manager', 'Other Layouts');

        return [
            'label' => Craft::t('field-manager', 'Layout #{id}', ['id' => $layout->id]),
            'group' => $group,
            'url' => null,
            'entryTypeId' => null,
        ];
    }

    private function _groupName(string $type): string
    {
        if (isset(self::OWNED_LAYOUT_TYPES[$type])) {
            return Craft::t('app', self::OWNED_LAYOUT_TYPES[$type]);
        }

        // Only registered element classes are named through their own methods; anything else is shown as stored.
        if (ComponentHelper::validateComponentClass($type, ElementInterface::class)) {
            return $type::pluralDisplayName();
        }

        return $type;
    }

    private function _providerUrl(mixed $provider): ?string
    {
        // Global sets link to their settings rather than their content, as Craft's own "Used by" does.
        if ($provider instanceof GlobalSet) {
            return UrlHelper::cpUrl('settings/globals/' . $provider->id);
        }

        if ($provider instanceof \craft\models\EntryType) {
            return UrlHelper::cpUrl('settings/entry-types/' . $provider->id);
        }

        return $provider instanceof CpEditable ? $provider->getCpEditUrl() : null;
    }
}
