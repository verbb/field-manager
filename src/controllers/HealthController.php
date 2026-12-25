<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\queue\jobs\CalculateFillRates;
use verbb\fieldmanager\services\Insights;
use verbb\fieldmanager\services\Usage;

use Craft;
use craft\fields\Matrix;
use craft\fields\MissingField;
use craft\helpers\Cp;
use craft\helpers\Queue;
use craft\queue\QueueInterface;

use yii\queue\Queue as BaseQueue;
use yii\web\BadRequestHttpException;
use yii\web\Response;

/**
 * The Health page: duplicate fields, health checks and fill rates.
 */
class HealthController extends BaseCpController
{
    // Properties
    // =========================================================================

    protected array $writeActions = ['save-checks', 'toggle-check'];

    // The order checks are listed in, worst first, and how serious each is.
    private const CHECK_TONES = [
        Insights::CHECK_MISSING_TYPE => 'error',
        Insights::CHECK_DUPLICATES => 'warning',
        Insights::CHECK_UNUSED => 'warning',
        Insights::CHECK_NEVER_FILLED => 'info',
        Insights::CHECK_RELATION_LIMITS => 'info',
        Insights::CHECK_UNUSED_ENTRY_TYPES => 'info',
        Insights::CHECK_HANDLE_STYLE => 'info',
        Insights::CHECK_NO_INSTRUCTIONS => 'info',
    ];


    // Public Methods
    // =========================================================================

    public function actionIndex(): Response
    {
        $plugin = FieldManager::$plugin;
        $insights = $plugin->getInsights();
        $checks = $insights->runChecks();
        $definitions = $insights->getCheckDefinitions();
        $found = [];
        $passed = [];
        $waiting = [];

        // Checks with findings come first, worst first. The rest are listed briefly below them.
        foreach (array_keys(self::CHECK_TONES + $definitions) as $handle) {
            if (!isset($checks[$handle])) {
                continue;
            }

            $check = $checks[$handle] + ['handle' => $handle, 'tone' => self::CHECK_TONES[$handle] ?? 'info'];

            if ($check['items'] === null) {
                $waiting[] = $check;
            } elseif ($check['items']) {
                $found[] = $check;
            } else {
                $passed[] = $check;
            }
        }

        $disabled = array_values(array_filter(
            array_map(static fn(string $handle) => isset($definitions[$handle]) ? $definitions[$handle] + ['handle' => $handle] : null, $plugin->getSettings()->disabledHealthChecks),
        ));

        // Fields that aren't in a layout may still hold values from when they were, which deleting them removes.
        $unusedIds = array_column($checks[Insights::CHECK_UNUSED]['items'] ?? [], 'fieldId');

        return $this->renderTemplate('field-manager/health', [
            'found' => $found,
            'passed' => $passed,
            'waiting' => $waiting,
            'disabled' => $disabled,
            'checksOverridden' => $this->_areChecksOverridden(),
            'duplicateGroups' => $insights->getDuplicateGroups(),
            'fields' => $this->_fieldDetails($insights->getFillRates()),
            'tags' => array_column($plugin->getTags()->getAllTags(), null, 'name'),
            'storedValues' => $unusedIds ? $insights->getValueCounts($unusedIds) : [],
            'fillRates' => $insights->getFillRates(),
            'fillRatesQueued' => $this->_isFillRatesJobQueued(),
            'canOpenFields' => $this->canOpenFields(),
        ]);
    }

    /**
     * Queues a fill-rate calculation. It only refreshes cached counts, so it's allowed where admin changes are off.
     */
    public function actionCalculateFillRates(): ?Response
    {
        $this->requirePostRequest();

        Queue::push(new CalculateFillRates());

        return $this->asSuccess(Craft::t('field-manager', 'Fill rates are being calculated. Reload this page when the queue job finishes.'));
    }

