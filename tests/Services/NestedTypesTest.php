<?php

declare(strict_types=1);

use craft\elements\ContentBlock as ContentBlockElement;
use craft\fields\ContentBlock;
use craft\fields\Matrix;
use craft\helpers\StringHelper;
use craft\models\EntryType;
use craft\models\FieldLayout;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\ImportPlanItem;

/*
 * Updating, comparing and cloning fields that hold entry types, block types or a layout of their own.
 */

function exportOf(\craft\base\FieldInterface $field): array
{
    return json_decode(json_encode(FieldManager::$plugin->getExport()->export([$field->id])), true);
}

/**
 * A Neo field's block types as the next request reads them, as Neo keeps the ones it saved in memory.
 */
function savedBlockTypes(int $fieldId): array
{
    \benf\neo\helpers\Memoize::$blockTypesByFieldId = [];
    \benf\neo\helpers\Memoize::$blockTypeGroupsByFieldId = [];
    Craft::$app->getFields()->refreshFields();

    return \benf\neo\Plugin::$plugin->blockTypes->getByFieldId($fieldId);
}

/**
 * Gives every UID in an export a new value, apart from those of the given fields, as a file from another project has.
 */
function fromAnotherProject(array $export, array $fields = []): array
{
    $uids = [];

    foreach ($fields as $field) {
        $uids[$field->uid] = $field->uid;
    }

    return json_decode(preg_replace_callback(
        '/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/',
        static function(array $match) use (&$uids): string {
            return $uids[$match[0]] ??= StringHelper::UUID();
        },
        json_encode($export),
    ), true);
}

function applyTo(array $export, string $action): \verbb\fieldmanager\models\ImportResult
{
    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($export);
    $result = $import->applyPlan($plan, [$plan->items[0]->key => ['action' => $action]]);
    Craft::$app->getFields()->refreshFields();

    return $result;
}

function entryTypeIds(Matrix $field): array
{
    return array_map(static fn($entryType) => $entryType->id, $field->getEntryTypes());
}

it('updates a Neo field and keeps its block types and the fields in them', function() {
    $neo = Fixtures::neo();
    $before = savedBlockTypes($neo->id);
    $export = fromAnotherProject(exportOf(Craft::$app->getFields()->getFieldById($neo->id)), Craft::$app->getFields()->getAllFields(false));
    $export[0]['instructions'] = 'From the file';
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $field = Craft::$app->getFields()->getFieldById($neo->id);
    $after = savedBlockTypes($neo->id);
    $elementUids = static fn($blockType) => array_map(static fn($element) => $element->uid, $blockType->getFieldLayout()->getCustomFieldElements());

    expect($result->getIsSuccessful())->toBeTrue()
        ->and($field->instructions)->toBe('From the file')
        ->and(array_map(static fn($blockType) => $blockType->id, $after))->toBe(array_map(static fn($blockType) => $blockType->id, $before))
        ->and(array_map($elementUids, $after))->toBe(array_map($elementUids, $before));
});

it('imports Neo groups without taking them from another field', function() {
    $other = Fixtures::neo(['groups' => ['new1' => ['name' => 'Layout', 'sortOrder' => 3, 'alwaysShowDropdown' => null]]]);
    $takenId = (new \craft\db\Query())->select('id')->from('{{%neoblocktypegroups}}')->where(['fieldId' => $other->id])->scalar();
    $neo = Fixtures::neo();
    $export = exportOf($neo);
    // Neo reads a numeric key as the ID of a group it already has.
    $export[0]['settings']['groups'] = [
        $takenId => ['name' => 'Text', 'sortOrder' => 1, 'alwaysShowDropdown' => null],
        $takenId + 1 => ['name' => 'Media', 'sortOrder' => 2, 'alwaysShowDropdown' => null],
    ];
    $existing = (new \craft\db\Query())->select(['id', 'fieldId', 'name'])->from('{{%neoblocktypegroups}}')->all();
    $export[0]['handle'] .= 'Grouped';
    $export[0]['uid'] = StringHelper::UUID();
    $result = applyTo($export, ImportPlanItem::ACTION_CREATE);
    $field = Craft::$app->getFields()->getFieldByHandle($export[0]['handle']);

    expect($takenId)->not->toBeFalse()
        ->and($result->getIsSuccessful())->toBeTrue()
        ->and(array_map(static fn($group) => $group->name, \benf\neo\Plugin::$plugin->blockTypes->getGroupsByFieldId($field->id)))->toBe(['Text', 'Media'])
        ->and((new \craft\db\Query())->select(['id', 'fieldId', 'name'])->from('{{%neoblocktypegroups}}')->where(['id' => array_column($existing, 'id')])->all())->toBe($existing);
});

