<?php
namespace verbb\fieldmanager\console\controllers;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\ImportPlanItem;

use Craft;
use craft\console\Controller;
use craft\helpers\Console;

use yii\console\ExitCode;

/**
 * Imports fields from a Field Manager export. Shows what would happen unless --apply is passed.
 */
class ImportController extends Controller
{
    // Constants
    // =========================================================================

    public const MODE_ADD = 'add';
    public const MODE_MERGE = 'merge';


    // Properties
    // =========================================================================

    /**
     * @var bool Whether to import. Without it, the command only reports what it would do.
     */
    public bool $apply = false;

    /**
     * @var string `add` creates new fields and leaves existing ones alone. `merge` also updates fields
     * matched by UID whose settings differ.
     */
    public string $mode = self::MODE_ADD;

    /**
     * @var bool Whether to import fields whose settings include code that runs on this site, such as CKEditor
     * config JavaScript or Twig in a title format. The dry run lists that code.
     */
    public bool $allowCode = false;

    public $defaultAction = 'index';


    // Public Methods
    // =========================================================================

    public function options($actionID): array
    {
        return array_merge(parent::options($actionID), ['apply', 'mode', 'allowCode']);
    }

    /**
     * Imports the fields in an export file.
     */
    public function actionIndex(string $file): int
    {
        if (!in_array($this->mode, [self::MODE_ADD, self::MODE_MERGE], true)) {
            $this->stderr('--mode must be “add” or “merge”.' . PHP_EOL, Console::FG_RED);

            return ExitCode::USAGE;
        }

        if (!is_file($file) || !is_readable($file)) {
            $this->stderr("Couldn’t read {$file}." . PHP_EOL, Console::FG_RED);

            return ExitCode::NOINPUT;
        }

        $import = FieldManager::$plugin->getImport();
        $data = $import->getData((string)file_get_contents($file));

        if ($data === false) {
            $this->stderr(Craft::t('field-manager', 'Could not parse JSON data.') . PHP_EOL, Console::FG_RED);

            return ExitCode::DATAERR;
        }

        $plan = $import->createPlan($data);
        $decisions = [];

        foreach ($plan->items as $item) {
            $action = $this->_actionFor($item);
            $decisions[$item->key] = ['action' => $action];
            $this->stdout(str_pad($this->_label($action), 10) . " {$item->handle} ({$item->typeName})");

            if ($item->issue) {
                $this->stdout(' - ' . $item->issue, Console::FG_YELLOW);
            } elseif ($item->status === ImportPlanItem::STATUS_CONFLICT) {
                $this->stdout(" - the handle is used by “{$item->existingFieldName}”", Console::FG_YELLOW);
            } elseif ($item->changes) {
                $this->stdout(' - differs in: ' . implode(', ', $item->changes));
            }

            $this->stdout(PHP_EOL);

            if ($item->keptEntryTypes) {
                $this->stdout('           entry types that differ but are kept as they are here: ' . implode(', ', $item->keptEntryTypes) . PHP_EOL, Console::FG_YELLOW);
            }

            if ($item->keptBlockTypes) {
                $this->stdout('           block types kept here, though they aren’t in the file: ' . implode(', ', $item->keptBlockTypes) . PHP_EOL, Console::FG_YELLOW);
            }

            foreach ($item->warnings as $warning) {
                $this->stdout('           ' . $warning . PHP_EOL, Console::FG_YELLOW);
            }

            if ($item->keptSettings) {
                $this->stdout('           left out of the export: ' . implode(', ', $item->keptSettings) . ' (an update keeps the values here, set them after importing as a new field)' . PHP_EOL, Console::FG_YELLOW);
            }

            if ($settings = array_diff($item->strippedSettings, $item->keptSettings)) {
                $this->stdout('           left out of the export: ' . implode(', ', $settings) . ' (set these after importing)' . PHP_EOL, Console::FG_YELLOW);
            }

            foreach ($item->code as $code) {
                $this->stdout("           includes code: {$code['label']}" . PHP_EOL . '             ' . str_replace("\n", "\n             ", $code['code']) . PHP_EOL, Console::FG_YELLOW);
            }
        }

        if (!$this->apply) {
            $this->stdout(PHP_EOL . 'Nothing was imported. Run again with --apply to import.' . PHP_EOL, Console::FG_CYAN);

            return ExitCode::OK;
        }

        if (!Craft::$app->getConfig()->getGeneral()->allowAdminChanges) {
            $this->stderr('Admin changes aren’t allowed in this environment, so fields can’t be imported here.' . PHP_EOL, Console::FG_RED);

            return ExitCode::NOPERM;
        }

        if ($this->interactive && !$this->confirm('Import these fields?')) {
            return ExitCode::OK;
        }

        if ($plan->getHasCode() && !$this->allowCode) {
            $this->stdout(PHP_EOL . 'Fields that include code are skipped. Check the code above, then run again with --allow-code to import them.' . PHP_EOL, Console::FG_YELLOW);
        }

        $result = $import->applyPlan($plan, $decisions, $this->allowCode);

        if ($result->error) {
            $this->stderr($result->error . PHP_EOL, Console::FG_RED);

            return ExitCode::TEMPFAIL;
        }

        foreach ($result->warnings as $warning) {
            $this->stdout($warning . PHP_EOL, Console::FG_YELLOW);
        }

        foreach ($result->failed as $key => $messages) {
            $this->stderr(($plan->getItem($key)?->handle ?? $key) . ': ' . implode(' ', $messages) . PHP_EOL, Console::FG_RED);
        }

        $this->stdout(sprintf('Created %d, updated %d, kept %d existing, skipped %d, failed %d.', $result->countByAction(ImportPlanItem::ACTION_CREATE), $result->countByAction(ImportPlanItem::ACTION_UPDATE), $result->countByAction(ImportPlanItem::ACTION_MAP), $result->countByAction(ImportPlanItem::ACTION_SKIP), count($result->failed)) . PHP_EOL);

        return $result->failed ? ExitCode::UNSPECIFIED_ERROR : ExitCode::OK;
    }


    // Private Methods
    // =========================================================================

    /**
     * Picks an action without guessing: handle conflicts are always skipped, since choosing a new handle
     * or overwriting another field needs a person to decide.
     */
    private function _actionFor(ImportPlanItem $item): string
    {
        if ($item->status === ImportPlanItem::STATUS_CONFLICT) {
            return ImportPlanItem::ACTION_SKIP;
        }

        if ($this->mode === self::MODE_MERGE && in_array(ImportPlanItem::ACTION_UPDATE, $item->actions, true)) {
            return ImportPlanItem::ACTION_UPDATE;
        }

        return $item->getDefaultAction();
    }

    private function _label(string $action): string
    {
        return match ($action) {
            ImportPlanItem::ACTION_CREATE => 'create',
            ImportPlanItem::ACTION_UPDATE => 'update',
            ImportPlanItem::ACTION_MAP => 'keep',
            default => 'skip',
        };
    }
}
