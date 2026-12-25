# Custom Field Handlers

A field handler tells Field Manager how to export, import and clone a field type whose settings refer to other things, such as nested field layouts or shared configuration. Fields without a handler are exported, imported and cloned as their plain settings, which works for most field types. Write a handler when your field type's settings hold IDs or UIDs that mean nothing on another site, or that a clone shouldn't share.

## Create the Field Handler Class

Extend `verbb\fieldmanager\base\FieldHandler`, which implements `verbb\fieldmanager\base\FieldHandlerInterface`, and override the methods your field type needs.

```php
<?php
namespace modules\sitemodule;

use craft\base\FieldInterface;
use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

class MyFieldHandler extends FieldHandler
{
    public static function fieldType(): string
    {
        return \modules\sitemodule\fields\MyField::class;
    }

    public function getNestedLayouts(array $settings): array
    {
        // Lets Field Manager export the fields in this layout, and list them on the import screen.
        return ['main' => ['name' => 'Main', 'fieldLayout' => $settings['fieldLayout'] ?? []]];
    }

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        // Point the layout at the fields as they were imported on this site.
        $settings['fieldLayout'] = $this->prepareImportedLayout($settings['fieldLayout'] ?? null, $context, $fieldInfo['name'] ?? '', 'Main');

        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        $field->setFieldLayout($this->cloneFieldLayout($origin->getFieldLayout(), $origin->getFieldLayout()->type));
    }
}
```

## Register the Field Handler

Field Manager finds field handlers through the `registerFieldHandlers` event. Register your class from your module or plugin’s `init()` method.

```php
use modules\sitemodule\MyFieldHandler;
use verbb\fieldmanager\events\RegisterFieldHandlersEvent;
use verbb\fieldmanager\services\FieldHandlers;
use yii\base\Event;

Event::on(FieldHandlers::class, FieldHandlers::EVENT_REGISTER_FIELD_HANDLERS, function(RegisterFieldHandlersEvent $event) {
    $event->handlers[] = MyFieldHandler::class;
});
```

## Methods

::: reference
### `fieldType()`

The field class the handler supports. Subclasses of that field class use the handler too.

**Returns:** `string`
:::

::: reference
### `exportSettings()`

Returns the settings written to an export, given the field and its current settings.

**Returns:** `array`
:::

::: reference
### `getNestedLayouts()`

Returns the nested layouts in exported settings, keyed as they appear there, each as `['name' => string, 'fieldLayout' => array]`. Field Manager uses them to export nested fields and to list them on the import screen.

**Returns:** `array`
:::

::: reference
### `getDependencyUids()`

Returns the UIDs of other fields the settings depend on. The default reads them from `getNestedLayouts()`.

**Returns:** `string[]`
:::

::: reference
### `getImportIssue()`

Returns why an exported field can't be imported, such as settings your field type no longer supports, or `null`.

**Returns:** `string|null`
:::

::: reference
### `getCode()`

Returns the exported settings that would run as code on the importing site, each as `['label' => string, 'code' => string]`. Code means JavaScript, CSS, Twig or a template path, for example a config script or a title format. The import plan shows each one, and a field with code is only created or updated once the person importing confirms they trust it. The default lists Template elements in `getNestedLayouts()`. `isTwigCode()` tells whether an object template does more than read element properties such as `{slug}`.

**Returns:** `array`
:::

::: reference
### `replaceMissingReferences()`

Returns the exported settings with anything this site doesn't have settled, such as the UID of a volume or entry type. It gets the field being updated, or `null` for a new one, so an update can keep what that field uses. Add a message to `$warnings` for the import review and results. It runs for the review as well, so it can't create or save anything. The default returns the settings as they are.

**Returns:** `array`
:::

::: reference
### `prepareImport()`

Turns exported settings into settings for the new field. Record anything you create on the `FieldContext`, such as `$context->createdLayoutIds`, so Field Manager can remove it if the field fails to save. `prepareImportedLayout()` prepares an exported layout config for you.

**Returns:** `array`
:::

::: reference
### `prepareClone()`

Prepares `$field` as a clone of `$origin`, creating copies of whatever it depends on. `cloneFieldLayout()` copies a layout with new UIDs.

**Returns:** `void`
:::