it('updates a Matrix field from another project and keeps its entry types', function() {
    $matrix = Fixtures::matrix();
    $export = fromAnotherProject(exportOf($matrix), Craft::$app->getFields()->getAllFields(false));
    $export[0]['instructions'] = 'From the file';
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);

    expect($result->getIsSuccessful())->toBeTrue()
        ->and(entryTypeIds(Craft::$app->getFields()->getFieldById($matrix->id)))->toBe(entryTypeIds($matrix));
});

it('imports an entry type once when two fields share it', function() {
    $matrix = Fixtures::matrix();
    $export = fromAnotherProject(exportOf($matrix), Craft::$app->getFields()->getAllFields(false));
    $second = $export[0];
    $export[0]['uid'] = StringHelper::UUID();
    $second['uid'] = StringHelper::UUID();
    $export[0]['handle'] = 'sharedOne' . Fixtures::suffix();
    $second['handle'] = 'sharedTwo' . Fixtures::suffix();
    $result = applyTo([$export[0], $second], ImportPlanItem::ACTION_CREATE);
    $fields = Craft::$app->getFields();

    expect($result->getIsSuccessful())->toBeTrue()
        ->and(entryTypeIds($fields->getFieldByHandle($second['handle'])))->toBe(entryTypeIds($fields->getFieldByHandle($export[0]['handle'])))
        ->and(entryTypeIds($fields->getFieldByHandle($second['handle'])))->not->toBe(entryTypeIds($matrix));
});

it('says a field is different when the file has other entry types', function() {
    $matrix = Fixtures::matrix();
    $export = exportOf($matrix);
    $same = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    array_pop($export[0]['settings']['entryTypes']);
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];

    expect($same->status)->toBe(ImportPlanItem::STATUS_UNCHANGED)
        ->and($same->keptEntryTypes)->toBe([])
        ->and($item->status)->toBe(ImportPlanItem::STATUS_CHANGED)
        ->and($item->changes)->toBe(['entryTypes'])
        ->and($item->actions)->toContain(ImportPlanItem::ACTION_UPDATE);
});

it('names entry types whose layout differs, which an update leaves alone', function() {
    $matrix = Fixtures::matrix();
    $export = exportOf($matrix);
    $export[0]['settings']['entryTypes'][0]['fieldLayout']['tabs'][0]['elements'] = [];
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];

    expect($item->status)->toBe(ImportPlanItem::STATUS_UNCHANGED)
        ->and($item->keptEntryTypes)->toBe([$matrix->getEntryTypes()[0]->name]);
});

it('keeps the names a Matrix field gives its entry types, in a shared clone and an update', function() {
    $entryType = Fixtures::entryType('Text Block', [Fixtures::plainText()]);
    $matrix = Fixtures::field(Matrix::class, ['entryTypes' => [['id' => $entryType->id, 'name' => 'Intro', 'handle' => 'intro']]]);
    $clone = Craft::$app->getFields()->createField([
        'type' => Matrix::class,
        'name' => 'Shared',
        'handle' => 'shared' . Fixtures::suffix(),
        'settings' => $matrix->getSettings(),
    ]);

    expect(FieldManager::$plugin->getCloning()->cloneField($clone, $matrix, true))->toBeTrue()
        ->and($clone->getEntryTypes()[0]->handle)->toBe('intro')
        ->and($clone->getEntryTypes()[0]->id)->toBe($entryType->id);

    $export = exportOf($matrix);
    $export[0]['instructions'] = 'Changed';
    applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($matrix->id);

    expect($updated->instructions)->toBe('Changed')
        ->and($updated->getEntryTypes()[0]->name)->toBe('Intro')
        ->and($updated->getEntryTypes()[0]->handle)->toBe('intro');
})->skip(fn() => !property_exists(EntryType::class, 'original'), 'Craft 5.6 added per-field entry type names.');

