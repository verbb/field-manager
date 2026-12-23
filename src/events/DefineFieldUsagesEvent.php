<?php
namespace verbb\fieldmanager\events;

use yii\base\Event;

class DefineFieldUsagesEvent extends Event
{
    // Properties
    // =========================================================================

    /**
     * Field UID => list of usages, each `['owner' => string, 'group' => string, 'url' => ?string]`.
     * Add usages for fields placed in layouts that aren't stored as Craft field layouts.
     */
    public array $usages = [];
}
