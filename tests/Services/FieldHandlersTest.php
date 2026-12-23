<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\events\RegisterFieldHandlersEvent;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\integrations\fields\Matrix as MatrixHandler;
use verbb\fieldmanager\integrations\fields\SuperTable as SuperTableHandler;
use verbb\fieldmanager\services\FieldHandlers;
use yii\base\Event;

it('has a handler for each field type with nested definitions', function() {
    $handlers = FieldManager::$plugin->getFieldHandlers();

    expect($handlers->getHandler(Matrix::class))->toBeInstanceOf(MatrixHandler::class)
        ->and($handlers->getHandler(\verbb\supertable\fields\SuperTableField::class))->toBeInstanceOf(SuperTableHandler::class)
        ->and($handlers->getHandler(PlainText::class))->toBeInstanceOf(FieldHandler::class);
});

it('lets plugins register handlers for their own field types', function() {
    $service = new FieldHandlers();
    $handler = new class extends FieldHandler {
        public static function fieldType(): string
        {
            return PlainText::class;
        }
    };

    Event::on(FieldHandlers::class, FieldHandlers::EVENT_REGISTER_FIELD_HANDLERS, $listener = function(RegisterFieldHandlersEvent $event) use ($handler) {
        $event->handlers[] = $handler::class;
    });

    try {
        expect($service->getHandler(PlainText::class))->toBeInstanceOf($handler::class);
    } finally {
        Event::off(FieldHandlers::class, FieldHandlers::EVENT_REGISTER_FIELD_HANDLERS, $listener);
    }
});

it('never resolves parent classes for unregistered type names from import data', function() {
    expect(FieldManager::$plugin->getFieldHandlers()->getHandler('yii\base\Behavior'))->toBeInstanceOf(FieldHandler::class);
});