it('clones the entry types chosen in the editor', function() {
    $matrix = Fixtures::matrix();
    $chosen = array_slice(entryTypeIds($matrix), 1);
    $clone = Craft::$app->getFields()->createField([
        'type' => Matrix::class,
        'name' => 'Chosen',
        'handle' => 'chosen' . Fixtures::suffix(),
        'settings' => ['entryTypes' => $chosen],
    ]);

    expect(FieldManager::$plugin->getCloning()->cloneField($clone, $matrix, true, true))->toBeTrue()
        ->and(entryTypeIds($clone))->toBe($chosen);
});

it('gives a cloned Content Block field its own layout', function() {
    $text = Fixtures::plainText();
    $layout = Fixtures::layout([$text], ContentBlockElement::class);
    $layout->uid = StringHelper::UUID();
    $origin = Fixtures::field(ContentBlock::class, ['fieldLayouts' => [$layout->uid => $layout->getConfig()]]);
    $clone = Craft::$app->getFields()->createField([
        'type' => ContentBlock::class,
        'name' => 'Block Copy',
        'handle' => 'blockCopy' . Fixtures::suffix(),
        'settings' => $origin->getSettings(),
    ]);

    expect(FieldManager::$plugin->getCloning()->cloneField($clone, $origin))->toBeTrue()
        ->and($clone->getFieldLayout()->uid)->not->toBe($origin->getFieldLayout()->uid)
        ->and($clone->getFieldLayout()->getCustomFieldElements()[0]->uid)->not->toBe($origin->getFieldLayout()->getCustomFieldElements()[0]->uid)
        ->and($clone->getFieldLayout()->getCustomFieldElements()[0]->getFieldUid())->toBe($text->uid);
})->skip(fn() => !class_exists(ContentBlock::class), 'Craft 5.8 added Content Block fields.');

it('keeps card settings and conditions pointing at a copied entry type’s own fields', function() {
    $text = Fixtures::plainText();
    $source = Fixtures::entryType('Card', [$text]);
    $config = $source->getFieldLayout()->getConfig();
    $elementUid = $source->getFieldLayout()->getCustomFieldElements()[0]->uid;
    $config['cardView'] = ["layoutElement:$elementUid"];
    $layout = FieldLayout::createFromConfig($config);
    $layout->type = $source->getFieldLayout()->type;
    $copy = (new class () extends \verbb\fieldmanager\base\FieldHandler {
        public static function fieldType(): string
        {
            return '';
        }
    })->cloneFieldLayout($layout, $layout->type);
    $copiedUid = $copy->getCustomFieldElements()[0]->uid;

    expect($copiedUid)->not->toBe($elementUid)
        ->and($copy->getCardView())->toBe(["layoutElement:$copiedUid"]);
})->skip(fn() => !method_exists(FieldLayout::class, 'getCardView'), 'Craft 5.5 added card layouts.');

it('keeps a Neo field’s block types that aren’t in the file', function() {
    $neo = Fixtures::neo();
    $before = array_map(static fn($blockType) => $blockType->id, savedBlockTypes($neo->id));
    $export = exportOf(Craft::$app->getFields()->getFieldById($neo->id));
    $export[0]['instructions'] = 'From the file';
    $dropped = array_pop($export[0]['settings']['blockTypes']);
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);

    expect($before)->not->toContain(0)
        ->and($item->changes)->toBe(['instructions'])
        ->and($item->keptBlockTypes)->toBe([$dropped['name']])
        ->and($result->getIsSuccessful())->toBeTrue()
        ->and(array_map(static fn($blockType) => $blockType->id, savedBlockTypes($neo->id)))->toBe($before);
});

