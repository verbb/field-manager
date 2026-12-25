<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\RelationFieldHandler;

use Craft;
use craft\fields\Entries as EntriesField;

class Entries extends RelationFieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return EntriesField::class;
    }


    // Protected Methods
    // =========================================================================

    protected function getSourcePrefix(): string
    {
        return 'section:';
    }

    protected function hasSource(string $uid): bool
    {
        return Craft::$app->getEntries()->getSectionByUid($uid) !== null;
    }

    protected function getSourceLabel(int $count): string
    {
        return Craft::t('field-manager', '{count, plural, =1{# section} other{# sections}}', ['count' => $count]);
    }
}
