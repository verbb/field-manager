<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\CpRender;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;

function tableRows(bool $allowAdminChanges = true): array
{
    $result = CpActionRequest::run('base/fields-table-data', AdminUser::findAdmin(), [], allowAdminChanges: $allowAdminChanges);

    expect($result['exception'])->toBeNull();

    $rows = [];
    foreach ($result['response']->data['rows'] as $row) {
        $rows[$row['handle']] = $row;
    }

    return $rows;
}

it('lists every field with its usage for the Fields table', function() {
    $unused = Fixtures::plainText();
    $used = Fixtures::plainText();
    Fixtures::entryType('Table Owner', [$used]);

    $rows = tableRows();

    expect($rows[$unused->handle]['usedBy'])->toBe(0)
        ->and($rows[$used->handle]['usedBy'])->toBe(1)
        ->and($rows[$used->handle]['owners'])->toBe(['Table Owner'])
        ->and($rows[$used->handle]['editUrl'])->toEndWith('settings/fields/edit/' . $used->id);
});

it('counts the fields that Matrix entry types use for the Fields table (#105)', function() {
    $matrix = Fixtures::matrix();

    expect(tableRows()[$matrix->handle]['nested'])->toBe(3)
        ->and(tableRows()[$matrix->handle]['isMatrix'])->toBeTrue();
});

it('counts layouts where a field is renamed', function() {
    $field = Fixtures::plainText();
    $layout = Fixtures::layout([$field]);
    $layout->getTabs()[0]->getElements()[0]->label = 'Renamed here';
    $entryType = new \craft\models\EntryType(['name' => 'Renamer', 'handle' => 'renamer' . Fixtures::suffix()]);
    $entryType->setFieldLayout($layout);
    Craft::$app->getEntries()->saveEntryType($entryType);

    expect(tableRows()[$field->handle]['renamedInstances'])->toBe(1);
});

it('serves the Fields table where admin changes are off', function() {
    $field = Fixtures::plainText();

    expect(tableRows(allowAdminChanges: false))->toHaveKey($field->handle);
});

it('mounts the Fields table for admins who can make changes', function() {
    Fixtures::plainText();

    $result = CpActionRequest::run('base/index', AdminUser::findAdmin());
    $html = CpRender::template('field-manager/index', CpActionRequest::templateVariables($result['response']));

    expect($html)->toContain('data-field-manager-fields')
        ->and($html)->toContain('data-can-make-changes="1"');
});

it('clones a Matrix field sharing its entry types when asked (FM-FEAT-001, #106)', function() {
    $origin = Fixtures::matrix();
    $handle = 'shared' . Fixtures::suffix();
    $before = count(Craft::$app->getEntries()->getAllEntryTypes());

    $result = CpActionRequest::run('base/clone-field', AdminUser::findAdmin(), [
        'fieldId' => $origin->id, 'type' => Matrix::class, 'name' => 'Shared', 'handle' => $handle, 'reuseEntryTypes' => 1,
    ]);

    Craft::$app->getFields()->refreshFields();
    $clone = Craft::$app->getFields()->getFieldByHandle($handle);

    expect($result['exception'])->toBeNull()
        ->and(array_map(fn($t) => $t->id, $clone->getEntryTypes()))->toBe(array_map(fn($t) => $t->id, $origin->getEntryTypes()))
        ->and(count(Craft::$app->getEntries()->getAllEntryTypes()))->toBe($before);
});

it('saves the submitted settings as a new field from Craft’s field screen', function() {
    $origin = Fixtures::plainText(['name' => 'Summary', 'charLimit' => 40, 'translationMethod' => 'site']);

    // Craft's field form namespaces settings by Html::id() of the type.
    $result = CpActionRequest::run('base/save-as-new-field', AdminUser::findAdmin(), [
        'fieldId' => $origin->id,
        'type' => PlainText::class,
        'name' => $origin->name,
        'handle' => $origin->handle,
        'translationMethod' => 'site',
        'types' => [\craft\helpers\Html::id(PlainText::class) => ['charLimit' => 60, 'multiline' => false]],
    ]);

    Craft::$app->getFields()->refreshFields();
    $copy = Craft::$app->getFields()->getFieldByHandle($origin->handle . 'Copy');

    expect($result['exception'])->toBeNull()
        ->and($copy)->toBeInstanceOf(PlainText::class)
        ->and($copy->name)->toBe('Summary Copy')
        ->and($copy->charLimit)->toBe(60)
        ->and(Craft::$app->getFields()->getFieldById($origin->id)->charLimit)->toBe(40);
});

it('adds “Save as a new field” to Craft’s field edit screen for admins', function() {
    $field = Fixtures::plainText();

    $response = CpActionRequest::within(AdminUser::findAdmin(), function(\craft\web\Request $request) use ($field) {
        $request->setBodyParams([$request->csrfParam => $request->getCsrfToken()]);
        $controller = new \craft\controllers\FieldsController('fields', Craft::$app);

        return $controller->runAction('edit-field', ['fieldId' => $field->id]);
    });

    $behavior = $response->getBehavior(\craft\web\CpScreenResponseBehavior::NAME);
    $labels = array_column(is_array($behavior->altActions) ? $behavior->altActions : [], 'action', 'label');

    expect($labels)->toHaveKey('Save as a new field')
        ->and($labels['Save as a new field'])->toBe('field-manager/base/save-as-new-field');
});