it('finds the entry types an earlier import had to number', function() {
    $matrix = Fixtures::matrix();
    $export = fromAnotherProject(exportOf($matrix), Craft::$app->getFields()->getAllFields(false));
    $export[0]['handle'] = 'numbered' . Fixtures::suffix();
    applyTo($export, ImportPlanItem::ACTION_CREATE);
    $before = Craft::$app->getFields()->getFieldByHandle($export[0]['handle']);
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $after = Craft::$app->getFields()->getFieldByHandle($export[0]['handle']);

    expect($before->getEntryTypes()[0]->handle)->toBe($matrix->getEntryTypes()[0]->handle . '2')
        ->and($item->changes)->not->toContain('entryTypes')
        ->and(entryTypeIds($after))->toBe(entryTypeIds($before))
        ->and($after->getEntryTypes()[0]->handle)->toBe($before->getEntryTypes()[0]->handle);
});

it('lists an entry type renamed here as kept, as an update doesn’t rename it', function() {
    $matrix = Fixtures::matrix();
    $export = exportOf($matrix);
    $entryType = Craft::$app->getEntries()->getEntryTypeById($matrix->getEntryTypes()[0]->id);
    $entryType->name = 'Renamed Here';
    Craft::$app->getEntries()->saveEntryType($entryType);
    Craft::$app->getFields()->refreshFields();
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];

    expect($item->status)->toBe(ImportPlanItem::STATUS_UNCHANGED)
        ->and($item->keptEntryTypes)->toBe(['Renamed Here']);
});

it('points layouts at fields whose UID isn’t version 4', function() {
    $text = Fixtures::plainText();
    $matrix = Fixtures::field(Matrix::class, ['entryTypes' => [Fixtures::entryType('Hand Written', [$text])]]);
    $uid = 'a1b2c3d4-1111-2222-3333-444455556666';
    $export = fromAnotherProject(FieldManager::$plugin->getExport()->export([$matrix->id], true));

    foreach ($export as $i => $fieldInfo) {
        $export[$i]['handle'] .= 'New';
    }

    $textUid = $export[0]['uid'];
    $export = json_decode(str_replace($textUid, $uid, json_encode($export)), true);
    $import = FieldManager::$plugin->getImport();
    $result = $import->applyPlan($import->createPlan($export), []);
    Craft::$app->getFields()->refreshFields();
    $created = Craft::$app->getFields()->getFieldByHandle($matrix->handle . 'New');

    expect($result->getIsSuccessful())->toBeTrue()
        ->and($created->getEntryTypes()[0]->getFieldLayout()->getCustomFieldElements()[0]->getFieldUid())->toBe(Craft::$app->getFields()->getFieldByHandle($text->handle . 'New')->uid);
});

it('gives an imported copy of an empty Content Block field its own layout', function() {
    $uid = StringHelper::UUID();
    $origin = Fixtures::field(ContentBlock::class, ['fieldLayouts' => [$uid => []]]);
    $export = exportOf($origin);
    applyTo($export, ImportPlanItem::ACTION_CREATE);
    $copy = Craft::$app->getFields()->getFieldByHandle($origin->handle . '2');

    expect($copy->getFieldLayout()->uid)->not->toBe($origin->getFieldLayout()->uid);
})->skip(fn() => !class_exists(ContentBlock::class), 'Craft 5.8 added Content Block fields.');

