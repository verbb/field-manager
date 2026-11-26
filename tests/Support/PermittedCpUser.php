<?php

declare(strict_types=1);

namespace Tests\Support;

use craft\elements\User;

/**
 * A non-admin CP user holding every permission, including "Access Field Manager".
 * Field Manager must still refuse because its actions are admin-only.
 */
final class PermittedCpUser
{
    private static ?User $user = null;

    public static function identity(): User
    {
        if (self::$user) {
            return self::$user;
        }

        $user = new class extends User {
            public function can($permission): bool
            {
                return true;
            }
        };
        $user->id = 999001;
        $user->username = 'test-cp-editor';
        $user->email = 'test-cp-editor@example.test';
        $user->admin = false;

        return self::$user = $user;
    }
}
