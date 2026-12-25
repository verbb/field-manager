<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\RelationFieldHandler;

use Craft;
use craft\fields\Tags as TagsField;

class Tags extends RelationFieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return TagsField::class;
    }


    // Protected Methods
    // =========================================================================

    protected function getSourceSetting(): string
    {
        return 'source';
    }

    protected function getSourcePrefix(): string
    {
        return 'taggroup:';
    }

    protected function hasSource(string $uid): bool
    {
        return Craft::$app->getTags()->getTagGroupByUid($uid) !== null;
    }

    protected function getSourceLabel(int $count): string
    {
        return Craft::t('field-manager', '{count, plural, =1{# tag group} other{# tag groups}}', ['count' => $count]);
    }
}