it('doesn’t take another numbered entry type for one that isn’t here', function() {
    $suffix = Fixtures::suffix() . 'x';
    $two = Fixtures::entryType('Column 2', [Fixtures::plainText()], ['handle' => "column{$suffix}2"]);
    $three = Fixtures::entryType('Column 3', [Fixtures::plainText()], ['handle' => "column{$suffix}3"]);
    $matrix = Fixtures::field(Matrix::class, ['entryTypes' => [$two, $three]]);
    $export = fromAnotherProject(exportOf($matrix), Craft::$app->getFields()->getAllFields(false));
    $export[0]['settings']['entryTypes'][1] = ['name' => 'Column', 'handle' => "column$suffix"] + $export[0]['settings']['entryTypes'][1];
    applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $handles = array_map(static fn($entryType) => $entryType->handle, Craft::$app->getFields()->getFieldById($matrix->id)->getEntryTypes());

    expect($handles)->toBe(["column{$suffix}2", "column$suffix"]);
});

it('shows a numbered handle in every field that shares the entry type', function() {
    $entryType = Fixtures::entryType('Shared Block', [Fixtures::plainText()]);
    $plain = Fixtures::field(Matrix::class, ['entryTypes' => [$entryType]]);
    $described = Fixtures::field(Matrix::class, ['entryTypes' => [['id' => $entryType->id, 'description' => 'For the footer']]]);
    $export = fromAnotherProject([...exportOf($plain), ...exportOf($described)], Craft::$app->getFields()->getAllFields(false));

    foreach ($export as $i => $fieldInfo) {
        $export[$i]['uid'] = StringHelper::UUID();
        $export[$i]['handle'] .= 'New';
    }

    applyTo($export, ImportPlanItem::ACTION_CREATE);
    $types = array_map(static fn(array $fieldInfo) => Craft::$app->getFields()->getFieldByHandle($fieldInfo['handle'])->getEntryTypes()[0], $export);

    expect($types[0]->id)->toBe($types[1]->id)
        ->and($types[1]->handle)->toBe($types[0]->handle)
        ->and($types[1]->description)->toBe('For the footer');
})->skip(fn() => !property_exists(EntryType::class, 'original'), 'Craft 5.6 added per-field entry type names.');

it('keeps a Neo block type in its place, and then finds nothing different', function() {
    $neo = Fixtures::neo(['groups' => ['new1' => ['name' => 'Media', 'sortOrder' => 3, 'alwaysShowDropdown' => null]]]);
    savedBlockTypes($neo->id);
    $layout = Fixtures::layout([Fixtures::plainText()], \benf\neo\elements\Block::class);
    Craft::$app->getFields()->saveLayout($layout);
    $field = Craft::$app->getFields()->getFieldById($neo->id);
    $field->setBlockTypes([...$field->getBlockTypes(), ...(new \benf\neo\Field(['blockTypes' => ['new1' => [
        'name' => 'Image', 'handle' => 'image', 'sortOrder' => 4, 'fieldLayoutId' => $layout->id, 'childBlocks' => null, 'topLevel' => true,
    ]]]))->getBlockTypes()]);
    Craft::$app->getFields()->saveField($field);
    $order = static fn() => array_map(static fn($blockType) => [$blockType->name, $blockType->groupId], savedBlockTypes($neo->id));
    $before = $order();
    $export = exportOf(Craft::$app->getFields()->getFieldById($neo->id));
    $export[0]['instructions'] = 'From the file';
    $export[0]['settings']['blockTypes'] = array_values(array_filter($export[0]['settings']['blockTypes'], static fn(array $blockType) => $blockType['name'] !== 'Quote'));
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);

    expect($before[2][1])->not->toBeNull()
        ->and($result->getIsSuccessful())->toBeTrue()
        ->and($order())->toBe($before)
        ->and(FieldManager::$plugin->getImport()->createPlan($export)->items[0]->changes)->toBe([]);
});

it('keeps a CKEditor field’s entry types when the file’s aren’t here', function() {
    $entryType = Fixtures::entryType('Story');
    $field = Fixtures::field(\craft\ckeditor\Field::class, ['entryTypes' => [$entryType->uid]]);
    $export = fromAnotherProject(exportOf($field));
    $export[0]['instructions'] = 'From the file';
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($field->id);

    expect($item->changes)->toBe(['instructions'])
        ->and($item->warnings)->toHaveCount(2)
        ->and($item->warnings[0])->toContain('1 entry type ')
        ->and($result->warnings)->toHaveCount(1)
        ->and($updated->instructions)->toBe('From the file')
        ->and(array_map(static fn($type) => $type->uid, $updated->getEntryTypes()))->toBe([$entryType->uid]);
});

