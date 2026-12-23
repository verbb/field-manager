# Configuration

You can customise Field Manager’s settings using a PHP configuration file. This is optional: each setting has a default, so you only need to include the values you want to change.

To override a setting, create `field-manager.php` in your Craft project’s `/config` directory and return an array of setting names and values. For example, the following will hide the control-panel section:

```php
<?php

return [
    'cpSectionEnabled' => false,
];
```

All other settings keep their defaults. Add any further settings you want to change to the same array. The options below explain the available settings and their defaults. You can also manage these settings in the control panel under **Settings → Plugins → Field Manager**.

## Configuration Options

::: reference
### `pluginName`

**Type:** `string` · **Default:** `'Field Manager'`

The name shown for the plugin in the control panel navigation.
:::

::: reference
### `cpSectionEnabled`

**Type:** `bool` · **Default:** `true`

Whether the plugin's page should be shown in the main sidebar navigation.
:::

::: reference
### `disabledHealthChecks`

**Type:** `array` · **Default:** `[]`

Handles of the [Health page](../feature-tour/health.md) checks to skip: `unused`, `neverFilled`, `duplicates`, `missingType`, `relationLimits`, `unusedEntryTypes`, `noInstructions` and `handleStyle`.
:::

::: reference
### `fieldTags`

**Type:** `array` · **Default:** `[]`

Tags for each field, keyed by field UID. Field Manager manages this from the Fields page; you don't normally set it by hand.
:::

::: reference
### `tags`

**Type:** `array` · **Default:** `[]`

The tags, in the order the Fields page lists them, each as `['name' => 'SEO', 'color' => 'green']`. The colour is one of Craft's colour names, or `null`. Field Manager manages this from **Settings → Tags**; you don't normally set it by hand.
:::
