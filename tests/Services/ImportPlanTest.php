<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\CredentialField;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\ImportPlanItem;

/*
 * The 4.2 import engine: compare an export with this install, review a plan, then apply it.
 */

function planFor(array $fieldIds, bool $nested = true): \verbb\fieldmanager\models\ImportPlan
{
    $import = FieldManager::$plugin->getImport();
    $json = json_encode(FieldManager::$plugin->getExport()->export($fieldIds, $nested));

    return $import->createPlan($import->getData($json));
}

/**
 * Deletes fields (Matrix fields first) so the export can be imported as if into another install.
 */
function forgetFields(array $fields): void
{
    $service = Craft::$app->getFields();
    usort($fields, fn($a, $b) => ($b instanceof Matrix) <=> ($a instanceof Matrix));

    foreach ($fields as $field) {
        $service->deleteField($field);
    }

    $service->refreshFields();
}

it('marks a field from this install as unchanged and keeps it by default', function() {
    $field = Fixtures::plainText();
    $item = planFor([$field->id])->items[0];

    expect($item->status)->toBe(ImportPlanItem::STATUS_UNCHANGED)
        ->and($item->matchedBy)->toBe('uid')
        ->and($item->existingFieldId)->toBe($field->id)
        ->and($item->getDefaultAction())->toBe(ImportPlanItem::ACTION_MAP);
});

it('creates a copy of a field this install already has, under a free handle', function() {
    $field = Fixtures::plainText();
    $import = FieldManager::$plugin->getImport();
    $plan = planFor([$field->id]);
    $item = $plan->items[0];

    expect($item->actions)->toContain(ImportPlanItem::ACTION_CREATE)
        ->and($item->suggestedHandle)->not->toBe($field->handle);

    $result = $import->applyPlan($plan, [$item->key => ['action' => ImportPlanItem::ACTION_CREATE, 'name' => 'Copy of ' . $field->name]]);
    Craft::$app->getFields()->refreshFields();
    $copy = Craft::$app->getFields()->getFieldByHandle($item->suggestedHandle);

    expect($result->getIsSuccessful())->toBeTrue()
        ->and($copy?->name)->toBe('Copy of ' . $field->name)
        ->and($copy?->uid)->not->toBe($field->uid)
        ->and(Craft::$app->getFields()->getFieldById($field->id)?->handle)->toBe($field->handle);
});

it('names the settings that differ from the matching field (#14)', function() {
    $field = Fixtures::plainText(['charLimit' => 50, 'instructions' => 'Old']);
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$field->id])));
    $data[0]['settings']['charLimit'] = 80;
    $data[0]['instructions'] = 'New';

    $item = $import->createPlan($data)->items[0];

    expect($item->status)->toBe(ImportPlanItem::STATUS_CHANGED)
        ->and($item->changes)->toContain('charLimit')->toContain('instructions')
        ->and($item->actions)->toContain(ImportPlanItem::ACTION_UPDATE);
});

it('records both values of each changed setting for the plan’s comparison', function() {
    $field = Fixtures::plainText(['charLimit' => 50, 'instructions' => 'Old']);
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$field->id])));
    $data[0]['settings']['charLimit'] = 80;
    $data[0]['instructions'] = 'New';

    $diff = collect($import->createPlan($data)->items[0]->diff)->keyBy('setting');

    expect($diff['charLimit'])->toBe(['setting' => 'charLimit', 'here' => '50', 'file' => '80'])
        ->and($diff['instructions'])->toBe(['setting' => 'instructions', 'here' => 'Old', 'file' => 'New']);
});

it('updates an existing field in place when asked (#14)', function() {
    $field = Fixtures::plainText(['charLimit' => 50]);
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$field->id])));
    $data[0]['settings']['charLimit'] = 80;
    $plan = $import->createPlan($data);

    $result = $import->applyPlan($plan, [$plan->items[0]->key => ['action' => ImportPlanItem::ACTION_UPDATE]]);
    Craft::$app->getFields()->refreshFields();
    $updated = Craft::$app->getFields()->getFieldById($field->id);

    expect($result->getIsSuccessful())->toBeTrue()
        ->and($result->countByAction(ImportPlanItem::ACTION_UPDATE))->toBe(1)
        ->and($updated->uid)->toBe($field->uid)
        ->and($updated->charLimit)->toBe(80);
});