it('says which entry types a new CKEditor field arrives without', function() {
    $field = Fixtures::field(\craft\ckeditor\Field::class, ['entryTypes' => [Fixtures::entryType('Story')->uid, Fixtures::entryType('Quote')->uid]]);
    $export = fromAnotherProject(exportOf($field));
    $export[0]['handle'] .= 'New';
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $result = applyTo($export, ImportPlanItem::ACTION_CREATE);

    expect($item->status)->toBe(ImportPlanItem::STATUS_NEW)
        ->and($item->warnings[0])->toContain('2 entry types ')
        ->and($result->getIsSuccessful())->toBeTrue()
        ->and($result->warnings)->toHaveCount(1);
});

it('compares a CKEditor field’s entry types, and replaces them when the file’s are here', function() {
    $story = Fixtures::entryType('Story');
    $quote = Fixtures::entryType('Quote');
    $field = Fixtures::field(\craft\ckeditor\Field::class, ['entryTypes' => [$story->uid]]);
    $export = exportOf($field);
    $same = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $export[0]['settings']['entryTypes'] = [$quote->uid];
    $changed = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    applyTo($export, ImportPlanItem::ACTION_UPDATE);

    expect($same->status)->toBe(ImportPlanItem::STATUS_UNCHANGED)
        ->and($same->warnings)->toBe([])
        ->and($changed->diff)->toBe([['setting' => 'entryTypes', 'here' => "Story ($story->handle)", 'file' => "Quote ($quote->handle)"]])
        ->and($changed->warnings)->toBe([])
        ->and(Craft::$app->getFields()->getFieldById($field->id)->getEntryTypes()[0]->uid)->toBe($quote->uid);
});

it('keeps an Entries field’s sections when the file’s aren’t here, and adds the ones that are', function() {
    $here = 'section:' . Fixtures::section(Fixtures::entryType('News'))->uid;
    $also = 'section:' . Fixtures::section(Fixtures::entryType('Events'))->uid;
    $field = Fixtures::field(\craft\fields\Entries::class, ['sources' => [$here]]);
    $export = exportOf($field);
    $export[0]['settings']['sources'] = ['section:' . StringHelper::UUID(), $also];
    $export[0]['settings']['maxRelations'] = 3;
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($field->id);

    expect($updated->sources)->toBe([$here, $also])
        ->and($updated->maxRelations)->toBe(3)
        ->and($result->warnings[0])->toContain('1 section ');
});

it('keeps the group a Categories, Tags or Users field uses when the file’s isn’t here', function(string $type, string $setting, string $prefix, string $label) {
    $newGroup = static fn(string $name) => match ($type) {
        \craft\fields\Categories::class => Fixtures::categoryGroup($name),
        \craft\fields\Tags::class => Fixtures::tagGroup($name),
        \craft\fields\Users::class => Fixtures::userGroup($name),
    };
    $isList = $setting === 'sources';
    $source = static fn(string $uid) => $isList ? [$prefix . $uid] : $prefix . $uid;
    $here = $source($newGroup('Topics')->uid);
    $other = $source($newGroup('Regions')->uid);
    $gone = $source(StringHelper::UUID());

    $field = Fixtures::field($type, [$setting => $here]);
    $export = exportOf($field);
    $export[0]['settings'][$setting] = $gone;
    $export[0]['settings']['selectionLabel'] = 'Choose';
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($field->id);

    // A new field has nothing to keep, so it only gets the warning.
    $export[0]['handle'] .= 'New';
    $created = applyTo($export, ImportPlanItem::ACTION_CREATE);

    expect($item->changes)->toBe(['selectionLabel'])
        ->and($item->warnings[0])->toContain("1 $label ")
        ->and($updated->$setting)->toBe($here)
        ->and($updated->selectionLabel)->toBe('Choose')
        ->and($result->warnings[0])->toContain("1 $label ")
        ->and($created->warnings[0])->toContain('A new field needs others')
        ->and(Craft::$app->getFields()->getFieldByHandle($export[0]['handle'])->$setting)->toBe($gone);

    // One that is here still replaces it.
    $export = exportOf($updated);
    $export[0]['settings'][$setting] = $other;

    expect(applyTo($export, ImportPlanItem::ACTION_UPDATE)->warnings)->toBe([])
        ->and(Craft::$app->getFields()->getFieldById($field->id)->$setting)->toBe($other);
})->with([
    'Categories' => [\craft\fields\Categories::class, 'source', 'group:', 'category group'],
    'Tags' => [\craft\fields\Tags::class, 'source', 'taggroup:', 'tag group'],
    'Users' => [\craft\fields\Users::class, 'sources', 'group:', 'user group'],
]);

