<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\RelationFieldHandler;

use Craft;
use craft\fields\Categories as CategoriesField;

class Categories extends RelationFieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return CategoriesField::class;
    }


    // Protected Methods
    // =========================================================================

    protected function getSourceSetting(): string
    {
        return 'source';
    }

    protected function getSourcePrefix(): string
    {
        return 'group:';
    }

    protected function hasSource(string $uid): bool
    {
        return Craft::$app->getCategories()->getGroupByUid($uid) !== null;
    }

    protected function getSourceLabel(int $count): string
    {
        return Craft::t('field-manager', '{count, plural, =1{# category group} other{# category groups}}', ['count' => $count]);
    }
}
