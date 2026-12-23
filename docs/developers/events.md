# Events

Field Manager provides events for extending its functionality. Modules and plugins can register event listeners, typically in their `init()` methods, to change Field Manager’s behaviour.

## Field Handler Events

### The `registerFieldHandlers` Event

The event that is triggered when Field Manager collects the handlers that export, import and clone field types with nested definitions. See [Custom Field Handlers](custom-field-handlers.md) for a complete example.

Add class names to `$event->handlers`. Each handler replaces Field Manager's handling of the field type it names.

```php
use modules\sitemodule\MyFieldHandler;
use verbb\fieldmanager\events\RegisterFieldHandlersEvent;
use verbb\fieldmanager\services\FieldHandlers;
use yii\base\Event;

Event::on(FieldHandlers::class, FieldHandlers::EVENT_REGISTER_FIELD_HANDLERS, function(RegisterFieldHandlersEvent $event) {
    $event->handlers[] = MyFieldHandler::class;
});
```

## Usage Events

### The `defineFieldUsages` Event

The event that is triggered when Field Manager works out where fields are used, for the Fields page's **Used by** column, the **Not in any layout** label and the `field-manager/audit` command.

Field Manager reads Craft's field layouts. If your plugin places fields somewhere else, add those placements to `$event->usages`, keyed by field UID, so the fields aren't reported as unused. Each usage is an array with an `owner` label, a `group` name and an optional `url`.

```php
use verbb\fieldmanager\events\DefineFieldUsagesEvent;
use verbb\fieldmanager\services\Usage;
use yii\base\Event;

Event::on(Usage::class, Usage::EVENT_DEFINE_FIELD_USAGES, function(DefineFieldUsagesEvent $event) {
    $event->usages[$fieldUid][] = [
        'owner' => 'Footer settings',
        'group' => 'My Plugin',
        'url' => 'my-plugin/settings',
    ];
});
```
