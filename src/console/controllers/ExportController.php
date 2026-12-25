<?php
namespace verbb\fieldmanager\console\controllers;

use verbb\fieldmanager\FieldManager;

use Craft;
use craft\console\Controller;
use craft\helpers\Console;
use craft\helpers\Json;

use yii\console\ExitCode;

/**
 * Exports fields to JSON, in the same format as the control panel's export.
 */
class ExportController extends Controller
{
    // Properties
    // =========================================================================

    /**
     * @var bool Whether to export every field.
     */
    public bool $all = false;

    /**
     * @var bool Whether to also export the fields that Matrix entry types and Neo block types use.
     */
    public bool $nested = true;

    /**
     * @var string|null A file to write the export to. Without it, the JSON is written to standard output.
     */
    public ?string $output = null;

    /**
     * @var bool Whether to keep settings that look like credentials, such as API keys and passwords. They're
     * left out by default; settings that refer to environment variables are always kept.
     */
    public bool $includeSecrets = false;

    public $defaultAction = 'index';


    // Public Methods
    // =========================================================================

    public function options($actionID): array
    {
        return array_merge(parent::options($actionID), ['all', 'nested', 'output', 'includeSecrets']);
    }

    /**
     * Yii needs at least one value for a variadic argument, so `--all` on its own never reached the action.
     */
    public function bindActionParams($action, $params): array
    {
        if ($action->id === 'index' && !$params) {
            Craft::$app->requestedParams ??= [];

            return [];
        }

        return parent::bindActionParams($action, $params);
    }

    /**
     * Exports the fields with the given handles, or every field with --all.
     */
    public function actionIndex(string ...$handles): int
    {
        $fieldsService = Craft::$app->getFields();
        $fields = $this->all ? $fieldsService->getAllFields(false) : [];

        foreach ($handles as $handle) {
            $field = $fieldsService->getFieldByHandle($handle);

            if (!$field) {
                $this->stderr("No field has the handle “{$handle}”." . PHP_EOL, Console::FG_RED);

                return ExitCode::DATAERR;
            }

            $fields[] = $field;
        }

        if (!$fields) {
            $this->stderr('Name the fields to export by handle, or pass --all.' . PHP_EOL, Console::FG_RED);

            return ExitCode::USAGE;
        }

        $export = FieldManager::$plugin->getExport()->export(array_map(static fn($field) => $field->id, $fields), $this->nested, $this->includeSecrets);
        $json = Json::encode($export, JSON_PRETTY_PRINT) . PHP_EOL;

        if ($this->output === null) {
            $this->stdout($json);

            return ExitCode::OK;
        }

        if (file_put_contents($this->output, $json) === false) {
            $this->stderr("Couldn’t write to {$this->output}." . PHP_EOL, Console::FG_RED);

            return ExitCode::CANTCREAT;
        }

        $this->stdout('Exported ' . count($export) . " fields to {$this->output}." . PHP_EOL, Console::FG_GREEN);

        return ExitCode::OK;
    }
}
