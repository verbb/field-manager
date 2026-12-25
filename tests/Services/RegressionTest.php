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

it('works out renames from the tags the settings page listed, and keeps ones added since', function() {
    $tags = FieldManager::$plugin->getTags();
    $first = Fixtures::plainText();
    $second = Fixtures::plainText();

    try {
        $tags->saveFieldTags([$first->uid], ['Two'], []);
        $tags->saveFieldTags([$second->uid], ['Added'], []);

        // The page was opened when One and Two were listed. One has been deleted since, and Added is new.
        $settings = $tags->prepareTagSettings([['name' => 'One', 'original' => 'One'], ['name' => 'Two', 'original' => 'Two']], ['One', 'Two']);

        expect(array_column($settings['tags'], 'name'))->toBe(['One', 'Two', 'Added'])
            ->and($settings['fieldTags'][$first->uid])->toBe(['Two'])
            ->and($settings['fieldTags'][$second->uid])->toBe(['Added']);
    } finally {
        clearTags();
    }
});

it('doesn’t read a hidden label as a name', function() {
    expect(Usage::getVisibleLabel('__blank__'))->toBeNull()
        ->and(Usage::getVisibleLabel(''))->toBeNull()
        ->and(Usage::getVisibleLabel('Summary'))->toBe('Summary');

    $field = Fixtures::plainText(['name' => 'Hidden Name']);
    $entryType = Fixtures::entryType('Hidden Label', [$field]);
    $layout = $entryType->getFieldLayout();
    $layout->getCustomFieldElements()[0]->label = '__blank__';
    Craft::$app->getEntries()->saveEntryType($entryType);

    $listed = array_values(array_filter(FieldManager::$plugin->getUsage()->getLayouts(), static fn(array $item) => $item['uid'] === $layout->uid))[0];
    $labels = array_column(array_filter($listed['tabs'][0]['fields'], static fn(array $item) => !$item['native']), 'label');

    expect($labels)->toBe(['Hidden Name']);
});

it('imports a Matrix field listed before the fields it uses', function() {
    $matrix = Fixtures::matrix();
    $nested = $matrix->getEntryTypes()[0]->getFieldLayout()->getCustomFields();
    $export = FieldManager::$plugin->getExport()->export([$matrix->id, ...array_column($nested, 'id')], false);
    usort($export, static fn(array $a, array $b) => ($b['type'] === $matrix::class) <=> ($a['type'] === $matrix::class));

    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($import->getData(json_encode($export)));
    $result = $import->applyPlan($plan, []);

    expect($export[0]['type'])->toBe($matrix::class)
        ->and($result->error)->toBeNull();
});

it('suggests a handle that no other field in the file uses', function() {
    $field = Fixtures::plainText();
    $export = FieldManager::$plugin->getExport()->export([$field->id]);
    $export[0]['uid'] = \craft\helpers\StringHelper::UUID();
    $export[] = ['uid' => \craft\helpers\StringHelper::UUID(), 'handle' => $field->handle . '2'] + $export[0];

    $import = FieldManager::$plugin->getImport();
    $item = $import->createPlan($import->getData(json_encode($export)))->items[0];

    expect($item->status)->toBe(ImportPlanItem::STATUS_CONFLICT)
        ->and($item->suggestedHandle)->not->toBe($field->handle . '2');
});

it('moves conditions to the new field when a field is replaced in layouts', function() {
    $old = Fixtures::plainText();
    $new = Fixtures::plainText();
    $dependent = Fixtures::plainText();
    $entryType = Fixtures::entryType('Conditional', [$old, $dependent]);
    [$oldElement, $dependentElement] = $entryType->getFieldLayout()->getCustomFieldElements();

    $condition = \craft\elements\Entry::createCondition();
    $condition->fieldLayouts = [$entryType->getFieldLayout()];
    $condition->addConditionRule(Craft::$app->getConditions()->createConditionRule([
        'class' => TextFieldConditionRule::class,
        'fieldUid' => $old->uid,
        'layoutElementUid' => $oldElement->uid,
        'operator' => '=',
        'value' => 'show',
    ]));
    $dependentElement->setElementCondition($condition);
    Craft::$app->getEntries()->saveEntryType($entryType);

    FieldManager::$plugin->getCloning()->replaceFieldInLayouts($old, $new);
    $config = json_encode(Craft::$app->getProjectConfig()->get("entryTypes.$entryType->uid"));

    expect($config)->toContain('TextFieldConditionRule')->toContain($new->uid)->not->toContain($old->uid);
});