it('treats a different field with the same handle as a conflict and suggests a free handle', function() {
    $existing = Fixtures::plainText(['handle' => 'clash' . Fixtures::suffix()]);
    $import = FieldManager::$plugin->getImport();

    $plan = $import->createPlan([[
        'name' => 'Incoming', 'handle' => $existing->handle, 'type' => PlainText::class, 'settings' => [],
        'uid' => \craft\helpers\StringHelper::UUID(),
    ]]);
    $item = $plan->items[0];

    expect($item->status)->toBe(ImportPlanItem::STATUS_CONFLICT)
        ->and($item->matchedBy)->toBe('handle')
        ->and($item->suggestedHandle)->toBe($existing->handle . '2');

    $result = $import->applyPlan($plan);
    Craft::$app->getFields()->refreshFields();

    expect($result->applied[$item->key]['handle'])->toBe($existing->handle . '2')
        ->and(Craft::$app->getFields()->getFieldById($existing->id)->name)->not->toBe('Incoming');
});

it('blocks fields that cannot be imported', function() {
    $plan = FieldManager::$plugin->getImport()->createPlan([['name' => 'Old', 'handle' => 'old', 'type' => 'PlainText']]);

    expect($plan->items[0]->status)->toBe(ImportPlanItem::STATUS_BLOCKED)
        ->and($plan->items[0]->actions)->toBe([ImportPlanItem::ACTION_SKIP]);
});

it('exports the fields that a Matrix field’s entry types use before the Matrix field', function() {
    $matrix = Fixtures::matrix();
    $export = FieldManager::$plugin->getExport()->export([$matrix->id], true);

    expect($export)->toHaveCount(4)
        ->and(end($export)['handle'])->toBe($matrix->handle)
        ->and(array_column($export, 'uid'))->toContain($matrix->uid);
});

it('imports a Matrix field into another install with its nested fields and layouts (FM-BUG-002, #89)', function() {
    $matrix = Fixtures::matrix();
    $originalLayouts = [];
    foreach ($matrix->getEntryTypes() as $entryType) {
        $originalLayouts[$entryType->name] = array_map(fn($f) => $f->handle, $entryType->getFieldLayout()->getCustomFields());
    }

    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$matrix->id], true)));

    // The other install has neither the Matrix field, its nested fields, nor its entry types.
    $nested = [];
    foreach ($matrix->getEntryTypes() as $entryType) {
        foreach ($entryType->getFieldLayout()->getCustomFields() as $field) {
            $nested[$field->id] = $field;
        }
    }
    $entryTypes = $matrix->getEntryTypes();
    forgetFields([$matrix, ...array_values($nested)]);
    foreach ($entryTypes as $entryType) {
        Craft::$app->getEntries()->deleteEntryType($entryType);
    }

    $plan = $import->createPlan($data);

    expect(array_column(array_map(fn($i) => ['s' => $i->status], $plan->items), 's'))->each->toBe(ImportPlanItem::STATUS_NEW)
        ->and(end($plan->items)->handle)->toBe($matrix->handle);

    $result = $import->applyPlan($plan);
    Craft::$app->getFields()->refreshFields();
    $imported = Craft::$app->getFields()->getFieldByHandle($matrix->handle);

    expect($result->getIsSuccessful())->toBeTrue()
        ->and($result->warnings)->toBe([])
        ->and($imported)->toBeInstanceOf(Matrix::class);

    foreach ($imported->getEntryTypes() as $entryType) {
        expect(array_map(fn($f) => $f->handle, $entryType->getFieldLayout()->getCustomFields()))->toBe($originalLayouts[$entryType->name]);
    }
});

it('carries entry type settings through an export and import', function() {
    $text = Fixtures::plainText();
    $entryType = Fixtures::entryType('Settings Carrier', [$text], ['hasTitleField' => false, 'titleFormat' => '{id}', 'description' => 'Carried']);
    $matrix = Fixtures::field(Matrix::class, ['entryTypes' => [$entryType]]);
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$matrix->id], true)));

    forgetFields([$matrix, $text]);
    Craft::$app->getEntries()->deleteEntryType($entryType);

    $import->applyPlan($import->createPlan($data));
    $copy = Craft::$app->getFields()->getFieldByHandle($matrix->handle)->getEntryTypes()[0];

    expect($copy->hasTitleField)->toBeFalse()
        ->and($copy->titleFormat)->toBe('{id}')
        ->and($copy->description)->toBe('Carried');
});

