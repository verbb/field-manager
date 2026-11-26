<?php

declare(strict_types=1);

namespace Tests\Support;

/**
 * Event handler target embedded in hostile import payloads. If Yii ever attaches it, the test fails.
 */
final class ImportProbe
{
    public static int $calls = 0;

    public static function reset(): void
    {
        self::$calls = 0;
    }

    public static function trip(): void
    {
        self::$calls++;
    }
}
