<?php
namespace verbb\fieldmanager\base;

use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\Component;
use craft\base\Field;
use craft\base\FieldInterface;
use craft\base\FieldLayoutElement;
use craft\fieldlayoutelements\CustomField;
use craft\fieldlayoutelements\Template as TemplateElement;
use craft\helpers\Component as ComponentHelper;
use craft\helpers\Json;
use craft\helpers\StringHelper;
use craft\models\FieldLayout;

use DateTimeInterface;

abstract class FieldHandler extends Component implements FieldHandlerInterface
{
    // Public Methods
    // =========================================================================

    public function exportSettings(FieldInterface $field, array $settings): array
    {
        return $settings;
    }

    public function getDependencyUids(array $settings): array
    {
        $uids = [];

        foreach ($this->getNestedLayouts($settings) as $nested) {
            foreach ($this->getLayoutFieldUids($nested['fieldLayout'] ?? null) as $uid) {
                $uids[$uid] = $uid;
            }
        }

        return array_values($uids);
    }

    public function getNestedLayouts(array $settings): array
    {
        return [];
    }

    public function getImportIssue(array $fieldInfo): ?string
    {
        return null;
    }

    /**
     * Lists a custom translation key format that's Twig, and the Template elements in the field's nested
     * layouts, which render a site template in the element editor.
     */
    public function getCode(array $fieldInfo, array $settings): array
    {
        $code = [];

        if (($fieldInfo['translationMethod'] ?? null) === Field::TRANSLATION_METHOD_CUSTOM && self::isTwigCode($fieldInfo['translationKeyFormat'] ?? null)) {
            $code[] = ['label' => Craft::t('field-manager', 'Translation key format'), 'code' => $fieldInfo['translationKeyFormat']];
        }

        foreach ($this->getNestedLayouts($settings) as $nested) {
            $tabs = is_array($nested['fieldLayout']['tabs'] ?? null) ? $nested['fieldLayout']['tabs'] : [];

            foreach ($tabs as $tab) {
                foreach ((is_array($tab) && is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $element) {
                    if (is_array($element) && ($element['type'] ?? null) === TemplateElement::class && is_string($element['template'] ?? null) && $element['template'] !== '') {
                        $code[] = [
                            'label' => Craft::t('field-manager', 'Template in “{layout}”', ['layout' => $nested['name'] ?? '']),
                            'code' => $element['template'],
                        ];
                    }
                }
            }
        }

        return $code;
    }

    /**
     * Settles settings that refer to something this site doesn't have, such as an entry type or a volume. An update
     * keeps what the existing field has instead. It's used for the import review as well, so it can't change anything.
     *
     * @param FieldInterface|null $existing The field being updated, or `null` for a new one.
     * @param string[] $warnings Filled with what to tell the person importing.
     */
    public function replaceMissingReferences(array $settings, ?FieldInterface $existing, array &$warnings = []): array
    {
        return $settings;
    }

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
    }

    /**
     * Returns the custom field UIDs referenced by a field layout config.
     */
    public function getLayoutFieldUids(mixed $layoutConfig): array
    {
        $uids = [];

        foreach ((is_array($layoutConfig) ? ($layoutConfig['tabs'] ?? []) : []) as $tab) {
            foreach ((is_array($tab) ? ($tab['elements'] ?? []) : []) as $element) {
                if (is_array($element) && ($element['type'] ?? null) === CustomField::class && is_string($element['fieldUid'] ?? null)) {
                    $uids[] = $element['fieldUid'];
                }
            }
        }

        return $uids;
    }

