<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\integrations\fields\CkEditor as CkEditorHandler;
use verbb\fieldmanager\integrations\fields\Matrix as MatrixHandler;
use verbb\fieldmanager\integrations\fields\Neo as NeoHandler;

use Craft;
use craft\base\FieldInterface;

use yii\base\Component;

class Export extends Component
{
    // Constants
    // =========================================================================

    /**
     * The export format written by this version. Recorded on each field under `_fieldManager`.
     * Version 1 files (before 4.2.0) have no `_fieldManager` key and still import.
     */
    public const FORMAT_VERSION = 2;

    /**
     * Setting names that hold credentials. A setting whose name, ignoring case, `_` and `-`, ends with one of
     * these is left out of exports unless it refers to an environment variable or alias.
     */
    public const SECRET_SETTING_SUFFIXES = ['secret', 'password', 'passwd', 'apikey', 'accesskey', 'privatekey', 'secretkey', 'token'];


    // Public Methods
    // =========================================================================

    /**
     * Exports fields as a list of flat field objects.
     *
     * The list stays a plain array, never wrapped in an envelope, so files remain importable by earlier
     * Field Manager versions, which ignore the keys added since.
     *
     * @param bool $includeNestedFields Whether to also export the fields that Matrix entry types and Neo block
     * types use. They're listed before the fields that use them, so an import can remap them.
     * @param bool $includeSecrets Whether to keep settings that look like credentials (see `SECRET_SETTING_SUFFIXES`).
     * They're left out by default, and listed under `_fieldManager.strippedSettings`.
     */
    public function export(array $fieldIds, bool $includeNestedFields = false, bool $includeSecrets = false): array
    {
        $fieldsService = Craft::$app->getFields();
        $fields = [];

        foreach ($fieldIds as $fieldId) {
            if ($field = $fieldsService->getFieldById((int)$fieldId)) {
                $fields[$field->uid] = $field;
            }
        }

        $exported = [];
        $visiting = [];

        foreach ($fields as $field) {
            $this->_exportWithDependencies($field, $includeNestedFields, $includeSecrets, $exported, $visiting);
        }

        return array_values($exported);
    }

    /**
     * Returns the fields that the given fields' Matrix entry types and Neo block types use, at any depth, apart from
     * the given fields themselves. Each comes before the fields that use it, which is the order an import needs, and
     * lists the names of the fields that use it.
     *
     * @param FieldInterface[] $fields
     * @return array<string, array{field: FieldInterface, usedBy: string[]}> Keyed by field UID.
     */
    public function getNestedFields(array $fields): array
    {
        $fieldsService = Craft::$app->getFields();
        $handlers = FieldManager::$plugin->getFieldHandlers();
        $selected = array_flip(array_map(static fn(FieldInterface $field) => $field->uid, $fields));
        $nested = [];

        $visit = function(FieldInterface $field) use (&$visit, &$nested, $selected, $fieldsService, $handlers): void {
            $handler = $handlers->getHandler($field);

            foreach ($handler->getDependencyUids($handler->exportSettings($field, $field->getSettings())) as $uid) {
                if (isset($selected[$uid]) || !($dependency = $fieldsService->getFieldByUid($uid))) {
                    continue;
                }

                if (isset($nested[$uid])) {
                    $nested[$uid]['usedBy'][] = $field->name;

                    continue;
                }

                $nested[$uid] = ['field' => $dependency, 'usedBy' => [$field->name]];
                $visit($dependency);

                // Move it after the fields it uses, which were added while visiting it.
                $entry = $nested[$uid];
                unset($nested[$uid]);
                $nested[$uid] = $entry;
            }
        };

        foreach ($fields as $field) {
            $visit($field);
        }

        return array_map(static fn(array $entry) => ['field' => $entry['field'], 'usedBy' => array_values(array_unique($entry['usedBy']))], $nested);
    }

