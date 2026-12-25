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
use craft\helpers\StringHelper;
use craft\models\FieldLayout;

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
     * Prepares an exported layout config for this install: drops event and behaviour keys, clears UIDs so the
     * exporting site's are never claimed, points fields at their imported UIDs, and records a warning for
     * fields this site doesn't have.
     */
    public function prepareImportedLayout(mixed $layoutConfig, FieldContext $context, string $fieldName, string $layoutName): array
    {
        $layoutConfig = is_array($layoutConfig) ? ComponentHelper::cleanseConfig($layoutConfig) : [];
        $fields = Craft::$app->getFields();
        $missing = 0;

        unset($layoutConfig['id'], $layoutConfig['uid']);

        foreach ((is_array($layoutConfig['tabs'] ?? null) ? $layoutConfig['tabs'] : []) as $tabKey => $tab) {
            if (!is_array($tab)) {
                unset($layoutConfig['tabs'][$tabKey]);

                continue;
            }

            $layoutConfig['tabs'][$tabKey]['uid'] = null;

            foreach ((is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $elementKey => $element) {
                if (!is_array($element)) {
                    unset($layoutConfig['tabs'][$tabKey]['elements'][$elementKey]);

                    continue;
                }

                $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['uid'] = null;

                // Craft added this in 5.3, and earlier versions refuse a property they don't know.
                if (property_exists(FieldLayoutElement::class, 'dateAdded')) {
                    $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['dateAdded'] = null;
                } else {
                    unset($layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['dateAdded']);
                }

                $fieldUid = $element['fieldUid'] ?? null;

                if (($element['type'] ?? null) !== CustomField::class || !is_string($fieldUid)) {
                    continue;
                }

                $targetUid = $context->resolveFieldUid($fieldUid);
                $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['fieldUid'] = $targetUid;

                if (!$fields->getFieldByUid($targetUid)) {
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

        return $layoutConfig;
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
     */
    public function cloneFieldLayout(FieldLayout $layout, ?string $type): FieldLayout
    {
        $tabs = $layout->getConfig()['tabs'] ?? [];

        foreach ($tabs as $tabKey => $tab) {
            $tabs[$tabKey]['uid'] = StringHelper::UUID();

            foreach (($tab['elements'] ?? []) as $elementKey => $element) {
                $tabs[$tabKey]['elements'][$elementKey]['uid'] = StringHelper::UUID();
            }
        }

        $clone = FieldLayout::createFromConfig(['tabs' => $tabs]);
        $clone->type = $type;

        return $clone;
    }
}