it('refuses to apply a plan when the fields it relies on have changed', function() {
    $field = Fixtures::plainText(['charLimit' => 10]);
    $import = FieldManager::$plugin->getImport();
    $plan = planFor([$field->id]);

    $field->charLimit = 20;
    Craft::$app->getFields()->saveField($field);

    $result = $import->applyPlan($plan);

    expect($result->error)->toContain('changed after the import was prepared');
});

it('refuses an action the plan does not offer for a field', function() {
    $field = Fixtures::plainText();
    $import = FieldManager::$plugin->getImport();
    $plan = planFor([$field->id]);

    $result = $import->applyPlan($plan, [$plan->items[0]->key => ['action' => ImportPlanItem::ACTION_UPDATE]]);

    expect($result->failed)->toHaveKey($plan->items[0]->key);
});

it('lists nested layout fields that are in the same import as present', function() {
    $matrix = Fixtures::matrix();
    $item = array_values(array_filter(planFor([$matrix->id])->items, fn($i) => $i->type === Matrix::class))[0];
    $rows = array_merge(...array_map(fn($n) => $n['rows'], $item->nested));

    expect(array_column($rows, 'missing'))->each->toBeFalse();
});

it('leaves out settings from a later Craft release, and names the ones that were changed', function() {
    $matrix = Fixtures::matrix();
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([$matrix->id])), true);
    $export[0]['handle'] .= 'New';
    $export[0]['uid'] = \craft\helpers\StringHelper::UUID();
    $export[0]['_fieldManager']['craftVersion'] = '99.0.0';
    $export[0]['settings'] += ['laterSetting' => 'changed', 'laterEmpty' => null];

    foreach ($export[0]['settings']['entryTypes'] as $key => $entryType) {
        $export[0]['settings']['entryTypes'][$key]['uid'] = \craft\helpers\StringHelper::UUID();
        $export[0]['settings']['entryTypes'][$key]['handle'] .= 'New';
        $export[0]['settings']['entryTypes'][$key]['fieldLayout']['laterLayout'] = [];
        $export[0]['settings']['entryTypes'][$key]['fieldLayout']['tabs'][0]['laterTab'] = true;
        $export[0]['settings']['entryTypes'][$key]['fieldLayout']['tabs'][0]['elements'][0]['laterElement'] = 'changed';
    }

    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($export);
    $result = $import->applyPlan($plan);
    Craft::$app->getFields()->refreshFields();
    $created = Craft::$app->getFields()->getFieldByHandle($export[0]['handle']);

    expect($plan->items[0]->warnings)->toHaveCount(1)
        ->and($plan->items[0]->warnings[0])->toEndWith(': laterElement, laterTab, laterSetting.')
        ->and($result->failed)->toBe([])
        ->and($result->warnings)->toHaveCount(1)
        ->and($created->getEntryTypes())->toHaveCount(2)
        ->and($created->getEntryTypes()[0]->getFieldLayout()->getCustomFields())->toHaveCount(2);
});

it('lets a field handler use settings from a later Craft release that the field type doesn’t have', function() {
    $export = [[
        'name' => 'Later handler',
        'handle' => 'laterHandler' . Fixtures::suffix(),
        'type' => \craft\ckeditor\Field::class,
        'uid' => \craft\helpers\StringHelper::UUID(),
        'settings' => ['ckeConfig' => ['uid' => \craft\helpers\StringHelper::UUID(), 'name' => 'Simple', 'toolbar' => ['bold'], 'headingLevels' => [2, 3]]],
        '_fieldManager' => ['formatVersion' => 2, 'craftVersion' => '99.0.0'],
    ]];

    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($export);
    $result = $import->applyPlan($plan);
    Craft::$app->getFields()->refreshFields();
    $created = Craft::$app->getFields()->getFieldByHandle($export[0]['handle']);

    expect($result->failed)->toBe([])
        ->and($plan->items[0]->warnings)->toBe([])
        ->and($created->toolbar)->toBe(['bold'])
        ->and($created->headingLevels)->toBe([2, 3]);
});