    /**
     * Returns one field's export object.
     */
    public function exportField(FieldInterface $field, bool $includeSecrets = false): array
    {
        $handler = FieldManager::$plugin->getFieldHandlers()->getHandler($field);
        $settings = $handler->exportSettings($field, $field->getSettings());
        $stripped = [];

        if (!$includeSecrets) {
            $settings = $this->stripSecrets($settings, $stripped);
        }

        $export = [
            'name' => $field->name,
            'handle' => $field->handle,
            'instructions' => $field->instructions,
            'required' => $field->required,
            'searchable' => $field->searchable,
            'translationMethod' => $field->translationMethod,
            'translationKeyFormat' => $field->translationKeyFormat,
            'type' => $field::class,
            'settings' => $settings,
            // Additions read by Field Manager 4.2 and later.
            'uid' => $field->uid,
            '_fieldManager' => [
                'formatVersion' => self::FORMAT_VERSION,
                'craftVersion' => Craft::$app->getVersion(),
                'pluginVersion' => FieldManager::$plugin->getVersion(),
            ],
        ];

        foreach (Cloning::newerFieldAttributes() as $attribute) {
            $export[$attribute] = $field->$attribute;
        }

        if ($stripped) {
            $export['_fieldManager']['strippedSettings'] = $stripped;
        }

        return $export;
    }

    /**
     * Removes settings that look like credentials, at any depth. Values that refer to an environment variable
     * (`$NAME`) or an alias (`@name`) are kept, since they carry no secret.
     *
     * @param array $stripped Receives the dotted path of each setting removed.
     */
    public function stripSecrets(array $settings, array &$stripped = [], string $path = ''): array
    {
        foreach ($settings as $key => $value) {
            $keyPath = $path === '' ? (string)$key : $path . '.' . $key;

            if (is_array($value)) {
                $settings[$key] = $this->stripSecrets($value, $stripped, $keyPath);

                continue;
            }

            if (!is_string($key) || !is_string($value) || $value === '' || preg_match('/^(\$\{?[A-Za-z_]|@[A-Za-z])/', $value)) {
                continue;
            }

            $name = strtolower(str_replace(['_', '-'], '', $key));

            foreach (self::SECRET_SETTING_SUFFIXES as $suffix) {
                if (str_ends_with($name, $suffix)) {
                    unset($settings[$key]);
                    $stripped[] = $keyPath;

                    break;
                }
            }
        }

        return $settings;
    }

    /**
     * @deprecated in 4.2.0. Matrix exports are built by the Matrix field handler.
     */
    public function processMatrix($field): array
    {
        return (new MatrixHandler())->exportSettings($field, $field->getSettings());
    }

    /**
     * @deprecated in 4.2.0. Neo exports are built by the Neo field handler.
     */
    public function processNeo($field): array
    {
        return (new NeoHandler())->exportSettings($field, $field->getSettings());
    }

    /**
     * @deprecated in 4.1.0. Super Table 4 fields extend Matrix and are exported as Matrix fields.
     */
    public function processSuperTable($field): array
    {
        return $this->processMatrix($field);
    }

    /**
     * @deprecated in 4.2.0. CKEditor exports are built by the CKEditor field handler.
     */
    public function processCkEditor($field): array
    {
        return (new CkEditorHandler())->exportSettings($field, $field->getSettings());
    }


    // Private Methods
    // =========================================================================

    private function _exportWithDependencies(FieldInterface $field, bool $includeNestedFields, bool $includeSecrets, array &$exported, array &$visiting): void
    {
        if (isset($exported[$field->uid]) || isset($visiting[$field->uid])) {
            return;
        }

        $visiting[$field->uid] = true;
        $fieldExport = $this->exportField($field, $includeSecrets);

        if ($includeNestedFields) {
            $handler = FieldManager::$plugin->getFieldHandlers()->getHandler($field);

            foreach ($handler->getDependencyUids($fieldExport['settings']) as $uid) {
                if ($dependency = Craft::$app->getFields()->getFieldByUid($uid)) {
                    $this->_exportWithDependencies($dependency, true, $includeSecrets, $exported, $visiting);
                }
            }
        }

        unset($visiting[$field->uid]);
        $exported[$field->uid] = $fieldExport;
    }
}
