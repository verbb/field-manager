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
