<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\Settings;

use Craft;
use craft\base\ElementContainerFieldInterface;
use craft\base\FieldInterface;
use craft\base\MergeableFieldInterface;
use craft\db\Query;
use craft\db\Table;
use craft\fields\BaseRelationField;
use craft\fields\ContentBlock;
use craft\fields\Matrix;
use craft\fields\MissingField;
use craft\helpers\Json;
use craft\helpers\UrlHelper;
use craft\models\EntryType;
use craft\models\FieldLayout;

use yii\base\Component;

use Throwable;

/**
 * Schema hygiene: how fields are filled in, duplicate candidates, and health checks.
 */
class Insights extends Component
{
    // Constants
    // =========================================================================

    public const CACHE_KEY = 'field-manager:fill-rates';

    public const CHECK_UNUSED = 'unused';
    public const CHECK_NEVER_FILLED = 'neverFilled';
    public const CHECK_DUPLICATES = 'duplicates';
    public const CHECK_MISSING_TYPE = 'missingType';
    public const CHECK_NO_INSTRUCTIONS = 'noInstructions';
    public const CHECK_HANDLE_STYLE = 'handleStyle';
    public const CHECK_UNUSED_ENTRY_TYPES = 'unusedEntryTypes';
    public const CHECK_RELATION_LIMITS = 'relationLimits';

    // JSON text that counts as empty, as Craft stores it in the content column.
    private const EMPTY_JSON = ['', '""', '[]', '{}', 'null'];

    // Element types that only exist inside another element, so one without an owner is left over from a deleted draft.
    private const NESTED_ONLY_TYPES = ['benf\neo\elements\Block', 'craft\elements\ContentBlock'];

    // How many levels of nesting to check for a draft, revision or deleted element that the content belongs to.
    private const MAX_OWNER_DEPTH = 5;


    // Public Methods
    // =========================================================================

    /**
     * The health checks Field Manager runs, keyed by handle, with a label and description for each.
     */
    public function getCheckDefinitions(): array
    {
        return [
            self::CHECK_UNUSED => [
                'label' => Craft::t('field-manager', 'Fields not in any layout'),
                'description' => Craft::t('field-manager', 'Fields no field layout uses. Your templates might still refer to them.'),
            ],
            self::CHECK_NEVER_FILLED => [
                'label' => Craft::t('field-manager', 'Fields never filled in'),
                'description' => Craft::t('field-manager', 'Fields in a layout that no element has a value for.'),
            ],
            self::CHECK_DUPLICATES => [
                'label' => Craft::t('field-manager', 'Duplicate fields'),
                'description' => Craft::t('field-manager', 'Fields of the same type with the same settings.'),
            ],
            self::CHECK_MISSING_TYPE => [
                'label' => Craft::t('field-manager', 'Missing field types'),
                'description' => Craft::t('field-manager', 'Fields whose type comes from a plugin that isn’t installed.'),
            ],
            self::CHECK_RELATION_LIMITS => [
                'label' => Craft::t('field-manager', 'Relation fields without a limit'),
                'description' => Craft::t('field-manager', 'Relation fields with no maximum, where no element relates to more than one item.'),
            ],
            self::CHECK_UNUSED_ENTRY_TYPES => [
                'label' => Craft::t('field-manager', 'Unused entry types'),
                'description' => Craft::t('field-manager', 'Entry types no section or field uses.'),
            ],
            self::CHECK_NO_INSTRUCTIONS => [
                'label' => Craft::t('field-manager', 'Fields without instructions'),
                'description' => Craft::t('field-manager', 'Fields in a layout with no instructions for authors.'),
            ],
            self::CHECK_HANDLE_STYLE => [
                'label' => Craft::t('field-manager', 'Handles not in camelCase'),
                'description' => Craft::t('field-manager', 'Handles with underscores or a leading capital, where the rest of the site uses camelCase.'),
            ],
        ];
    }

    /**
     * Runs the enabled health checks. Each result is `['label', 'description', 'items' => [['label', 'url', 'detail']]]`.
     * Items about one field also have `fieldId`, `name` and `handle`, duplicate items have `fieldIds`, and unused
     * entry type items have `entryTypeId`. `items` is `null` for a check that needs fill rates before it can run.
     */
    public function runChecks(): array
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();
        $disabled = $settings->disabledHealthChecks;
        $fields = Craft::$app->getFields()->getAllFields(false);
        $usages = FieldManager::$plugin->getUsage()->getFieldUsages();
        $fillRates = $this->getFillRates();
        $results = [];

