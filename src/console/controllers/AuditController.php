<?php
namespace verbb\fieldmanager\console\controllers;

use verbb\fieldmanager\FieldManager;

use Craft;
use craft\console\Controller;
use craft\helpers\Console;
use craft\helpers\Json;

use yii\console\ExitCode;

/**
 * Reports fields that aren't placed in any field layout.
 */
class AuditController extends Controller
{
    // Properties
    // =========================================================================

    /**
     * @var bool Whether to write the report as JSON.
     */
    public bool $json = false;

    /**
     * @var string|null `unused` makes the command exit with an error when any field isn't in a layout, for use in CI.
     */
    public ?string $failOn = null;

    public $defaultAction = 'index';


    // Public Methods
    // =========================================================================

    public function options($actionID): array
    {
        return array_merge(parent::options($actionID), ['json', 'failOn']);
    }

    /**
     * Lists fields that aren't in any field layout.
     */
    public function actionIndex(): int
    {
        if ($this->failOn !== null && $this->failOn !== 'unused') {
            $this->stderr('--fail-on only accepts “unused”.' . PHP_EOL, Console::FG_RED);

            return ExitCode::USAGE;
        }

        $fieldsService = Craft::$app->getFields();
        $unused = [];

        foreach (FieldManager::$plugin->getUsage()->getUnusedFields() as $uid) {
            if ($field = $fieldsService->getFieldByUid($uid)) {
                $unused[] = ['name' => $field->name, 'handle' => $field->handle, 'type' => $field::displayName(), 'uid' => $uid];
            }
        }

        if ($this->json) {
            $this->stdout(Json::encode(['unused' => $unused], JSON_PRETTY_PRINT) . PHP_EOL);
        } elseif (!$unused) {
            $this->stdout('Every field is placed in a field layout.' . PHP_EOL, Console::FG_GREEN);
        } else {
            $this->stdout(count($unused) . ' fields aren’t in any field layout:' . PHP_EOL);

            foreach ($unused as $field) {
                $this->stdout("  {$field['handle']} ({$field['type']})" . PHP_EOL);
            }
        }

        return $this->failOn === 'unused' && $unused ? ExitCode::UNSPECIFIED_ERROR : ExitCode::OK;
    }
}
