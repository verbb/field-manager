<?php

declare(strict_types=1);

use craft\fieldlayoutelements\CustomField;
use craft\fields\conditions\TextFieldConditionRule;
use craft\fields\Entries as EntriesField;
use craft\fields\Number;
use craft\web\CpScreenResponseBehavior;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\ImportPlanItem;
use verbb\fieldmanager\services\Insights;
use verbb\fieldmanager\services\Usage;

/*
 * Tags and settings, imports, layouts and fill rates that went wrong in 4.2.0.
 */

function clearTags(): void
{
    Craft::$app->getPlugins()->savePluginSettings(FieldManager::$plugin, ['fieldTags' => [], 'tags' => [], 'disabledHealthChecks' => []]);
}

function storedSettings(): array
{
    return Craft::$app->getProjectConfig()->get('plugins.field-manager.settings') ?? [];
}

it('keeps the other settings when a tag is added', function() {
    $field = Fixtures::plainText();

    try {
        Craft::$app->getPlugins()->savePluginSettings(FieldManager::$plugin, ['pluginName' => 'Field Tidy', 'disabledHealthChecks' => [Insights::CHECK_HANDLE_STYLE]]);
        FieldManager::$plugin->getTags()->saveFieldTags([$field->uid], ['SEO'], []);
        FieldManager::$plugin->getTags()->createTag('Legacy');

        expect(storedSettings()['pluginName'])->toBe('Field Tidy')
            ->and(storedSettings()['disabledHealthChecks'])->toBe([Insights::CHECK_HANDLE_STYLE])
            ->and(FieldManager::$plugin->getTags()->getFieldTags($field->uid))->toBe(['SEO']);
    } finally {
        Craft::$app->getPlugins()->savePluginSettings(FieldManager::$plugin, ['pluginName' => 'Field Manager']);
        clearTags();
    }
});

it('combines two tags when one is renamed to match the other', function() {
    $tags = FieldManager::$plugin->getTags();
    $first = Fixtures::plainText();
    $second = Fixtures::plainText();

    try {
        $tags->saveFieldTags([$first->uid], ['Seo'], []);
        $tags->saveFieldTags([$second->uid], ['SEO'], []);

        $settings = $tags->prepareTagSettings([['name' => 'SEO', 'original' => 'Seo'], ['name' => 'SEO', 'original' => 'SEO']]);

        expect(array_column($settings['tags'], 'name'))->toBe(['SEO'])
            ->and($settings['fieldTags'][$first->uid])->toBe(['SEO'])
            ->and($settings['fieldTags'][$second->uid])->toBe(['SEO']);
    } finally {
        clearTags();
    }
});

it('asks for another review when a suggested handle has been taken since', function() {
    $field = Fixtures::plainText();
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([$field->id])), true);
    $export[0]['uid'] = \craft\helpers\StringHelper::UUID();
    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($export);
    Fixtures::plainText(['handle' => $plan->items[0]->suggestedHandle]);

    expect($import->applyPlan($plan, [])->error)->not->toBeNull();
});

it('copies a field’s tip and warning into the clone editor', function() {
    $field = Fixtures::plainText(['tip' => 'Keep it short', 'warning' => 'Shown to everyone']);
    $result = CpActionRequest::run('fields/clone', AdminUser::findAdmin(), ['fieldId' => $field->id]);
    $screen = $result['response']->getBehavior(CpScreenResponseBehavior::NAME);
    $html = CpActionRequest::within(AdminUser::findAdmin(), fn() => ($screen->contentHtml)());

    expect($html)->toContain('Keep it short')->toContain('Shown to everyone');
})->skip(fn() => !property_exists(\craft\base\Field::class, 'tip'), 'Craft 5.12 added field tips and warnings.');