        foreach ($this->getCheckDefinitions() as $handle => $definition) {
            if (in_array($handle, $disabled, true)) {
                continue;
            }

            $items = match ($handle) {
                self::CHECK_UNUSED => $this->_fieldItems(array_filter($fields, static fn($field) => empty($usages[$field->uid]))),
                self::CHECK_NEVER_FILLED => $fillRates ? $this->_neverFilledItems($fields, $usages, $fillRates) : null,
                self::CHECK_DUPLICATES => $this->_duplicateItems(),
                self::CHECK_MISSING_TYPE => $this->_fieldItems(array_filter($fields, static fn($field) => $field instanceof MissingField)),
                self::CHECK_RELATION_LIMITS => $fillRates ? $this->_relationLimitItems($fields, $fillRates) : null,
                self::CHECK_UNUSED_ENTRY_TYPES => $this->_unusedEntryTypeItems(),
                self::CHECK_NO_INSTRUCTIONS => $this->_fieldItems(array_filter($fields, static fn($field) => !empty($usages[$field->uid]) && trim((string)$field->instructions) === '')),
                self::CHECK_HANDLE_STYLE => $this->_handleStyleItems($fields),
                default => [],
            };

            $results[$handle] = $definition + ['items' => $items];
        }

        return $results;
    }

    /**
     * Returns the fields the enabled health checks flag, as field ID => labels of the checks that flag it.
     *
     * @param array|null $checks Results of `runChecks()`, if they've already been run.
     */
    public function getFlaggedFields(?array $checks = null): array
    {
        $flagged = [];

        foreach ($checks ?? $this->runChecks() as $check) {
            foreach ($check['items'] ?? [] as $item) {
                foreach ($item['fieldIds'] ?? (isset($item['fieldId']) ? [$item['fieldId']] : []) as $fieldId) {
                    $flagged[$fieldId][] = $check['label'];
                }
            }
        }

        return $flagged;
    }

    /**
     * Groups fields that look like duplicates. Fields of the same type with identical settings count when they
     * also share a name or handle apart from a trailing number, or have the same instructions, so fields left on
     * their default settings aren't flagged just for that. Fields of the same type with the same name apart from a
     * trailing number count too, whatever their settings. Each group says whether Craft can merge it.
     *
     * @return array<array{fields: array, identicalSettings: bool, mergeable: bool, reason: ?string, command: string}>
     */
    public function getDuplicateGroups(): array
    {
        $usages = FieldManager::$plugin->getUsage()->getFieldUsages();
        $groups = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            if ($field instanceof MissingField) {
                continue;
            }

            $settings = $field->getSettings();

            // Neo keeps block types outside the field's settings.
            if (is_a($field, 'benf\neo\Field')) {
                $settings = $this->_withoutUids(FieldManager::$plugin->getFieldHandlers()->getHandler($field)->exportSettings($field, $settings));
            }

            ksort($settings);
            $groups['settings:' . $field::class . ':' . md5(Json::encode($settings))][] = $field;
        }

        $result = [];
        $seen = [];

        foreach ($groups as $members) {
            if (count($members) < 2) {
                continue;
            }

            foreach ($this->_relatedClusters($members) as $cluster) {
                $result[] = $this->_duplicateGroup($cluster, true, $usages);

                foreach ($cluster as $member) {
                    $seen[$member->id] = true;
                }
            }
        }

        // Fields with the same name apart from a trailing number ("Body", "Body 2") but different settings.
        $byName = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            if (!isset($seen[$field->id]) && !$field instanceof MissingField) {
                $byName[$field::class . ':' . $this->_nameKey($field->name)][] = $field;
            }
        }

        foreach ($byName as $members) {
            if (count($members) > 1) {
                $result[] = $this->_duplicateGroup($members, false, $usages);
            }
        }

        return $result;
    }

    /**
     * Returns the last calculated fill rates, or `null` if they haven't been calculated.
     */
    public function getFillRates(): ?array
    {
        $cached = Craft::$app->getCache()->get(self::CACHE_KEY);

        return is_array($cached) ? $cached : null;
    }

    /**
     * Counts how many elements have a value for each field, and stores the result for `getFillRates()`.
     * Run it from the queue (`CalculateFillRates`) on large sites.
     *
     * @return array{generatedAt: string, fields: array<string, array{filled: int, total: int, counted: bool, maxRelated: ?int, instances: array}>}
     */
    public function calculateFillRates(): array
    {
        $fieldsService = Craft::$app->getFields();
        $owners = FieldManager::$plugin->getUsage()->getLayoutOwners();
        $fields = [];
        $layouts = [];

        foreach ($fieldsService->getAllFields(false) as $field) {
            $fields[$field->uid] = ['filled' => 0, 'total' => 0, 'counted' => false, 'maxRelated' => null, 'instances' => []];
        }

        foreach ($fieldsService->getAllLayouts() as $layout) {
            foreach ($this->_countLayout($layout) as $fieldUid => $counts) {
                if (!isset($fields[$fieldUid])) {
                    continue;
                }

                $layouts[$fieldUid][] = $layout;

                foreach ($counts['instances'] as $instance) {
                    $instance['owner'] = $owners[$layout->uid]['label'] ?? Craft::t('field-manager', 'Layout #{id}', ['id' => $layout->id]);
                    $instance['layoutId'] = $layout->id;
                    $fields[$fieldUid]['instances'][] = $instance;
                }

                $fields[$fieldUid]['total'] += $counts['total'];

                if ($counts['filled'] !== null) {
                    $fields[$fieldUid]['counted'] = true;
                    $fields[$fieldUid]['filled'] += $counts['filled'];
                }
            }
        }

        // Relation and Matrix fields keep their values outside the content column. Link fields also implement
        // `RelationalFieldInterface`, but only an entry link adds a relation, so their content is counted instead.
        foreach ($fieldsService->getAllFields(false) as $field) {
            if ($field instanceof BaseRelationField) {
                $fields[$field->uid] = array_merge($fields[$field->uid], $this->_relationCounts($field, $layouts[$field->uid] ?? []));
            } elseif ($field instanceof Matrix) {
                $fields[$field->uid] = array_merge($fields[$field->uid], $this->_matrixCounts($field, $layouts[$field->uid] ?? []));
            }
        }

        $data = ['generatedAt' => gmdate(DATE_ATOM), 'fields' => $fields];
        Craft::$app->getCache()->set(self::CACHE_KEY, $data, 0);

        return $data;
    }

    /**
     * How many elements hold a value for each of the given fields, worked out now, for warning before a change
     * that could lose content. Fields whose values can't be counted are left out.
     *
     * @return array<int, int> Field ID => elements with a value.
     */
    public function getValueCounts(array $fieldIds): array
    {
        $fieldsService = Craft::$app->getFields();
        $wanted = [];

        foreach ($fieldIds as $fieldId) {
            if ($field = $fieldsService->getFieldById((int)$fieldId)) {
                $wanted[$field->uid] = $field;
            }
        }

        $counts = [];

        foreach ($fieldsService->getAllLayouts() as $layout) {
            foreach ($this->_countLayout($layout, array_keys($wanted)) as $fieldUid => $layoutCounts) {
                if ($layoutCounts['filled'] !== null) {
                    $counts[$wanted[$fieldUid]->id] = ($counts[$wanted[$fieldUid]->id] ?? 0) + $layoutCounts['filled'];
                }
            }
        }

        foreach ($wanted as $field) {
            if ($field instanceof Matrix) {
                $counts[$field->id] = $this->_matrixCounts($field)['filled'];
            } elseif ($field instanceof BaseRelationField) {
                $counts[$field->id] = $this->_relationCounts($field)['filled'];
            }
        }

        return $counts;
    }


    // Private Methods
    // =========================================================================

    /**
     * Counts one layout's elements, and how many have a value for each content-column field, in one query.
     * A field can be in a layout more than once. An element counts once for the field, however many of them it fills in.
     *
     * @return array<string, array{filled: ?int, total: int, instances: array<array{elementUid: ?string, label: ?string, handle: ?string, filled: ?int, total: int}>}> Keyed by field UID.
     */
    private function _countLayout(FieldLayout $layout, ?array $onlyFieldUids = null): array
    {
        $db = Craft::$app->getDb();
        $instances = [];
        $filledSql = [];
        $selects = ['total' => 'COUNT(DISTINCT [[elements.id]])'];
        $results = [];

        foreach ($layout->getCustomFieldElements() as $element) {
            $fieldUid = $element->getFieldUid();

            if ($onlyFieldUids !== null && !in_array($fieldUid, $onlyFieldUids, true)) {
                continue;
            }

            try {
                $field = $element->getField();
            } catch (Throwable) {
                continue;
            }

            $alias = 'f' . count($instances);
            $instances[$alias] = ['uid' => $fieldUid, 'elementUid' => $element->uid, 'label' => Usage::getVisibleLabel($element->label), 'handle' => $element->handle ?: null];

            // Values stored in the content column; others (relations, Matrix) are counted elsewhere.
            if ($field::dbType() !== null && $field->getValueSql() !== null) {
                $json = $db->getQueryBuilder()->jsonExtract('elements_sites.content', [$element->uid]);
                $text = $db->getIsMysql() ? "CAST($json AS CHAR)" : "($json)::text";
                $empty = implode(',', array_map(static fn(string $value) => $db->quoteValue($value), self::EMPTY_JSON));
                $filledSql[$fieldUid][$alias] = "($json IS NOT NULL AND $text NOT IN ($empty))";
                $selects[$alias] = "COUNT(DISTINCT CASE WHEN {$filledSql[$fieldUid][$alias]} THEN [[elements.id]] END)";
            }
        }

        if (!$instances || !$layout->id) {
            return $results;
        }

        $fieldAliases = [];

        foreach ($filledSql as $fieldUid => $conditions) {
            $fieldAliases[$fieldUid] = array_key_first($conditions);

            if (count($conditions) > 1) {
                $fieldAliases[$fieldUid] = 'any' . count($fieldAliases);
                $selects[$fieldAliases[$fieldUid]] = 'COUNT(DISTINCT CASE WHEN ' . implode(' OR ', $conditions) . ' THEN [[elements.id]] END)';
            }
        }

        $row = (new Query())
            ->select($selects)
            ->from(['elements_sites' => Table::ELEMENTS_SITES])
            ->innerJoin(['elements' => Table::ELEMENTS], '[[elements.id]] = [[elements_sites.elementId]]')
            ->where($this->_layoutCondition([$layout]))
            ->andWhere($this->_liveCondition())
            ->one() ?: [];

        foreach ($instances as $alias => $instance) {
            $fieldUid = $instance['uid'];
            $total = (int)($row['total'] ?? 0);

            $results[$fieldUid] ??= [
                'filled' => isset($fieldAliases[$fieldUid]) ? (int)($row[$fieldAliases[$fieldUid]] ?? 0) : null,
                'total' => $total,
                'instances' => [],
            ];

            $results[$fieldUid]['instances'][] = [
                'elementUid' => $instance['elementUid'],
                'label' => $instance['label'],
                'handle' => $instance['handle'],
                'filled' => array_key_exists($alias, $row) ? (int)$row[$alias] : null,
                'total' => $total,
            ];
        }

        return $results;
    }

    /**
     * Counts the elements that relate to something with the field, and the most that one of them relates to.
     *
     * @param FieldLayout[]|null $layouts Only count elements that use these layouts, or `null` for every stored value.
     */
    private function _relationCounts(FieldInterface $field, ?array $layouts = null): array
    {
        // A field that manages relations for each site stores each site's separately.
        $relations = (new Query())
            ->select(['relations.sourceId', 'related' => 'COUNT(*)'])
            ->from(['relations' => Table::RELATIONS])
            ->innerJoin(['elements' => Table::ELEMENTS], '[[elements.id]] = [[relations.sourceId]]')
            ->where(['relations.fieldId' => $field->id])
            ->andWhere($layouts !== null ? $this->_layoutCondition($layouts) : [])
            ->andWhere($this->_liveCondition())
            ->groupBy(['relations.sourceId', 'relations.sourceSiteId']);

        $row = (new Query())
            ->select(['filled' => 'COUNT(DISTINCT [[counts.sourceId]])', 'maxRelated' => 'MAX([[counts.related]])'])
            ->from(['counts' => $relations])
            ->one() ?: [];

        return ['counted' => true, 'filled' => (int)($row['filled'] ?? 0), 'maxRelated' => (int)($row['maxRelated'] ?? 0)];
    }

    /**
     * Counts the elements with at least one entry in the Matrix field.
     *
     * @param FieldLayout[]|null $layouts Only count elements that use these layouts, or `null` for every stored value.
     */
    private function _matrixCounts(Matrix $field, ?array $layouts = null): array
    {
        $filled = (new Query())
            ->from(['entries' => Table::ENTRIES])
            ->innerJoin(['nested' => Table::ELEMENTS], '[[nested.id]] = [[entries.id]]')
            ->innerJoin(['elements' => Table::ELEMENTS], '[[elements.id]] = [[entries.primaryOwnerId]]')
            ->where(['entries.fieldId' => $field->id, 'nested.draftId' => null, 'nested.revisionId' => null, 'nested.dateDeleted' => null])
            ->andWhere($layouts !== null ? $this->_layoutCondition($layouts) : [])
            ->andWhere($this->_liveCondition())
            ->count('DISTINCT [[entries.primaryOwnerId]]');

        return ['counted' => true, 'filled' => (int)$filled];
    }

    /**
     * Matches elements that use any of the given layouts.
     *
     * @param FieldLayout[] $layouts
     */
    private function _layoutCondition(array $layouts): array
    {
        $layoutIds = array_values(array_filter(array_map(static fn(FieldLayout $layout) => $layout->id, $layouts)));
        $contentBlockLayoutUids = array_values(array_filter(array_map(static fn(FieldLayout $layout) => $layout->type === 'craft\elements\ContentBlock' ? $layout->uid : null, $layouts)));
        $condition = ['elements.fieldLayoutId' => $layoutIds];

        if (!$contentBlockLayoutUids) {
            return $condition;
        }

        // A Content Block (Craft 5.8 and later) doesn't store its layout, since its field has only one.
        $fieldIds = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            if ($field instanceof ContentBlock && in_array($field->getFieldLayout()->uid, $contentBlockLayoutUids, true)) {
                $fieldIds[] = $field->id;
            }
        }

        return ['or', $condition, ['elements.id' => (new Query())->select(['id'])->from('{{%contentblocks}}')->where(['fieldId' => $fieldIds])]];
    }

    /**
     * Matches elements that aren't a draft, a revision or deleted, and don't belong to one. Content nested in a draft
     * has no draft ID of its own, and a Content Block isn't deleted with the element it's in.
     */
    private function _liveCondition(): array
    {
        $isLive = static fn(string $alias): array => ["$alias.draftId" => null, "$alias.revisionId" => null, "$alias.dateDeleted" => null];
        $depth = self::MAX_OWNER_DEPTH;

        // Each level is fine if there's no owner there, or if the owner is live and so is everything above it.
        $condition = $isLive("owner$depth");

        for ($level = $depth - 1; $level > 0; $level--) {
            $next = $level + 1;
            // A block with no owner is left over from an edit, and so is anything in it.
            $isTopLevel = ['and', ["link$next.ownerId" => null], ['not', ["owner$level.type" => self::NESTED_ONLY_TYPES]]];
            $condition = ['and', $isLive("owner$level"), ['or', $isTopLevel, ['and', ['not', ["link$next.ownerId" => null]], $condition]]];
        }

        $liveOwner = (new Query())
            ->from(['link1' => Table::ELEMENTS_OWNERS])
            ->innerJoin(['owner1' => Table::ELEMENTS], '[[owner1.id]] = [[link1.ownerId]]')
            ->where('[[link1.elementId]] = [[elements.id]]')
            ->andWhere($condition);

        for ($level = 2; $level <= $depth; $level++) {
            $previous = $level - 1;
            $liveOwner->leftJoin(["link$level" => Table::ELEMENTS_OWNERS], "[[link$level.elementId]] = [[owner$previous.id]]");
            $liveOwner->leftJoin(["owner$level" => Table::ELEMENTS], "[[owner$level.id]] = [[link$level.ownerId]]");
        }

        $anyOwner = (new Query())
            ->from(['links' => Table::ELEMENTS_OWNERS])
            ->where('[[links.elementId]] = [[elements.id]]');

        return ['and',
            $isLive('elements'),
            ['or',
                ['exists', $liveOwner],
                ['and', ['not', ['elements.type' => self::NESTED_ONLY_TYPES]], ['not exists', $anyOwner]],
            ],
        ];
    }

    /**
     * Splits fields with identical settings into groups that also share a name, handle or instructions.
     * Fields that share nothing with another are left out.
     *
     * @param FieldInterface[] $members
     * @return array<FieldInterface[]>
     */
    private function _relatedClusters(array $members): array
    {
        $parents = array_keys($members);
        $find = static function(int $index) use (&$parents): int {
            while ($parents[$index] !== $index) {
                $index = $parents[$index] = $parents[$parents[$index]];
            }

            return $index;
        };
        $owners = [];

        foreach ($members as $index => $field) {
            $instructions = trim(preg_replace('/\s+/', ' ', mb_strtolower((string)$field->instructions)) ?? '');
            // A name can match another field's handle, so both go under the same prefix.
            $keys = array_unique(array_filter([
                'name:' . $this->_nameKey($field->name),
                'name:' . $this->_nameKey((string)$field->handle),
                'instructions:' . $instructions,
            ], static fn(string $key) => !str_ends_with($key, ':')));

            foreach ($keys as $key) {
                if (isset($owners[$key])) {
                    $parents[$find($index)] = $find($owners[$key]);
                } else {
                    $owners[$key] = $index;
                }
            }
        }

        $clusters = [];

        foreach ($members as $index => $field) {
            $clusters[$find($index)][] = $field;
        }

        return array_values(array_filter($clusters, static fn(array $cluster) => count($cluster) > 1));
    }

    /**
     * Reduces a name or handle to what's left without case, spacing, punctuation and a trailing number, so
     * “Body”, “body_2” and “Body 3” match.
     */
    private function _nameKey(string $name): string
    {
        $name = (string)preg_replace('/[\s_-]*\d+$/', '', trim($name));

        return mb_strtolower((string)preg_replace('/[^\p{L}\p{N}]+/u', '', $name));
    }

    /**
     * Drops what always differs between two copies of the same layouts: their UIDs, and the dates fields were added.
     */
    private function _withoutUids(array $settings): array
    {
        unset($settings['uid'], $settings['dateAdded'], $settings['cardView'], $settings['thumbFieldKey']);

        return array_map(fn($value) => is_array($value) ? $this->_withoutUids($value) : $value, $settings);
    }

    private function _duplicateGroup(array $members, bool $identical, array $usages): array
    {
        [$mergeable, $reason] = $this->_canMerge($members);

        // A layout can only have one of these fields once, so Craft won't merge two that share a layout.
        if ($mergeable && !$members[0]::isMultiInstance() && $this->_shareLayout($members)) {
            $mergeable = false;
            $reason = Craft::t('field-manager', 'They’re used in the same layout, which can only have one of them after merging.');
        }

        return [
            'fields' => array_map(static fn(FieldInterface $field) => [
                'id' => $field->id,
                'name' => $field->name,
                'handle' => $field->handle,
                'type' => $field::displayName(),
                'usedBy' => Usage::countLayouts($usages[$field->uid] ?? []),
                'url' => UrlHelper::cpUrl('settings/fields/edit/' . $field->id),
            ], $members),
            'identicalSettings' => $identical,
            'mergeable' => $mergeable,
            'reason' => $mergeable ? null : ($reason ?: null),
            // Craft asks which field to keep when the command runs.
            'command' => 'php craft fields/merge ' . implode(' ', array_map(static fn(FieldInterface $field) => $field->handle, $members)),
        ];
    }

    /**
     * Returns whether Craft's `fields/merge` command can merge the fields, and why not. Craft can keep any one of
     * them, so they can be merged if at least one can take in all of the others.
     */
    private function _canMerge(array $members): array
    {
        foreach ($members as $member) {
            if (!$member instanceof MergeableFieldInterface) {
                return [false, Craft::t('field-manager', '{type} fields don’t support merging.', ['type' => $member::displayName()])];
            }
        }

        $firstReason = null;

        foreach ($members as $persisting) {
            $canMerge = true;

            foreach ($members as $member) {
                $reason = null;

                if ($member !== $persisting && (!$persisting->canMergeFrom($member, $reason) || !$member->canMergeInto($persisting, $reason))) {
                    $canMerge = false;
                    $firstReason ??= $reason;

                    break;
                }
            }

            if ($canMerge) {
                return [true, null];
            }
        }

        return [false, $firstReason];
    }

    private function _shareLayout(array $members): bool
    {
        $seen = [];

        foreach ($members as $member) {
            foreach (Craft::$app->getFields()->findFieldUsages($member) as $layout) {
                $key = $layout->uid ?? spl_object_id($layout);

                if (($seen[$key] ?? $member->id) !== $member->id) {
                    return true;
                }

                $seen[$key] = $member->id;
            }
        }

        return false;
    }

    private function _fieldItems(array $fields, ?callable $detail = null): array
    {
        return array_values(array_map(static fn(FieldInterface $field) => [
            'fieldId' => $field->id,
            'name' => $field->name,
            'handle' => $field->handle,
            'label' => $field->name . ' (' . $field->handle . ')',
            'url' => UrlHelper::cpUrl('settings/fields/edit/' . $field->id),
            'detail' => $detail ? $detail($field) : null,
        ], $fields));
    }

    private function _duplicateItems(): array
    {
        return array_map(static fn(array $group) => [
            'fieldIds' => array_column($group['fields'], 'id'),
            'label' => implode(', ', array_column($group['fields'], 'handle')),
            'url' => null,
            'detail' => $group['mergeable'] ? $group['command'] : $group['reason'],
        ], $this->getDuplicateGroups());
    }

    private function _neverFilledItems(array $fields, array $usages, array $fillRates): array
    {
        return $this->_fieldItems(array_filter($fields, static function($field) use ($usages, $fillRates) {
            $rate = $fillRates['fields'][$field->uid] ?? null;

            return !empty($usages[$field->uid]) && $rate && $rate['counted'] && $rate['total'] > 0 && $rate['filled'] === 0;
        }));
    }

    private function _relationLimitItems(array $fields, array $fillRates): array
    {
        $flagged = array_filter($fields, static function($field) use ($fillRates) {
            $rate = $fillRates['fields'][$field->uid] ?? null;

            return $field instanceof BaseRelationField
                && property_exists($field, 'maxRelations') && empty($field->maxRelations)
                && $rate && $rate['filled'] > 0 && $rate['maxRelated'] === 1;
        });

        return $this->_fieldItems($flagged, static fn() => Craft::t('field-manager', 'No element relates to more than one item. Consider setting a limit of 1.'));
    }

    private function _unusedEntryTypeItems(): array
    {
        $used = [];

        foreach (Craft::$app->getEntries()->getAllSections() as $section) {
            foreach ($section->getEntryTypes() as $entryType) {
                $used[$entryType->id] = true;
            }
        }

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            // Matrix, CKEditor and other fields that hold entries.
            if ($field instanceof ElementContainerFieldInterface) {
                foreach ($field->getFieldLayoutProviders() as $provider) {
                    if ($provider instanceof EntryType) {
                        $used[$provider->id] = true;
                    }
                }
            }

            if (method_exists($field, 'getBlockTypes')) {
                foreach ($field->getBlockTypes() as $blockType) {
                    if (!empty($blockType->entryTypeId)) {
                        $used[$blockType->entryTypeId] = true;
                    }
                }
            }
        }

        $items = [];

        foreach (Craft::$app->getEntries()->getAllEntryTypes() as $entryType) {
            if (!isset($used[$entryType->id])) {
                $items[] = ['entryTypeId' => $entryType->id, 'label' => $entryType->name . ' (' . $entryType->handle . ')', 'url' => UrlHelper::cpUrl('settings/entry-types/' . $entryType->id), 'detail' => null];
            }
        }

        return $items;
    }

    private function _handleStyleItems(array $fields): array
    {
        $camel = static fn(FieldInterface $field) => (bool)preg_match('/^[a-z][a-zA-Z0-9]*$/', $field->handle);
        $camelCount = count(array_filter($fields, $camel));

        // Only flag the odd ones out: a site that deliberately uses another style isn't reported.
        if ($camelCount < count($fields) / 2) {
            return [];
        }

        return $this->_fieldItems(array_filter($fields, static fn($field) => !$camel($field)));
    }
}
