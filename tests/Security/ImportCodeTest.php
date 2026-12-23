<?php

declare(strict_types=1);

use craft\ckeditor\Field as CkEditorField;
use craft\fieldlayoutelements\CustomField;
use craft\fieldlayoutelements\Template as TemplateElement;
use craft\fields\Assets;
use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\Fixtures;
use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\ImportPlanItem;

/*
 * An export file can come from another site or another person. Settings that run as code where they're
 * imported (CKEditor config JavaScript and CSS, Twig title formats and upload paths, layout templates) are
 * listed in the import plan, and fields with code are only created or updated once that's confirmed.
 */

function codeImport(array $fieldInfo): array
{
    $import = FieldManager::$plugin->getImport();

    return $import->getData(json_encode([$fieldInfo + ['name' => 'Imported ' . Fixtures::suffix(), 'handle' => 'imported' . Fixtures::suffix(), 'translationMethod' => 'none']]));
}

it('lists CKEditor config JavaScript and CSS in the plan, and only imports them once confirmed', function() {
    $data = codeImport(['type' => CkEditorField::class, 'settings' => ['js' => 'return { foo: fetch("https://example.test/x") }', 'css' => '.ck { color: red }']]);
    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($data);
    $item = $plan->items[0];

    expect($plan->getHasCode())->toBeTrue()
        ->and(array_column($item->code, 'code'))->toContain('return { foo: fetch("https://example.test/x") }')->toContain('.ck { color: red }');

    $refused = $import->applyPlan($plan);

    expect($refused->failed)->toHaveKey($item->key)
        ->and(Craft::$app->getFields()->getFieldByHandle($item->handle))->toBeNull();

    $applied = $import->applyPlan($import->createPlan($data), [], true);
    $field = Craft::$app->getFields()->getFieldByHandle($item->handle);

    expect($applied->getIsSuccessful())->toBeTrue()
        ->and($field)->toBeInstanceOf(CkEditorField::class)
        ->and($field->js)->toContain('example.test');
});

it('lists CKEditor config and CSS file paths in the plan', function() {
    $item = FieldManager::$plugin->getImport()->createPlan(codeImport(['type' => CkEditorField::class, 'settings' => ['jsFile' => '../../.env', 'cssFile' => 'editor.css']]))->items[0];

    expect(array_column($item->code, 'code'))->toBe(['../../.env', 'editor.css']);
});

it('ignores CKEditor’s empty config JavaScript', function() {
    $item = FieldManager::$plugin->getImport()->createPlan(codeImport(['type' => CkEditorField::class, 'settings' => ['js' => 'return {}']]))->items[0];

    expect($item->code)->toBe([]);
});

it('lists Twig in Matrix entry type title and label formats, but not plain property tokens', function() {
    $text = Fixtures::plainText();
    $layout = ['tabs' => [['name' => 'Content', 'elements' => [['type' => CustomField::class, 'fieldUid' => $text->uid]]]]];
    $item = FieldManager::$plugin->getImport()->createPlan(codeImport(['type' => Matrix::class, 'settings' => ['entryTypes' => [
        ['name' => 'Safe', 'handle' => 'safe' . Fixtures::suffix(), 'fieldLayout' => $layout, 'settings' => ['hasTitleField' => false, 'titleFormat' => '{dateCreated} {author.username}']],
        ['name' => 'Twig', 'handle' => 'twig' . Fixtures::suffix(), 'fieldLayout' => $layout, 'settings' => ['hasTitleField' => false, 'titleFormat' => '{{ craft.app.config.general.securityKey }}', 'uiLabelFormat' => '{id ~ craft.app.sites.primarySite.name}']],
    ]]]))->items[0];

    expect(array_column($item->code, 'code'))->toBe(['{{ craft.app.config.general.securityKey }}', '{id ~ craft.app.sites.primarySite.name}']);
});

it('lists Template elements in nested layouts', function() {
    $layout = ['tabs' => [['name' => 'Content', 'elements' => [['type' => TemplateElement::class, 'template' => '_partials/editor-notes']]]]];
    $item = FieldManager::$plugin->getImport()->createPlan(codeImport(['type' => Matrix::class, 'settings' => ['entryTypes' => [
        ['name' => 'Notes', 'handle' => 'notes' . Fixtures::suffix(), 'fieldLayout' => $layout],
    ]]]))->items[0];

    expect(array_column($item->code, 'code'))->toBe(['_partials/editor-notes']);
});

it('lists Twig in Assets upload paths', function() {
    $item = FieldManager::$plugin->getImport()->createPlan(codeImport(['type' => Assets::class, 'settings' => [
        'defaultUploadLocationSubpath' => '{slug}',
        'restrictedLocationSubpath' => '{% set x = craft.app.config.general.securityKey %}{{ x }}',
    ]]))->items[0];

    expect(array_column($item->code, 'code'))->toBe(['{% set x = craft.app.config.general.securityKey %}{{ x }}']);
});

it('imports fields without code as before', function() {
    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan(codeImport(['type' => PlainText::class, 'settings' => ['charLimit' => 10]]));

    expect($plan->getHasCode())->toBeFalse()
        ->and($import->applyPlan($plan)->getIsSuccessful())->toBeTrue();
});

it('keeps an existing field with code without asking', function() {
    $field = Fixtures::field(CkEditorField::class, ['js' => 'return { language: "en" }']);
    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($import->getData(json_encode(FieldManager::$plugin->getExport()->export([$field->id]))));

    expect($plan->items[0]->getDefaultAction())->toBe(ImportPlanItem::ACTION_MAP)
        ->and($import->applyPlan($plan)->getIsSuccessful())->toBeTrue();
});

it('tells object template tokens from Twig', function(string $template, bool $isCode) {
    expect(FieldHandler::isTwigCode($template))->toBe($isCode);
})->with([
    ['{slug}', false],
    ['{ author.username }/{id}', false],
    ['uploads', false],
    ['{{ id }}', true],
    ['{% if true %}x{% endif %}', true],
    ['{id ~ craft.app.config.general.securityKey}', true],
    ['{id|upper}', true],
    ['{slug}}', true],
]);

it('lists a custom translation key format that’s Twig', function() {
    $item = FieldManager::$plugin->getImport()->createPlan(codeImport(['type' => PlainText::class, 'settings' => [], 'translationMethod' => 'custom', 'translationKeyFormat' => '{{ craft.app.sites.currentSite.handle }}']))->items[0];

    expect(array_column($item->code, 'code'))->toBe(['{{ craft.app.sites.currentSite.handle }}']);
});