it('only leaves settings out of what’s a layout, and names layout elements this Craft doesn’t have', function() {
    $settings = [
        'panels' => [['name' => 'One', 'tabs' => []], ['name' => 'Two', 'colour' => 'red', 'tabs' => [['label' => 'Tab', 'elements' => []]]]],
        'layout' => ['laterLayout' => 'changed', 'tabs' => [['name' => 'Content', 'elements' => [
            ['type' => \craft\fieldlayoutelements\Tip::class, 'tip' => 'Hi'],
            ['type' => 'craft\fieldlayoutelements\LaterElement'],
        ]]]],
        'emptyLayout' => ['laterLayout' => 'changed', 'tabs' => [['name' => 'Content', 'uid' => \craft\helpers\StringHelper::UUID(), 'elements' => []]]],
        'entryTypes' => [['name' => 'Another plugin’s', 'settings' => ['laterSetting' => 'changed']]],
    ];
    $expected = $settings;
    unset($expected['layout']['laterLayout'], $expected['layout']['tabs'][0]['elements'][1], $expected['emptyLayout']['laterLayout']);
    $removed = [];
    $import = FieldManager::$plugin->getImport();
    $handler = FieldManager::$plugin->getFieldHandlers()->getHandler(\craft\fields\PlainText::class);
    $result = (new ReflectionMethod($import, '_removeLaterNestedSettings'))->invokeArgs($import, [\craft\fields\PlainText::class, $handler, $settings, &$removed]);

    expect($result)->toBe($expected)
        ->and(array_keys($removed))->toBe(['LaterElement', 'laterLayout']);
});

it('still refuses unknown settings in a file from this Craft release or an earlier one', function() {
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([Fixtures::plainText()->id])), true);
    $export[0]['handle'] .= 'New';
    $export[0]['uid'] = \craft\helpers\StringHelper::UUID();
    $export[0]['settings']['laterSetting'] = null;

    $import = FieldManager::$plugin->getImport();
    $result = $import->applyPlan($import->createPlan($export));

    expect($result->failed)->toHaveCount(1)
        ->and($result->failed[0])->toHaveCount(1);
});

it('says when a field that can’t be imported is from a later Craft release', function() {
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([Fixtures::plainText()->id])), true);
    $export[0]['handle'] .= 'New';
    $export[0]['uid'] = \craft\helpers\StringHelper::UUID();
    $export[0]['_fieldManager']['craftVersion'] = '99.0.0';
    $export[0]['settings']['initialRows'] = ['later' => 'format'];

    $import = FieldManager::$plugin->getImport();
    $result = $import->applyPlan($import->createPlan($export));

    expect($result->failed[0])->toHaveCount(2)
        ->and($result->failed[0][1])->toContain('99.0.0')->toContain(Craft::$app->getVersion());
});

it('keeps this site’s credentials when an update’s file left them out', function() {
    $register = static function(\craft\events\RegisterComponentTypesEvent $event): void {
        $event->types[] = CredentialField::class;
    };
    \yii\base\Event::on(\craft\services\Fields::class, \craft\services\Fields::EVENT_REGISTER_FIELD_TYPES, $register);

    try {
        $field = Fixtures::field(CredentialField::class, [
            'apiKey' => 'key-here',
            'client_secret' => 'secret-here',
            'service' => ['region' => 'eu', 'password' => 'password-here', 'accounts' => [['name' => 'a', 'token' => 'token-here']], 'servers' => ['new1' => ['name' => 'b', 'token' => 'token-here']]],
        ]);
        $import = FieldManager::$plugin->getImport();
        $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$field->id])));
        $same = $import->createPlan($data)->items[0];
        $data[0]['settings']['service']['region'] = 'us';
        $data[0]['settings']['client_secret'] = '';
        $plan = $import->createPlan($data);
        $result = $import->applyPlan($plan, [$plan->items[0]->key => ['action' => ImportPlanItem::ACTION_UPDATE]]);
        Craft::$app->getFields()->refreshFields();
        $updated = Craft::$app->getFields()->getFieldById($field->id);

        // One in a list isn't kept, as the item can be in another place here, and a value cleared in the file is still cleared.
        expect($same->keptSettings)->toBe(['apiKey', 'client_secret', 'service.password'])
            ->and($plan->items[0]->strippedSettings)->toBe(['apiKey', 'client_secret', 'service.password', 'service.accounts.0.token', 'service.servers.new1.token'])
            ->and($plan->items[0]->keptSettings)->toBe(['apiKey', 'service.password'])
            ->and($result->failed)->toBe([])
            ->and($updated->apiKey)->toBe('key-here')
            ->and($updated->client_secret)->toBeEmpty()
            ->and($updated->service)->toBe(['region' => 'us', 'accounts' => [['name' => 'a']], 'servers' => ['new1' => ['name' => 'b']], 'password' => 'password-here']);
    } finally {
        \yii\base\Event::off(\craft\services\Fields::class, \craft\services\Fields::EVENT_REGISTER_FIELD_TYPES, $register);
    }
});
