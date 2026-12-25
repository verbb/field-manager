<?php

declare(strict_types=1);

use craft\fieldlayoutelements\CustomField;
use craft\models\EntryType;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\services\Usage;

/*
 * Characterises the "Unused" badge and the Audit page before both move to Craft's usage data.
 */

it('marks a field with no layout as unused and a field in a layout as used', function() {
    $unused = Fixtures::plainText();
    $used = Fixtures::plainText();
    Fixtures::entryType('Article', [$used]);

    $uids = FieldManager::$plugin->getService()->getUnusedFields();

    expect($uids)->toContain($unused->uid)
        ->and($uids)->not->toContain($used->uid);
});

it('counts a layout once when a field is in it more than once', function() {
    $field = Fixtures::plainText();
    $layout = Fixtures::layout([$field]);
    $second = new CustomField($field, ['handle' => 'second' . Fixtures::suffix()]);
    $tab = $layout->getTabs()[0];
    $tab->setElements([...$tab->getElements(), $second]);
    $layout->setTabs([$tab]);
    $repeated = new EntryType(['name' => 'Repeated', 'handle' => 'repeated' . Fixtures::suffix()]);
    $repeated->setFieldLayout($layout);
    $saved = Craft::$app->getEntries()->saveEntryType($repeated);
    Fixtures::entryType('Single', [$field]);
    $usages = FieldManager::$plugin->getUsage()->getFieldUsages()[$field->uid];

    expect($saved)->toBeTrue()
        ->and($usages)->toHaveCount(3)
        ->and(Usage::countLayouts($usages))->toBe(2)
        ->and(Usage::countLayouts([...$usages, ['owner' => 'From a plugin', 'layoutId' => null], ['owner' => 'Another', 'layoutId' => null]]))->toBe(4);
});

it('counts fields nested in Matrix entry types as used', function() {
    $matrix = Fixtures::matrix();
    $uids = FieldManager::$plugin->getService()->getUnusedFields();

    foreach ($matrix->getEntryTypes() as $entryType) {
        foreach ($entryType->getFieldLayout()->getCustomFields() as $nested) {
            expect($uids)->not->toContain($nested->uid);
        }
    }
});

it('does not count a field in a soft-deleted layout as used (FM-BUG-005)', function() {
    $field = Fixtures::plainText();
    $layout = Fixtures::layout([$field]);
    Craft::$app->getFields()->saveLayout($layout);
    Craft::$app->getFields()->deleteLayoutById($layout->id);

    expect(FieldManager::$plugin->getService()->getUnusedFields())->toContain($field->uid);
});

it('counts fields used only inside a Vizy block type as used (#104)', function() {
    $field = Fixtures::plainText();
    $blockTypes = \verbb\vizy\Vizy::$plugin->getBlockTypes();
    $blockType = new \verbb\vizy\models\BlockType(['name' => 'Callout', 'handle' => 'callout' . Fixtures::suffix()]);
    $blockType->setFieldLayout(Fixtures::layout([$field], \verbb\vizy\elements\Block::class));

    expect($blockTypes->saveBlockType($blockType))->toBeTrue();

    try {
        expect(FieldManager::$plugin->getService()->getUnusedFields())->not->toContain($field->uid);
    } finally {
        $blockTypes->deleteBlockType($blockType, true);
    }
});

it('lists entry types on the Audit page with Craft 5 edit URLs', function() {
    $field = Fixtures::plainText();
    $entryType = Fixtures::entryType('Audited', [$field]);

    $info = FieldManager::$plugin->getAudit()->getElementInfo();
    $names = array_column($info['Entry Types'] ?? [], 'name');
    $row = $info['Entry Types'][array_search('Audited', $names, true)] ?? null;

    expect($names)->toContain('Audited')
        ->and($row['url'])->toEndWith('settings/entry-types/' . $entryType->id);
});

