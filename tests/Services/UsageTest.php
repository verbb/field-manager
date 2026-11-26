<?php

declare(strict_types=1);

use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;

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

it('labels fields that are not in any layout on the index', function() {
    $unused = Fixtures::plainText(['name' => 'Lonely Field']);

    $html = Tests\Support\CpRender::template('field-manager/index', [
        'getUnusedFields' => FieldManager::$plugin->getService()->getUnusedFields(),
    ]);

    expect($html)->toContain('Not in any layout')
        ->and($html)->not->toContain('>Unused<');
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

