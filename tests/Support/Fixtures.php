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
    private static array $sections = [];
    private static array $groups = [];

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

        // Sections first, so their entries and entry type links go before the entry types.
        foreach (self::$sections as $section) {
            $entries->deleteSection($section);
        }

        self::$sections = [];

        foreach (self::$groups as $group) {
            match ($group::class) {
                \craft\models\CategoryGroup::class => Craft::$app->getCategories()->deleteGroupById($group->id),
                \craft\models\TagGroup::class => Craft::$app->getTags()->deleteTagGroup($group),
                \craft\models\UserGroup::class => Craft::$app->getUserGroups()->deleteGroup($group),
            };
        }

        self::$groups = [];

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

    /**
     * Creates a channel section with one entry type, so tests can save entries. Removed by `cleanUp()`.
     */
    public static function section(\craft\models\EntryType $entryType): \craft\models\Section
    {
        $section = new \craft\models\Section([
            'name' => 'Section ' . self::suffix(),
            'handle' => 'section' . self::suffix(),
            'type' => \craft\models\Section::TYPE_CHANNEL,
            'siteSettings' => [
                new \craft\models\Section_SiteSettings([
                    'siteId' => Craft::$app->getSites()->getPrimarySite()->id,
                    'hasUrls' => false,
                ]),
            ],
        ]);
        $section->setEntryTypes([$entryType]);

        if (!Craft::$app->getEntries()->saveSection($section)) {
            throw new RuntimeException('Could not save fixture section: ' . json_encode($section->getErrors()));
        }

        self::$sections[] = $section;

        return $section;
    }

    /**
     * Saves an entry in a section created by `section()`, with the given field values.
     */
    public static function entry(\craft\models\Section $section, array $values = []): \craft\elements\Entry
    {
        $entry = new \craft\elements\Entry([
            'sectionId' => $section->id,
            'typeId' => $section->getEntryTypes()[0]->id,
            'title' => 'Entry ' . self::suffix(),
        ]);
        $entry->setFieldValues($values);

        if (!Craft::$app->getElements()->saveElement($entry)) {
            throw new RuntimeException('Could not save fixture entry: ' . json_encode($entry->getErrors()));
        }

        return $entry;
    }

    /**
     * Creates a category group. Removed by `cleanUp()`, as are the other groups.
     */
    public static function categoryGroup(string $name): \craft\models\CategoryGroup
    {
        $group = new \craft\models\CategoryGroup(['name' => $name, 'handle' => 'group' . self::suffix()]);
        $group->setSiteSettings(array_map(static fn(int $siteId) => new \craft\models\CategoryGroup_SiteSettings([
            'siteId' => $siteId,
            'hasUrls' => false,
        ]), array_combine(Craft::$app->getSites()->getAllSiteIds(), Craft::$app->getSites()->getAllSiteIds())));

        return self::_group($group, Craft::$app->getCategories()->saveGroup($group));
    }

    public static function tagGroup(string $name): \craft\models\TagGroup
    {
        $group = new \craft\models\TagGroup(['name' => $name, 'handle' => 'group' . self::suffix()]);

        return self::_group($group, Craft::$app->getTags()->saveTagGroup($group));
    }

    public static function userGroup(string $name): \craft\models\UserGroup
    {
        $group = new \craft\models\UserGroup(['name' => $name, 'handle' => 'group' . self::suffix()]);

        return self::_group($group, Craft::$app->getUserGroups()->saveGroup($group));
    }

    public static function suffix(): string
    {
        return substr(bin2hex(random_bytes(4)), 0, 6);
    }

    private static function _group(\craft\base\Model $group, bool $saved): \craft\base\Model
    {
        if (!$saved) {
            throw new RuntimeException('Could not save fixture group: ' . json_encode($group->getErrors()));
        }

        self::$groups[] = $group;

        return $group;
    }
}