it('counts a field used twice in a layout by either use', function() {
    $field = Fixtures::field(Number::class);
    $entryType = Fixtures::entryType('Used Twice', [$field]);
    $layout = $entryType->getFieldLayout();
    $tab = $layout->getTabs()[0];
    $second = new CustomField($field, ['handle' => 'second' . Fixtures::suffix()]);
    $tab->setElements([...$tab->getElements(), $second]);
    $layout->setTabs([$tab]);
    $saved = Craft::$app->getEntries()->saveEntryType($entryType);
    Fixtures::entry(Fixtures::section($entryType), [$field->handle => 5]);

    $rate = FieldManager::$plugin->getInsights()->calculateFillRates()['fields'][$field->uid];

    expect($saved)->toBeTrue()
        ->and([$rate['filled'], $rate['total']])->toBe([1, 1]);
});

it('leaves out relations on elements that no longer have the field', function() {
    $target = Fixtures::entry(Fixtures::section(Fixtures::entryType('Target', [Fixtures::plainText()])));
    $field = Fixtures::field(EntriesField::class);
    $entryType = Fixtures::entryType('Had Relation', [$field]);
    Fixtures::entry(Fixtures::section($entryType), [$field->handle => [$target->id]]);

    $entryType->setFieldLayout(Fixtures::layout([Fixtures::plainText()]));
    Craft::$app->getEntries()->saveEntryType($entryType);
    Fixtures::entry(Fixtures::section(Fixtures::entryType('Has Relation', [$field])));

    $rate = FieldManager::$plugin->getInsights()->calculateFillRates()['fields'][$field->uid];

    expect([$rate['filled'], $rate['total']])->toBe([0, 1]);
});

it('finds the fields that a failed import already created when it’s tried again', function() {
    $text = Fixtures::plainText();
    $matrix = Fixtures::field(\craft\fields\Matrix::class, ['entryTypes' => [Fixtures::entryType('Retried', [$text])]]);
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([$matrix->id], true)), true);
    $new = [];

    foreach ($export as $i => $fieldInfo) {
        $new[$fieldInfo['uid']] = \craft\helpers\StringHelper::UUID();
        $export[$i]['handle'] .= 'New';
    }

    foreach ($export[1]['settings']['entryTypes'] as $entryType) {
        $new[$entryType['uid']] = \craft\helpers\StringHelper::UUID();
    }

    $export = json_decode(strtr(json_encode($export), $new), true);
    $import = FieldManager::$plugin->getImport();
    [$textItem, $matrixItem] = $import->createPlan($export)->items;
    $first = $import->applyPlan($import->createPlan($export), [$textItem->key => ['action' => 'create', 'handle' => 'title']]);
    $created = [$matrixItem->key => Craft::$app->getFields()->getFieldById($first->applied[$matrixItem->key]['fieldId'])->uid];
    $retry = $import->createPlan($export, $created);
    $second = $import->applyPlan($retry, []);

    expect(array_keys($first->failed))->toBe([$textItem->key])
        ->and($retry->items[1]->getDefaultAction())->toBe(ImportPlanItem::ACTION_MAP)
        ->and($retry->items[1]->actions)->not->toContain(ImportPlanItem::ACTION_SKIP)
        ->and($second->applied[$matrixItem->key]['action'])->toBe(ImportPlanItem::ACTION_MAP)
        ->and(implode(' ', $second->warnings))->toContain($second->applied[$textItem->key]['name']);
});

it('replaces a Money field that a condition checks', function() {
    $old = Fixtures::field(\craft\fields\Money::class);
    $new = Fixtures::field(\craft\fields\Money::class);
    $dependent = Fixtures::plainText();
    $entryType = Fixtures::entryType('Priced', [$old, $dependent]);
    [$oldElement, $dependentElement] = $entryType->getFieldLayout()->getCustomFieldElements();

    $condition = \craft\elements\Entry::createCondition();
    $condition->fieldLayouts = [$entryType->getFieldLayout()];
    $condition->addConditionRule($condition->createConditionRule([
        'class' => \craft\fields\conditions\MoneyFieldConditionRule::class,
        'fieldUid' => $old->uid,
        'layoutElementUid' => $oldElement->uid,
        'operator' => '>',
        'value' => '10',
    ]));
    $dependentElement->setElementCondition($condition);
    Craft::$app->getEntries()->saveEntryType($entryType);

    // As in a new request, where the condition hasn't been built yet.
    Craft::$app->getEntries()->refreshEntryTypes();
    Craft::$app->set('fields', \craft\services\Fields::class);
    $result = FieldManager::$plugin->getCloning()->replaceFieldInLayouts(Craft::$app->getFields()->getFieldById($old->id), Craft::$app->getFields()->getFieldById($new->id));

    expect($result['replaced'])->toBe(1)
        ->and(json_encode(Craft::$app->getProjectConfig()->get("entryTypes.$entryType->uid")))->toContain('MoneyFieldConditionRule')->toContain($new->uid)->not->toContain($old->uid);
});

