<?php

declare(strict_types=1);

namespace Tests\Support;

use Craft;
use craft\base\FieldInterface;
use craft\fieldlayoutelements\CustomField;
use craft\fields\Matrix;
use craft\fields\PlainText;
use craft\models\EntryType;
use craft\models\FieldLayout;
use craft\models\FieldLayoutTab;
use RuntimeException;

/**
 * Creates schema fixtures through Craft's services and removes everything a test added.
 */
final class Fixtures
{
    private static ?array $baseline = null;

    public static function snapshot(): void
    {
        self::$baseline = [
            'fields' => array_map(static fn(FieldInterface $field) => $field->id, Craft::$app->getFields()->getAllFields(false)),
            'entryTypes' => array_map(static fn(EntryType $entryType) => $entryType->id, Craft::$app->getEntries()->getAllEntryTypes()),
        ];
    }

    public static function cleanUp(): void
    {
        if (self::$baseline === null) {
            return;
        }

        $fields = Craft::$app->getFields();
        $entries = Craft::$app->getEntries();

        // Remove owning fields first so Matrix entry types are no longer referenced.
        foreach ($fields->getAllFields(false) as $field) {
            if (!in_array($field->id, self::$baseline['fields'], true) && $field instanceof Matrix) {
                $fields->deleteField($field);
            }
        }

        foreach ($entries->getAllEntryTypes() as $entryType) {
            if (!in_array($entryType->id, self::$baseline['entryTypes'], true)) {
                $entries->deleteEntryType($entryType);
            }
        }

        foreach ($fields->getAllFields(false) as $field) {
            if (!in_array($field->id, self::$baseline['fields'], true)) {
                $fields->deleteField($field);
            }
        }

        $fields->refreshFields();
        self::$baseline = null;
    }

    public static function field(string $type, array $config = []): FieldInterface
    {
        $fields = Craft::$app->getFields();
        $handle = $config['handle'] ?? lcfirst(str_replace('\\', '', substr($type, strrpos($type, '\\') + 1))) . self::suffix();
        $field = $fields->createField(['type' => $type, 'name' => $config['name'] ?? ucfirst($handle), 'handle' => $handle] + $config);

        if (!$fields->saveField($field)) {
            throw new RuntimeException('Could not save fixture field: ' . json_encode($field->getErrors()));
        }

        return $field;
    }

    public static function plainText(array $config = []): FieldInterface
    {
        return self::field(PlainText::class, $config);
    }

    /**
     * @param FieldInterface[] $fields
     */
    public static function entryType(string $name, array $fields = [], array $config = []): EntryType
    {
        $entryType = new EntryType([
            'name' => $name,
            'handle' => $config['handle'] ?? lcfirst(str_replace(' ', '', $name)) . self::suffix(),
        ] + $config);
        $entryType->setFieldLayout(self::layout($fields));

        if (!Craft::$app->getEntries()->saveEntryType($entryType)) {
            throw new RuntimeException('Could not save fixture entry type: ' . json_encode($entryType->getErrors()));
        }

        return $entryType;
    }

    /**
     * @param FieldInterface[] $fields
     */
    public static function layout(array $fields, string $type = \craft\elements\Entry::class): FieldLayout
    {
        $layout = new FieldLayout(['type' => $type]);
        $tab = new FieldLayoutTab(['name' => 'Content', 'layout' => $layout]);
        $tab->setElements(array_map(static fn(FieldInterface $field) => new CustomField($field), $fields));
        $layout->setTabs([$tab]);

        return $layout;
    }

    /**
     * Builds a Matrix field with two entry types, each holding its own nested fields in a known order.
     */
    public static function matrix(array $config = []): Matrix
    {
        $heading = self::plainText(['name' => 'Heading']);
        $body = self::plainText(['name' => 'Body', 'multiline' => true]);
        $caption = self::plainText(['name' => 'Caption']);

        $text = self::entryType('Text Block', [$heading, $body]);
        $image = self::entryType('Image Block', [$caption, $heading]);

        /** @var Matrix $field */
        $field = self::field(Matrix::class, [
            'name' => $config['name'] ?? 'Page Builder',
            'entryTypes' => $config['entryTypes'] ?? [$text, $image],
        ] + $config);

        return $field;
    }

    /**
     * Builds a Neo field with two block types, each with its own saved layout.
     */
    public static function neo(array $config = []): \benf\neo\Field
    {
        $heading = self::plainText(['name' => 'Neo Heading']);
        $body = self::plainText(['name' => 'Neo Body']);
        $blockTypes = [];

        foreach ([['Hero', [$heading, $body]], ['Quote', [$body]]] as $i => [$name, $fields]) {
            $layout = self::layout($fields, \benf\neo\elements\Block::class);
            Craft::$app->getFields()->saveLayout($layout);
            $blockTypes['new' . ($i + 1)] = [
                'name' => $name,
                'handle' => lcfirst($name) . self::suffix(),
                'sortOrder' => $i + 1,
                'minBlocks' => 1,
                'maxBlocks' => 3,
                'fieldLayoutId' => $layout->id,
                'childBlocks' => null,
                'topLevel' => true,
            ];
        }

        /** @var \benf\neo\Field $field */
        $field = self::field(\benf\neo\Field::class, ['name' => $config['name'] ?? 'Neo Builder', 'blockTypes' => $blockTypes] + $config);

        return $field;
    }

    public static function suffix(): string
    {
        return substr(bin2hex(random_bytes(4)), 0, 6);
    }
}