it('uses the file’s sections as they are when the field here already has the missing one', function() {
    $here = 'section:' . Fixtures::section(Fixtures::entryType('News'))->uid;
    $also = 'section:' . Fixtures::section(Fixtures::entryType('Events'))->uid;
    $missing = 'section:' . StringHelper::UUID();
    $field = Fixtures::field(\craft\fields\Entries::class, ['sources' => [$missing, $here]]);
    $export = exportOf($field);
    $export[0]['settings']['sources'] = [$also, $missing];
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);

    expect($item->changes)->toBe(['sources'])
        ->and($result->warnings)->toBe([])
        ->and(Craft::$app->getFields()->getFieldById($field->id)->sources)->toBe([$also, $missing]);
});

it('keeps what a Link field’s types are limited to when the file’s aren’t here', function() {
    $here = 'section:' . Fixtures::section(Fixtures::entryType('News'))->uid;
    $also = 'section:' . Fixtures::section(Fixtures::entryType('Events'))->uid;
    $missing = 'section:' . StringHelper::UUID();
    $groups = ['group:' . StringHelper::UUID(), 'group:' . Fixtures::categoryGroup('Topics')->uid];
    $volume = 'volume:' . StringHelper::UUID();

    // The field here allows any asset, and doesn't link to categories.
    $field = Fixtures::field(\craft\fields\Link::class, [
        'types' => ['entry', 'asset', 'url'],
        'typeSettings' => ['entry' => ['sources' => [$here]], 'asset' => ['showUnpermittedVolumes' => true]],
    ]);
    $export = exportOf($field);
    $export[0]['settings']['types'] = ['entry', 'asset', 'category', 'url'];
    $export[0]['settings']['typeSettings'] = [
        'entry' => ['sources' => [$missing, $also]],
        'asset' => ['sources' => [$volume], 'showUnpermittedVolumes' => false],
        'category' => ['sources' => $groups],
    ];
    $result = applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($field->id);
    $export[0]['handle'] .= 'New';
    $created = applyTo($export, ImportPlanItem::ACTION_CREATE);

    expect($updated->types)->toBe(['entry', 'asset', 'category', 'url'])
        ->and($updated->typeSettings['entry']['sources'])->toBe([$here, $also])
        ->and($updated->typeSettings['asset'])->toBe(['showUnpermittedVolumes' => false])
        ->and($updated->typeSettings['category']['sources'])->toBe($groups)
        ->and($result->warnings)->toHaveCount(2)
        ->and($result->warnings[0])->toContain('1 section, 1 volume this site')
        ->and($result->warnings[1])->toContain('1 category group this site')
        ->and($created->warnings)->toHaveCount(1)
        ->and($created->warnings[0])->toContain('1 section, 1 volume, 1 category group this site');
})->skip(!class_exists(\craft\fields\Link::class), 'Craft added Link fields in 5.3.');

