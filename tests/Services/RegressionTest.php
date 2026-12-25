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

it('asks for another review when a suggested handle has been taken since', function() {
    $field = Fixtures::plainText();
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([$field->id])), true);
    $export[0]['uid'] = \craft\helpers\StringHelper::UUID();
    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($export);
    Fixtures::plainText(['handle' => $plan->items[0]->suggestedHandle]);

    expect($import->applyPlan($plan, [])->error)->not->toBeNull();
});
