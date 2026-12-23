<?php
namespace verbb\fieldmanager\events;

use yii\base\Event;

class RegisterFieldHandlersEvent extends Event
{
    // Properties
    // =========================================================================

    /**
     * Handler classes implementing `FieldHandlerInterface`, one per field type.
     */
    public array $handlers = [];
}