it('keeps an Assets field’s whole location when the file’s volume isn’t here', function() {
    $here = 'volume:' . StringHelper::UUID();
    $gone = 'volume:' . StringHelper::UUID();
    $restricted = ['restrictLocation' => true, 'restrictedLocationSource' => $here, 'restrictedLocationSubpath' => 'here'];
    $open = ['restrictLocation' => false, 'sources' => [$here], 'defaultUploadLocationSource' => $here, 'defaultUploadLocationSubpath' => 'here'];
    $handler = FieldManager::$plugin->getFieldHandlers()->getHandler(\craft\fields\Assets::class);
    $update = static function(array $current, array $file) use ($handler, $here, $gone): array {
        $file = json_decode(str_replace([$here, '"here"'], [$gone, '"file"'], json_encode($file)), true);
        $settings = (new \craft\fields\Assets($file))->getSettings();

        return $handler->replaceMissingReferences($settings, new \craft\fields\Assets($current));
    };

    // Whichever way the file limits the field, this site's field still has a volume to upload to.
    expect($update($open, $open))->toMatchArray($open)
        ->and($update($open, $restricted))->toMatchArray($open)
        ->and($update($restricted, $open))->toMatchArray($restricted)
        ->and($update($restricted, $restricted))->toMatchArray($restricted)
        ->and($update($restricted, ['restrictLocation' => false, 'sources' => [$here]]))->toMatchArray($restricted);
});

it('keeps a Hyper field’s link types when the file’s set isn’t here, and gives a new field the default set', function() {
    $field = Fixtures::field(\verbb\hyper\fields\HyperField::class);
    $count = count($field->getLinkTypes());
    $export = fromAnotherProject(exportOf($field));
    $export[0]['settings']['newWindow'] = false;
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($field->id);
    $export[0]['handle'] .= 'New';
    $result = applyTo($export, ImportPlanItem::ACTION_CREATE);
    $created = Craft::$app->getFields()->getFieldByHandle($export[0]['handle']);

    expect($count)->toBeGreaterThan(0)
        ->and($item->changes)->toBe(['newWindow'])
        ->and($item->warnings)->toHaveCount(2)
        ->and($updated->getLinkTypes())->toHaveCount($count)
        ->and($updated->newWindow)->toBeFalse()
        ->and($created->getLinkTypes())->toHaveCount($count)
        ->and($result->warnings)->toHaveCount(1);
});

it('keeps a Hyper field’s own link types, and says which of their fields are left out', function() {
    $text = Fixtures::plainText();
    $shared = Fixtures::field(\verbb\hyper\fields\HyperField::class);
    $linkType = $shared->getLinkTypes()[0]->getSettingsConfigForDb();
    $linkType['enabled'] = true;
    $linkType['layoutUid'] = StringHelper::UUID();
    $linkType['layoutConfig']['tabs'][0]['elements'][] = ['type' => \craft\fieldlayoutelements\CustomField::class, 'fieldUid' => $text->uid, 'uid' => StringHelper::UUID()];
    $own = Fixtures::field(\verbb\hyper\fields\HyperField::class, ['linkTypeConfig' => 'custom', 'linkTypes' => [$linkType]]);

    // The file's set isn't here, so the field keeps its own types.
    $export = fromAnotherProject(exportOf($shared));
    $export[0]['handle'] = $own->handle;
    applyTo($export, ImportPlanItem::ACTION_UPDATE);
    $updated = Craft::$app->getFields()->getFieldById($own->id);

    $export = fromAnotherProject(exportOf($updated));
    $export[0]['handle'] .= 'New';
    $item = FieldManager::$plugin->getImport()->createPlan($export)->items[0];
    $here = FieldManager::$plugin->getImport()->createPlan(exportOf($updated))->items[0];

    expect($updated->getLinkTypes())->toHaveCount(1)
        ->and($updated->getLinkTypes()[0]->layoutUid)->toBe($linkType['layoutUid'])
        ->and($updated->defaultLinkType)->toBe($own->defaultLinkType)
        ->and($item->warnings)->toHaveCount(1)
        ->and($item->warnings[0])->toStartWith('1 field ')
        ->and($here->warnings)->toBe([]);
});
