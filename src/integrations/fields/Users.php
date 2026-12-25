<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\RelationFieldHandler;

use Craft;
use craft\fields\Users as UsersField;

class Users extends RelationFieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return UsersField::class;
    }


    // Protected Methods
    // =========================================================================

    protected function getSourcePrefix(): string
    {
        return 'group:';
    }

    protected function hasSource(string $uid): bool
    {
        return Craft::$app->getUserGroups()->getGroupByUid($uid) !== null;
    }

    protected function getSourceLabel(int $count): string
    {
        return Craft::t('field-manager', '{count, plural, =1{# user group} other{# user groups}}', ['count' => $count]);
    }
}