it('imports two Matrix fields that use each other', function() {
    $first = Fixtures::field(\craft\fields\Matrix::class, ['entryTypes' => [Fixtures::entryType('First Block', [Fixtures::plainText()])]]);
    $second = Fixtures::field(\craft\fields\Matrix::class, ['entryTypes' => [Fixtures::entryType('Second Block', [$first])]]);
    $entryType = Craft::$app->getEntries()->getEntryTypeById($first->getEntryTypes()[0]->id);
    $entryType->setFieldLayout(Fixtures::layout([$second]));
    Craft::$app->getEntries()->saveEntryType($entryType);
    Craft::$app->getFields()->refreshFields();
    $import = FieldManager::$plugin->getImport();
    $export = json_decode(json_encode(FieldManager::$plugin->getExport()->export([$first->id, $second->id])), true);

    expect($import->applyPlan($import->createPlan($export), [])->error)->toBeNull()
        ->and($import->applyPlan($import->createPlan(array_reverse($export)), [])->error)->toBeNull();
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

it('leaves out content in a Neo block left over from an edit', function() {
    $text = Fixtures::plainText();
    $matrix = Fixtures::field(\craft\fields\Matrix::class, ['entryTypes' => [$inner = Fixtures::entryType('In Neo', [$text])]]);
    $layout = Fixtures::layout([$matrix], \benf\neo\elements\Block::class);
    Craft::$app->getFields()->saveLayout($layout);
    $neo = Fixtures::field(\benf\neo\Field::class, ['blockTypes' => ['new1' => [
        'name' => 'Holder', 'handle' => 'holder', 'sortOrder' => 1, 'minBlocks' => 0, 'maxBlocks' => 0,
        'fieldLayoutId' => $layout->id, 'childBlocks' => null, 'topLevel' => true,
    ]]]);
    // As in a new request, as Neo keeps the block types it saved in memory without their IDs.
    \benf\neo\helpers\Memoize::$blockTypesByFieldId = [];
    Craft::$app->getFields()->refreshFields();
    $neo = Craft::$app->getFields()->getFieldById($neo->id);
    $section = Fixtures::section(Fixtures::entryType('Neo Owner', [$neo]));
    $entry = Fixtures::entry($section, [$neo->handle => ['new1' => ['type' => 'holder', 'level' => 1, 'enabled' => true, 'fields' => [
        $matrix->handle => ['new1' => ['type' => $inner->handle, 'enabled' => true, 'fields' => [$text->handle => 'Inside']]],
    ]]]]);
    $count = static fn() => FieldManager::$plugin->getInsights()->calculateFillRates()['fields'][$text->uid]['total'];
    $before = $count();

    // Neo leaves the draft's copy of an edited block without an owner.
    Craft::$app->getDb()->createCommand()->delete(\craft\db\Table::ELEMENTS_OWNERS, ['ownerId' => $entry->id])->execute();

    expect($before)->toBe(1)
        ->and($count())->toBe(0);
});

it('copies a field’s tip and warning into the clone editor', function() {
    $field = Fixtures::plainText(['tip' => 'Keep it short', 'warning' => 'Shown to everyone']);
    $result = CpActionRequest::run('fields/clone', AdminUser::findAdmin(), ['fieldId' => $field->id]);
    $screen = $result['response']->getBehavior(CpScreenResponseBehavior::NAME);
    $html = CpActionRequest::within(AdminUser::findAdmin(), fn() => ($screen->contentHtml)());

    expect($html)->toContain('Keep it short')->toContain('Shown to everyone');
})->skip(fn() => !property_exists(\craft\base\Field::class, 'tip'), 'Craft 5.12 added field tips and warnings.');