    /**
     * Turns one health check on or off. The setting is stored in project config.
     */
    public function actionToggleCheck(): ?Response
    {
        $this->requirePostRequest();

        if ($this->_areChecksOverridden()) {
            return $this->asFailure(Craft::t('field-manager', 'The disabledHealthChecks setting in the config/field-manager.php file sets which checks run, so they can’t be turned on or off here.'));
        }

        $plugin = FieldManager::$plugin;
        $check = (string)$this->request->getRequiredBodyParam('check');
        $enabled = (bool)$this->request->getBodyParam('enabled', false);

        if (!isset($plugin->getInsights()->getCheckDefinitions()[$check])) {
            throw new BadRequestHttpException("Invalid health check: $check");
        }

        $disabled = array_values(array_diff($plugin->getSettings()->disabledHealthChecks, [$check]));

        if (!$enabled) {
            $disabled[] = $check;
        }

        if (!$plugin->savePartialSettings(['disabledHealthChecks' => $disabled])) {
            return $this->asFailure(Craft::t('field-manager', 'Couldn’t save the health checks.'));
        }

        return $this->asSuccess($enabled ? Craft::t('field-manager', 'Check turned on.') : Craft::t('field-manager', 'Check turned off.'));
    }

    /**
     * Saves which health checks run. The setting is stored in project config.
     */
    public function actionSaveChecks(): ?Response
    {
        $this->requirePostRequest();

        if ($this->_areChecksOverridden()) {
            return $this->asFailure(Craft::t('field-manager', 'The disabledHealthChecks setting in the config/field-manager.php file sets which checks run, so they can’t be turned on or off here.'));
        }

        $plugin = FieldManager::$plugin;
        $enabled = (array)$this->request->getBodyParam('enabledChecks', []);
        $disabled = array_values(array_diff(array_keys($plugin->getInsights()->getCheckDefinitions()), $enabled));

        if (!$plugin->savePartialSettings(['disabledHealthChecks' => $disabled])) {
            return $this->asFailure(Craft::t('field-manager', 'Couldn’t save the health checks.'));
        }

        return $this->asSuccess(Craft::t('field-manager', 'Health checks saved.'));
    }


    // Private Methods
    // =========================================================================

    /**
     * Whether a config file sets which checks run, which the control panel can't change.
     */
    private function _areChecksOverridden(): bool
    {
        $config = Craft::$app->getConfig()->getConfigFromFile('field-manager');

        return is_array($config) && isset($config['disabledHealthChecks']);
    }

    /**
     * What the page's actions need to know about each field, keyed by field ID, with its fill rate when fill rates
     * have been calculated.
     */
    private function _fieldDetails(?array $fillRates): array
    {
        $usages = FieldManager::$plugin->getUsage()->getFieldUsages();
        $details = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            $isMissing = $field instanceof MissingField;

            // `dialog` is what the page's dialogs need, passed to them as JSON.
            $dialog = [
                'id' => $field->id,
                'name' => $field->name,
                'handle' => $field->handle,
                'typeClass' => $isMissing ? $field->expectedType : $field::class,
                'isMatrix' => $field instanceof Matrix,
                'isNeo' => $field::class === 'benf\neo\Field',
                'missing' => $isMissing,
                'usedBy' => Usage::countLayouts($usages[$field->uid] ?? []),
                'tags' => FieldManager::$plugin->getTags()->getFieldTags($field->uid),
            ];

            $details[$field->id] = $dialog + [
                'typeName' => $isMissing ? $field->expectedType : $field::displayName(),
                'icon' => Cp::iconSvg($field::icon()),
                'owners' => array_values(array_unique(array_column($usages[$field->uid] ?? [], 'owner'))),
                'fill' => $this->_fill($fillRates['fields'][$field->uid] ?? null),
                'dialog' => $dialog,
            ];
        }

        return $details;
    }

    /**
     * Whether a fill-rate calculation is waiting in the queue or running, so the page doesn't offer to queue another.
     */
    private function _isFillRatesJobQueued(): bool
    {
        $queue = Craft::$app->getQueue();

        if (!$queue instanceof QueueInterface) {
            return false;
        }

        $description = (new CalculateFillRates())->getDescription();

        foreach ($queue->getJobInfo() as $job) {
            if (($job['description'] ?? null) === $description && in_array($job['status'] ?? null, [BaseQueue::STATUS_WAITING, BaseQueue::STATUS_RESERVED], true)) {
                return true;
            }
        }

        return false;
    }

    /**
     * A field's fill rate as a percentage, or `null` when it wasn't counted.
     */
    private function _fill(?array $fillRate): ?array
    {
        if (!$fillRate || !($fillRate['counted'] ?? false) || !($fillRate['total'] ?? 0)) {
            return null;
        }

        return [
            'filled' => $fillRate['filled'],
            'total' => $fillRate['total'],
            'percent' => (int)round($fillRate['filled'] / $fillRate['total'] * 100),
        ];
    }
}