    /**
     * Prepares an exported layout config for this install: drops event and behaviour keys, gives it new UIDs so the
     * exporting site's are never claimed, points fields at their imported UIDs, and records a warning for
     * fields this site doesn't have.
     *
     * @param FieldLayout|null $existing The layout this one replaces. Its fields keep their UIDs, which content is stored under.
     * @param array $uidMap Filled with the UID each exported one was changed to.
     */
    public function prepareImportedLayout(mixed $layoutConfig, FieldContext $context, string $fieldName, string $layoutName, ?FieldLayout $existing = null, array &$uidMap = []): array
    {
        $layoutConfig = is_array($layoutConfig) ? ComponentHelper::cleanseConfig($layoutConfig) : [];
        $fields = Craft::$app->getFields();
        $missing = 0;

        unset($layoutConfig['id'], $layoutConfig['uid']);

        $kept = $existing ? $this->matchLayoutElements($layoutConfig, $existing, $context) : [];

        foreach ((is_array($layoutConfig['tabs'] ?? null) ? $layoutConfig['tabs'] : []) as $tabKey => $tab) {
            if (!is_array($tab)) {
                unset($layoutConfig['tabs'][$tabKey]);

                continue;
            }

            foreach ((is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $elementKey => $element) {
                if (!is_array($element)) {
                    unset($layoutConfig['tabs'][$tabKey]['elements'][$elementKey]);

                    continue;
                }

                $keptElement = $kept[$tabKey . '.' . $elementKey] ?? null;

                // Craft added this in 5.3, and earlier versions refuse a property they don't know.
                if (property_exists(FieldLayoutElement::class, 'dateAdded')) {
                    $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['dateAdded'] = $keptElement?->dateAdded?->format(DateTimeInterface::ATOM);
                } else {
                    unset($layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['dateAdded']);
                }

                $fieldUid = $element['fieldUid'] ?? null;

                if (($element['type'] ?? null) !== CustomField::class || !is_string($fieldUid)) {
                    continue;
                }

                if (!$fields->getFieldByUid($context->resolveFieldUid($fieldUid))) {
                    $missing++;
                }
            }
        }

        if ($missing) {
            $context->warnings[] = Craft::t('field-manager', '{field}: {count, plural, =1{# field} other{# fields}} in “{layout}” aren’t on this site, so they were left out of its layout. Import those fields first, then import this one again.', [
                'field' => $fieldName,
                'count' => $missing,
                'layout' => $layoutName,
            ]);
        }

        $uidMap += $context->uidMap;

        return $this->replaceLayoutUids($layoutConfig, $uidMap, array_map(static fn(CustomField $element) => $element->uid, $kept));
    }

    /**
     * Finds the fields in an existing layout that an exported one also has, so an update can keep them.
     *
     * @return array<string, CustomField> The existing elements, keyed by the exported element's tab and element keys.
     */
    public function matchLayoutElements(array $layoutConfig, FieldLayout $existing, FieldContext $context): array
    {
        $exported = [];
        $matches = [];

        foreach ((is_array($layoutConfig['tabs'] ?? null) ? $layoutConfig['tabs'] : []) as $tabKey => $tab) {
            foreach ((is_array($tab) && is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $elementKey => $element) {
                if (is_array($element) && ($element['type'] ?? null) === CustomField::class && is_string($element['fieldUid'] ?? null)) {
                    $exported[$tabKey . '.' . $elementKey] = $element;
                }
            }
        }

        $available = [];

        foreach ($existing->getCustomFieldElements() as $element) {
            $available[$element->uid] = $element;
        }

        // A field can be in a layout more than once, so go from the surest match to the least.
        $tests = [
            static fn(array $element, CustomField $candidate) => ($element['uid'] ?? null) === $candidate->uid,
            static fn(array $element, CustomField $candidate) => ($element['handle'] ?? null ?: null) === ($candidate->handle ?: null),
            static fn() => true,
        ];

        foreach ($tests as $test) {
            foreach (array_diff_key($exported, $matches) as $key => $element) {
                foreach ($available as $uid => $candidate) {
                    if ($candidate->getFieldUid() === $context->resolveFieldUid($element['fieldUid']) && $test($element, $candidate)) {
                        $matches[$key] = $candidate;
                        unset($available[$uid]);

                        break;
                    }
                }
            }
        }

        return $matches;
    }

    /**
     * Gives a layout config's tabs, elements and generated fields new UIDs. What refers to them, such as conditions,
     * card attributes and the thumbnail, is changed to match.
     *
     * @param array $uidMap UIDs to change, as old => new. The new UIDs given here are added to it.
     * @param array<string, string> $elementUids UIDs to give certain elements, keyed by tab and element keys.
     */
    public function replaceLayoutUids(array $layoutConfig, array &$uidMap = [], array $elementUids = []): array
    {
        $seen = [];

        $replace = static function(array &$item, ?string $newUid = null) use (&$uidMap, &$seen): void {
            $uid = $item['uid'] ?? null;

            if (self::isUid($uid) && !isset($seen[$uid])) {
                $seen[$uid] = true;
                $uidMap[$uid] = $newUid ?? StringHelper::UUID();
            } else {
                $item['uid'] = $newUid ?? StringHelper::UUID();
            }
        };

        foreach ((is_array($layoutConfig['tabs'] ?? null) ? $layoutConfig['tabs'] : []) as $tabKey => $tab) {
            $replace($layoutConfig['tabs'][$tabKey]);

            foreach ((is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $elementKey => $element) {
                $replace($layoutConfig['tabs'][$tabKey]['elements'][$elementKey], $elementUids[$tabKey . '.' . $elementKey] ?? null);
            }
        }

        foreach ((is_array($layoutConfig['generatedFields'] ?? null) ? $layoutConfig['generatedFields'] : []) as $key => $generatedField) {
            if (is_array($generatedField)) {
                $replace($layoutConfig['generatedFields'][$key]);
            }
        }

        return self::replaceUids($layoutConfig, $uidMap);
    }

    /**
     * Changes UIDs wherever they appear in a config, including inside longer strings such as `fieldInstance:{uid}`.
     */
    public static function replaceUids(array $config, array $uidMap): array
    {
        $uidMap = array_filter($uidMap, static fn($uid) => self::isUid($uid), ARRAY_FILTER_USE_KEY);

        // The replacements go inside JSON strings, so they need escaping as those do.
        $uidMap = array_map(static fn(string $value) => substr(Json::encode($value), 1, -1), $uidMap);

        return $uidMap ? Json::decode(strtr(Json::encode($config), $uidMap)) : $config;
    }

    /**
     * Whether a value looks like a UID. Craft's own check only accepts version 4, which UIDs written by hand in
     * project config needn't be.
     */
    public static function isUid(mixed $value): bool
    {
        return is_string($value) && preg_match('/^[0-9a-z]{8}(-[0-9a-z]{4}){3}-[0-9a-z]{12}$/iD', $value) === 1;
    }

    /**
     * Whether a Craft object template (a title format or an upload path, say) does more than read the
     * element's properties. `{slug}` or `{author.username}` only read; anything else is Twig that runs on the
     * server when the template is rendered.
     */
    public static function isTwigCode(mixed $template): bool
    {
        if (!is_string($template) || !str_contains($template, '{')) {
            return false;
        }

        $remaining = preg_replace('/(?<!\{)\{\s*[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*\s*\}(?!\})/', '', $template);

        return $remaining === null || str_contains($remaining, '{') || str_contains($remaining, '}');
    }

    /**
     * Returns a setting's value for this site. An update that refers to something missing keeps the existing field's
     * value, and a list also gets anything new from the file that is here.
     *
     * @param mixed $value One reference or a list of them, from the file.
     * @param callable $getUid Returns the UID an item refers to, or `null` if it isn't a reference that needs checking.
     * @param callable $isHere Whether this site has something with that UID.
     * @param array<string, bool> $missing Filled with the missing UIDs, as keys.
     */
    protected function resolveReferences(mixed $value, ?FieldInterface $existing, mixed $current, callable $getUid, callable $isHere, array &$missing): mixed
    {
        $items = is_array($value) ? $value : [$value];
        $currentItems = is_array($current) ? $current : [$current];
        $uids = array_filter(array_map($getUid, $items));
        $currentUids = array_filter(array_map($getUid, $currentItems));
        $missingUids = array_filter($uids, static fn(string $uid) => !$isHere($uid));

        // The field here can already refer to the same missing things, which an import doesn't change.
        if (!$missingUids || ($existing && array_values($uids) === array_values($currentUids))) {
            return $value;
        }

        $missing += array_fill_keys($missingUids, true);

        if (!$existing) {
            return $value;
        }

        if (!is_array($value) || !is_array($current)) {
            return $current;
        }

        $new = array_filter(
            array_diff_key($items, $missingUids, array_intersect($uids, $currentUids)),
            static fn(mixed $item) => !in_array($item, $current, true),
        );

        return [...array_values($current), ...array_values($new)];
    }

    /**
     * Returns what to tell the person importing about the things this site doesn't have.
     *
     * @param string[] $missing Such as “2 entry types”.
     */
    protected function getMissingReferencesWarning(array $missing, ?FieldInterface $existing): string
    {
        $params = ['missing' => implode(', ', $missing)];

        return $existing
            ? Craft::t('field-manager', 'The file uses {missing} this site doesn’t have, so an update keeps what the field uses here.', $params)
            : Craft::t('field-manager', 'The file uses {missing} this site doesn’t have. A new field needs others chosen in its settings.', $params);
    }

    /**
     * Copies a field layout with new UIDs for its tabs and elements, so the copy never shares them.
     *
     * @param array $uidMap Filled with the copy's UID for each of the original's.
     */
    public function cloneFieldLayout(FieldLayout $layout, ?string $type, array &$uidMap = []): FieldLayout
    {
        $clone = FieldLayout::createFromConfig($this->replaceLayoutUids($layout->getConfig() ?? [], $uidMap));
        $clone->type = $type;

        return $clone;
    }
}
