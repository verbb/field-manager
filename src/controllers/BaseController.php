<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\ImportPlan;
use verbb\fieldmanager\models\Settings;
use verbb\fieldmanager\services\Cloning;
use verbb\fieldmanager\services\Import;
use verbb\fieldmanager\services\Insights;
use verbb\fieldmanager\services\Usage;

use Craft;
use craft\base\Field;
use craft\base\FieldInterface;
use craft\fields\Matrix;
use craft\fields\MissingField;
use craft\fields\PlainText;
use craft\helpers\App;
use craft\helpers\ArrayHelper;
use craft\helpers\Cp;
use craft\helpers\DateTimeHelper;
use craft\helpers\Html;
use craft\helpers\Json;
use craft\helpers\UrlHelper;

use yii\web\BadRequestHttpException;
use yii\web\Response;
use yii\web\UploadedFile;

use Throwable;

class BaseController extends BaseCpController
{
    // Properties
    // =========================================================================

    protected array $writeActions = ['settings', 'get-field-modal-body', 'clone-field', 'save-field', 'save-as-new-field', 'map-fields', 'import', 'plan-import', 'review-import', 'apply-import', 'bulk-edit', 'delete-fields', 'replace-field', 'save-tags', 'create-tag', 'settings-tags'];


    // Public Methods
    // =========================================================================

    public function actionIndex(): Response
    {
        // Where admin changes are off, Field Manager opens on Health, since fill rates there count the site's live
        // content. Fields stays at `field-manager/fields`, and links to a source still open it here.
        if (!$this->canMakeChanges() && $this->request->getPathInfo() === 'field-manager' && $this->request->getQueryParam('source') === null) {
            return $this->redirect(UrlHelper::cpUrl('field-manager/health'));
        }

        $plugin = FieldManager::$plugin;
        $fillRates = $plugin->getInsights()->getFillRates();
        $rows = $this->_fieldRows($fillRates, true);

        return $this->renderTemplate('field-manager/index', [
            'rows' => $rows,
            'layouts' => $this->_layoutSources($fillRates),
            'tags' => $plugin->getTags()->getAllTags(),
            'types' => array_values(array_unique(array_column($rows, 'type'))),
            'fillRatesAt' => $fillRates['generatedAt'] ?? null,
            'canOpenFields' => $this->canOpenFields(),
        ]);
    }

    /**
     * Rows for the Fields page, as JSON. Read-only, so it's available where admin changes are off.
     */
    public function actionFieldsTableData(): Response
    {
        $this->requireAcceptsJson();

        return $this->asJson(['rows' => $this->_fieldRows(FieldManager::$plugin->getInsights()->getFillRates())]);
    }

    public function actionSettings(): Response
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();

        return $this->renderTemplate('field-manager/settings', [
            'settings' => $settings,
        ]);
    }

    /**
     * The Tags settings page, for renaming, recolouring, reordering and deleting tags.
     */
    public function actionSettingsTags(): Response
    {
        return $this->renderTemplate('field-manager/settings/tags', [
            'settings' => FieldManager::$plugin->getSettings(),
            'tags' => FieldManager::$plugin->getTags()->getAllTags(),
        ]);
    }

    public function actionGetFieldModalBody(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $view = $this->getView();

        $fieldsService = Craft::$app->getFields();

        $fieldId = (int)$this->request->getBodyParam('fieldId');

        // The field
        // ---------------------------------------------------------------------

        $field = null;
        $missingFieldPlaceholder = null;

        if ($fieldId) {
            $field = $this->_requireField($fieldId);

            if ($field instanceof MissingField) {
                $missingFieldPlaceholder = $field->getPlaceholderHtml();
                $field = $field->createFallback(PlainText::class);
            }
        }

        if ($field === null) {
            $field = $fieldsService->createField(PlainText::class);
        }

        // Supported translation methods
        // ---------------------------------------------------------------------

        $supportedTranslationMethods = [];

        $allFieldTypes = $fieldsService->getAllFieldTypes();

        foreach ($allFieldTypes as $class) {
            if ($class === $field::class || $class::isSelectable()) {
                $supportedTranslationMethods[$class] = $class::supportedTranslationMethods();
            }
        }

        // Allowed field types
        // ---------------------------------------------------------------------

        if (!$field->id) {
            $compatibleFieldTypes = $allFieldTypes;
        } else {
            $compatibleFieldTypes = $fieldsService->getCompatibleFieldTypes($field, true);
        }

        $fieldTypeOptions = [];

        foreach ($allFieldTypes as $class) {
            if ($class === $field::class || $class::isSelectable()) {
                $compatible = in_array($class, $compatibleFieldTypes, true);
                $fieldTypeOptions[] = [
                    'value' => $class,
                    'label' => $class::displayName() . ($compatible ? '' : ' ⚠️'),
                ];
            }
        }

        // Sort them by name
        ArrayHelper::multisort($fieldTypeOptions, 'label');

        $variables = [
            'fieldId' => $fieldId,
            'field' => $field,
            'allFieldTypes' => $allFieldTypes,
            'fieldTypeOptions' => $fieldTypeOptions,
            'missingFieldPlaceholder' => $missingFieldPlaceholder,
            'supportedTranslationMethods' => $supportedTranslationMethods,
            'translationMethodOptions' => $this->_translationMethodOptions(),
            'compatibleFieldTypes' => $compatibleFieldTypes,
        ];

        $html = $view->renderTemplate('field-manager/_single/field_edit', $variables);

        $headHtml = $view->getHeadHtml();
        $footHtml = $view->getBodyHtml();

        return $this->asJson([
            'success' => true,
            'html' => $html,
            'headHtml' => $headHtml,
            'footHtml' => $footHtml,
        ]);
    }

    public function actionCloneField(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $originField = $this->_requireField((int)$this->request->getRequiredBodyParam('fieldId'));
        $type = $this->_requireFieldType($this->request->getRequiredBodyParam('type'));

        $field = Craft::$app->getFields()->createField([
            'type' => $type,
            'name' => $this->request->getBodyParam('name'),
            'handle' => $this->request->getBodyParam('handle'),
            'instructions' => $this->request->getBodyParam('instructions'),
            'searchable' => (bool)$this->request->getBodyParam('searchable', true),
            // A clone keeps the original's translation settings unless the form changes them.
            'translationMethod' => $this->request->getBodyParam('translationMethod', $originField->translationMethod),
            'translationKeyFormat' => $this->request->getBodyParam('translationKeyFormat', $originField->translationKeyFormat),
            'settings' => $this->_getFieldSettings($type),
        ] + $this->_newerFieldAttributes($originField));

        $reuseEntryTypes = (bool)$this->request->getBodyParam('reuseEntryTypes', false);

        if (!FieldManager::$plugin->getCloning()->cloneField($field, $originField, $reuseEntryTypes)) {
            return $this->asFailure($this->_firstErrorMessage($field, Craft::t('field-manager', 'Couldn’t clone the field.')), [
                'errors' => $field->getErrors(),
            ]);
        }

        return $this->asSuccess(null, ['fieldId' => $field->id]);
    }

    // From Craft's native saveField, which doesn't really support Ajax...
    public function actionSaveField(): Response
    {
        $this->requirePostRequest();

        $fieldsService = Craft::$app->getFields();
        $type = $this->_requireFieldType($this->request->getRequiredBodyParam('type'));
        $fieldId = (int)$this->request->getBodyParam('fieldId') ?: null;
        $existingField = $fieldId ? $this->_requireField($fieldId) : null;

        $field = $fieldsService->createField([
            'type' => $type,
            'id' => $fieldId,
            'uid' => $existingField?->uid,
            'name' => $this->request->getBodyParam('name'),
            'handle' => $this->request->getBodyParam('handle'),
            'columnSuffix' => $existingField?->columnSuffix,
            'instructions' => $this->request->getBodyParam('instructions'),
            'searchable' => (bool)$this->request->getBodyParam('searchable', true),
            // Keep the saved translation settings when the request doesn't include them.
            'translationMethod' => $this->request->getBodyParam('translationMethod', $existingField?->translationMethod ?? Field::TRANSLATION_METHOD_NONE),
            'translationKeyFormat' => $this->request->getBodyParam('translationKeyFormat', $existingField?->translationKeyFormat),
            'settings' => $this->_getFieldSettings($type),
        ] + $this->_newerFieldAttributes($existingField));

        if (!$fieldsService->saveField($field)) {
            return $this->asFailure($this->_firstErrorMessage($field, Craft::t('field-manager', 'Couldn’t save the field.')), [
                'errors' => $field->getErrors(),
            ]);
        }

        return $this->asSuccess();
    }

    /**
     * The "Save as a new field" action on Craft's own field edit screen: saves the submitted settings as a
     * copy of the field, leaving the original untouched.
     */
    public function actionSaveAsNewField(): ?Response
    {
        $this->requirePostRequest();

        $originField = $this->_requireField((int)$this->request->getRequiredBodyParam('fieldId'));
        $type = $this->_requireFieldType($this->request->getRequiredBodyParam('type'));
        $name = (string)$this->request->getBodyParam('name', $originField->name);
        $handle = (string)$this->request->getBodyParam('handle', $originField->handle);

        // Keeping the original's handle would clash, so the copy gets the next free one, as entry types do in Craft.
        if ($handle === $originField->handle) {
            $handle = $this->_availableFieldHandle($handle . 'Copy');

            // A name that's been changed is kept as it was typed.
            if ($name === $originField->name) {
                $name = Craft::t('field-manager', '{name} Copy', ['name' => $name]);
            }
        }

        $field = Craft::$app->getFields()->createField([
            'type' => $type,
            'name' => $name,
            'handle' => $handle,
            'instructions' => $this->request->getBodyParam('instructions'),
            'searchable' => (bool)$this->request->getBodyParam('searchable', true),
            'translationMethod' => $this->request->getBodyParam('translationMethod', $originField->translationMethod),
            'translationKeyFormat' => $this->request->getBodyParam('translationKeyFormat', $originField->translationKeyFormat),
            'settings' => $this->_getFieldSettings($type),
        ] + $this->_newerFieldAttributes($originField));

        if (!FieldManager::$plugin->getCloning()->cloneField($field, $originField, false, true)) {
            return $this->asModelFailure($field, Craft::t('field-manager', 'Couldn’t save the field.'), 'field');
        }

        return $this->asModelSuccess($field, Craft::t('field-manager', 'Field saved as a new field.'), 'field', [], UrlHelper::cpUrl('settings/fields/edit/' . $field->id));
    }

    public function actionExport(): ?Response
    {
        $this->requirePostRequest();

        $fields = $this->request->getParam('selectedFields');
        $download = $this->request->getParam('download');

        if (is_array($fields) && $fields) {
            $fieldsObj = FieldManager::$plugin->getExport()->export($fields, (bool)$this->request->getParam('includeNestedFields', false));

            // Values are written as they're stored. JSON_NUMERIC_CHECK used to turn option values
            // like "01" or "1.50" into numbers, which changed them on import.
            $json = Json::encode($fieldsObj, JSON_PRETTY_PRINT);

            if ($download) {
                Craft::$app->getResponse()->sendContentAsFile($json, 'field-manager-export-' . DateTimeHelper::now()->format('Ymd-His') . '.json');
                Craft::$app->end();
            } else {
                return $this->renderTemplate('field-manager/export', [
                    'json' => $json,
                ]);
            }
        }

        Craft::$app->getSession()->setError(Craft::t('field-manager', 'Could not export data.'));

        return null;
    }

    /**
     * What an export holds: the chosen fields, the fields their entry types and block types use, and the JSON for
     * the chosen fields with the nested fields in `nestedIds` (all of them when it's left out). Read-only, so it's
     * available where admin changes are off.
     */
    public function actionExportPreview(): Response
    {
        $this->requireAcceptsJson();

        $fieldsService = Craft::$app->getFields();
        $fields = array_values(array_filter(array_map(
            static fn($fieldId) => $fieldsService->getFieldById((int)$fieldId),
            (array)$this->request->getRequiredParam('fieldIds'),
        )));

        if (!$fields) {
            throw new BadRequestHttpException('No fields to export.');
        }

        $export = FieldManager::$plugin->getExport();
        $nested = $export->getNestedFields($fields);
        $nestedIds = $this->request->getParam('nestedIds');
        $chosen = is_array($nestedIds)
            ? array_filter($nested, static fn(array $entry) => in_array((string)$entry['field']->id, array_map('strval', $nestedIds), true))
            : $nested;

        // Nested fields come first, so an import creates them before the fields that use them.
        $exportIds = array_merge(
            array_map(static fn(array $entry) => $entry['field']->id, array_values($chosen)),
            array_map(static fn(FieldInterface $field) => $field->id, $fields),
        );

        $describe = static fn(FieldInterface $field) => [
            'id' => $field->id,
            'name' => $field->name,
            'handle' => $field->handle,
            'type' => $field::displayName(),
            'icon' => Cp::iconSvg($field::icon()),
        ];

        return $this->asJson([
            'fields' => array_map($describe, $fields),
            'nested' => array_values(array_map(static fn(array $entry) => $describe($entry['field']) + ['usedBy' => $entry['usedBy']], $nested)),
            'exportIds' => $exportIds,
            'json' => Json::encode($export->export($exportIds), JSON_PRETTY_PRINT),
        ]);
    }

    public function actionMapFields(): ?Response
    {
        $this->requirePostRequest();

        $json = Craft::$app->getRequest()->getParam('data', '{}');
        $data = FieldManager::$plugin->getImport()->getData($json);

        if ($data) {
            return $this->renderTemplate('field-manager/import/map', [
                'fields' => $data,
                'mapData' => FieldManager::$plugin->getImport()->getMapData($data),
                'errors' => [],
            ]);
        }

        Craft::$app->getSession()->setError(Craft::t('field-manager', 'Could not parse JSON data.'));

        return null;
    }

    /**
     * How many elements hold a value for each selected field, shown before a change that could lose content.
     */
    public function actionFieldImpact(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $fieldIds = array_map('intval', (array)$this->request->getRequiredBodyParam('fieldIds'));

        return $this->asJson(['counts' => FieldManager::$plugin->getInsights()->getValueCounts($fieldIds)]);
    }

    /**
     * Deletes several fields in one request, so Craft only writes the project config once.
     */
    public function actionDeleteFields(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        App::maxPowerCaptain();

        $fieldsService = Craft::$app->getFields();
        $fieldIds = array_unique(array_map('intval', (array)$this->request->getRequiredBodyParam('fieldIds')));
        $deleted = 0;
        $failed = [];

        // Someone else might have deleted some already.
        $fields = array_filter(array_map(static fn(int $id) => $fieldsService->getFieldById($id), $fieldIds));

        // Neo changes the project config for each block type, so if it fails partway, none of that can be saved. Its fields
        // go last, with everything before them saved first.
        $isNeo = static fn(FieldInterface $field): bool => $field::class === Import::TYPE_NEO;
        usort($fields, static fn(FieldInterface $a, FieldInterface $b) => $isNeo($a) <=> $isNeo($b));

        foreach ($fields as $field) {
            if ($isNeo($field)) {
                Craft::$app->getProjectConfig()->flush();
            }

            // Craft only saves the project config if the request finishes, so other errors can't be allowed to stop it.
            try {
                $isDeleted = $fieldsService->deleteField($field);
            } catch (Throwable $e) {
                if ($isNeo($field)) {
                    throw $e;
                }

                FieldManager::error('Could not delete {name} - {error}.', ['name' => $field->name, 'error' => $e->getMessage()]);
                $isDeleted = false;
            }

            if ($isDeleted) {
                $deleted++;
            } else {
                $failed[] = $field->name;
            }
        }

        return $this->asJson(['deleted' => $deleted, 'failed' => $failed]);
    }

    /**
     * Changes settings shared by every field type on several fields at once.
     */
    public function actionBulkEdit(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $fieldsService = Craft::$app->getFields();
        $fieldIds = array_map('intval', (array)$this->request->getRequiredBodyParam('fieldIds'));
        $changes = [];

        // Only attributes every field type has, and only those the form asked to change.
        foreach (['translationMethod', 'translationKeyFormat', 'searchable', 'instructions'] as $attribute) {
            $value = $this->request->getBodyParam($attribute);

            if ($value !== null && $value !== '') {
                $changes[$attribute] = $attribute === 'searchable' ? (bool)$value : (string)$value;
            }
        }

        if (!$changes) {
            throw new BadRequestHttpException('Nothing to change.');
        }

        $saved = 0;
        $failed = [];

        foreach ($fieldIds as $fieldId) {
            $field = $this->_requireField($fieldId);

            // Fields that don't support the chosen translation method keep their own.
            $fieldChanges = $changes;

            if (isset($fieldChanges['translationMethod']) && !in_array($fieldChanges['translationMethod'], $field::supportedTranslationMethods(), true)) {
                unset($fieldChanges['translationMethod'], $fieldChanges['translationKeyFormat']);
            }

            foreach ($fieldChanges as $attribute => $value) {
                $field->$attribute = $value;
            }

            if ($fieldsService->saveField($field)) {
                $saved++;
            } else {
                $failed[$field->handle] = $this->_firstErrorMessage($field, Craft::t('field-manager', 'Couldn’t save the field.'));
            }
        }

        if ($failed) {
            return $this->asFailure(Craft::t('field-manager', 'Updated {saved} fields. These couldn’t be updated: {failed}', [
                'saved' => $saved,
                'failed' => implode(', ', array_map(static fn($handle, $error) => "$handle ($error)", array_keys($failed), $failed)),
            ]));
        }

        return $this->asSuccess(Craft::t('field-manager', 'Updated {count, plural, =1{# field} other{# fields}}.', ['count' => $saved]));
    }

    /**
     * Puts another field in place of this one in every entry type layout that uses it.
     */
    public function actionReplaceField(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $from = $this->_requireField((int)$this->request->getRequiredBodyParam('fieldId'));
        $to = $this->_requireField((int)$this->request->getRequiredBodyParam('replacementId'));

        if ($from->id === $to->id) {
            throw new BadRequestHttpException('Choose a different field.');
        }

        $result = FieldManager::$plugin->getCloning()->replaceFieldInLayouts($from, $to);

        return $this->asSuccess(Craft::t('field-manager', 'Replaced “{from}” with “{to}” in {count, plural, =1{# entry type} other{# entry types}}.', [
            'from' => $from->name,
            'to' => $to->name,
            'count' => $result['replaced'],
        ]), $result);
    }

    /**
     * Adds tags to, and removes tags from, the selected fields. Tags are stored in project config.
     *
     * Takes `add` and `remove` lists of tag names. A comma-separated `tags` string with a `remove` flag also works.
     */
    public function actionSaveTags(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $fieldUids = array_map(fn(int $fieldId) => $this->_requireField($fieldId)->uid, array_map('intval', (array)$this->request->getRequiredBodyParam('fieldIds')));
        $tags = $this->request->getBodyParam('tags');

        // The comma-separated form adds the listed tags, or removes them when `remove` is set.
        if ($tags !== null) {
            $listed = explode(',', (string)$tags);
            [$add, $remove] = $this->request->getBodyParam('remove') ? [[], $listed] : [$listed, []];
        } else {
            $add = (array)$this->request->getBodyParam('add', []);
            $remove = (array)$this->request->getBodyParam('remove', []);
        }

        if (!FieldManager::$plugin->getTags()->saveFieldTags($fieldUids, $add, $remove)) {
            return $this->asFailure(Craft::t('field-manager', 'Couldn’t save the tags.'));
        }

        return $this->asSuccess(Craft::t('field-manager', 'Tags saved.'));
    }

    /**
     * Adds a tag to the tag list before any field has it.
     */
    public function actionCreateTag(): Response
    {
        $this->requirePostRequest();
        $this->requireAcceptsJson();

        $name = trim((string)$this->request->getRequiredBodyParam('name'));

        if ($name === '' || !FieldManager::$plugin->getTags()->createTag($name, $this->request->getBodyParam('color'))) {
            return $this->asFailure(Craft::t('field-manager', 'Couldn’t save the tag.'));
        }

        return $this->asSuccess(Craft::t('field-manager', 'Tag saved.'));
    }

    /**
     * Keeps pasted or uploaded export JSON and opens its Review step, which has its own URL so a refresh keeps it.
     */
    public function actionPlanImport(): ?Response
    {
        $this->requirePostRequest();

        $json = (string)$this->request->getBodyParam('data', '');
        $upload = UploadedFile::getInstanceByName('file');
        $fileName = null;

        if ($upload && $upload->tempName && is_uploaded_file($upload->tempName)) {
            $json = (string)file_get_contents($upload->tempName);
            $fileName = $upload->name;
        }

        $import = FieldManager::$plugin->getImport();
        $data = $json !== '' ? $import->getData($json) : false;

        if (!$data) {
            Craft::$app->getSession()->setError(Craft::t('field-manager', 'Could not parse JSON data.'));

            return null;
        }

        $id = $import->savePendingImport($data, $fileName);

        return $this->redirect(UrlHelper::cpUrl('field-manager/import/review', ['id' => $id]));
    }

    /**
     * Compares a kept import with this install and shows the import plan.
     */
    public function actionReviewImport(): Response
    {
        $import = FieldManager::$plugin->getImport();
        $id = (string)$this->request->getQueryParam('id', '');
        $pending = $import->getPendingImport($id);

        if (!$pending) {
            Craft::$app->getSession()->setNotice(Craft::t('field-manager', 'That import has expired. Choose the file again.'));

            return $this->redirect(UrlHelper::cpUrl('field-manager/import'));
        }

        return $this->_renderPlan($import->createPlan($pending['data'], $pending['created'] ?? []), $pending['data'], $pending['fileName'], $id);
    }

    /**
     * Applies an import plan with the choices made on the plan screen.
     */
    public function actionApplyImport(): ?Response
    {
        $this->requirePostRequest();

        $import = FieldManager::$plugin->getImport();
        $data = $import->getData((string)$this->request->getRequiredBodyParam('data'));
        $decisions = $this->request->getBodyParam('decisions', []);

        if (!$data || !is_array($decisions)) {
            throw new BadRequestHttpException('Invalid import.');
        }

        // Each field saves through project config one after another, so a large import can outlast PHP's usual time
        // and memory limits. Stopping partway would leave some fields imported with no results page to say which.
        App::maxPowerCaptain();

        $importId = (string)$this->request->getBodyParam('importId', '');
        $plan = $import->createPlan($data, $import->getPendingImport($importId)['created'] ?? []);

        // The plan screen was built from the same data; its hash says what the site looked like then.
        $plan->hash = (string)$this->request->getRequiredBodyParam('hash');
        $result = $import->applyPlan($plan, $decisions, (bool)$this->request->getBodyParam('allowCode', false));

        $fileName = $this->request->getBodyParam('fileName');

        if ($result->error) {
            Craft::$app->getSession()->setError($result->error);

            // The Review step's own URL builds the plan again, and the page puts back the choices made on it.
            if ($import->getPendingImport($importId)) {
                return $this->redirect(UrlHelper::cpUrl('field-manager/import/review', ['id' => $importId]));
            }

            return $this->_renderPlan($import->createPlan($data), $data, is_string($fileName) ? $fileName : null);
        }

        // Once everything's imported there's nothing left to review. After a failure, the Review step stays open.
        if ($importId !== '') {
            if ($result->getIsSuccessful()) {
                $import->deletePendingImport($importId);
            } else {
                $import->savePendingImportResult($importId, $result);
            }
        }

        return $this->renderTemplate('field-manager/import/result', [
            'plan' => $plan,
            'result' => $result,
            'fileName' => is_string($fileName) && $fileName !== '' ? $fileName : null,
            'importId' => $importId !== '' ? $importId : null,
        ]);
    }

    public function actionImport(): ?Response
    {
        $this->requirePostRequest();

        $import = FieldManager::$plugin->getImport();
        $fields = Craft::$app->getRequest()->getBodyParam('fields', []);
        $json = Craft::$app->getRequest()->getBodyParam('data', '{}');
        $data = $import->getData($json);

        if (!is_array($fields)) {
            throw new BadRequestHttpException('Invalid field mapping.');
        }

        if ($data === false) {
            Craft::$app->getSession()->setError(Craft::t('field-manager', 'Could not parse JSON data.'));

            return null;
        }

        $fieldsToImport = $import->prepFieldsForImport($fields, $data);

        if (!$fieldsToImport) {
            Craft::$app->getSession()->setNotice(Craft::t('field-manager', 'No fields imported.'));

            return null;
        }

        $importErrors = $import->import($fieldsToImport);
        $warnings = $import->getWarnings();

        if ($warnings) {
            Craft::$app->getSession()->setNotice(implode(' ', $warnings));
        }

        if (!$importErrors) {
            Craft::$app->getSession()->setSuccess(Craft::t('field-manager', 'Imported {count, plural, =1{# field} other{# fields}}.', [
                'count' => count($fieldsToImport),
            ]));

            return null;
        }

        // Only the fields that failed are shown again, so importing again doesn't repeat the ones that worked.
        $failedFields = array_filter($fieldsToImport, static fn($field) => isset($importErrors[$field['handle'] ?? '']));

        Craft::$app->getSession()->setError(Craft::t('field-manager', 'Imported {imported} of {total} fields. Fix the fields below and import them again.', [
            'imported' => count($fieldsToImport) - count($failedFields),
            'total' => count($fieldsToImport),
        ]));

        return $this->renderTemplate('field-manager/import/map', [
            'fields' => $failedFields,
            'mapData' => $import->getMapData($failedFields),
            'errors' => $importErrors,
        ]);
    }


    // Private Methods
    // =========================================================================

    /**
     * Returns submitted values for attributes that only newer Craft versions have. Those that weren't submitted
     * keep the given field's values.
     */
    private function _newerFieldAttributes(?FieldInterface $field): array
    {
        $values = [];

        foreach (Cloning::newerFieldAttributes() as $attribute) {
            $values[$attribute] = $this->request->getBodyParam($attribute, $field?->$attribute) ?: null;
        }

        return $values;
    }

    /**
     * The import plan screen, with where the file came from and each field type's icon.
     */
    private function _renderPlan(ImportPlan $plan, array $data, ?string $fileName, ?string $importId = null): Response
    {
        // Exports from Field Manager 4.2 on say which versions made them, on every field.
        $source = null;

        foreach ($data as $fieldData) {
            if (is_array($fieldData) && is_array($fieldData['_fieldManager'] ?? null)) {
                $source = $fieldData['_fieldManager'];

                break;
            }
        }

        $icons = [];

        foreach ($plan->items as $item) {
            $icons[$item->key] = Cp::iconSvg(is_subclass_of($item->type, FieldInterface::class) ? $item->type::icon() : 'question');
        }

        return $this->renderTemplate('field-manager/import/plan', [
            'plan' => $plan,
            'json' => Json::encode($data),
            'fileName' => $fileName !== '' ? $fileName : null,
            'importId' => $importId,
            'source' => $source,
            'icons' => $icons,
        ]);
    }

    /**
     * One row per field for the Fields page: where it's used, its fill rate, tags and any Health findings. With
     * `$details`, each row also lists its uses with their fill rates, what Health found about it, and a Matrix or Neo
     * field's entry types or block types, for the page's Used In popovers and flags.
     */
    private function _fieldRows(?array $fillRates, bool $details = false): array
    {
        $plugin = FieldManager::$plugin;
        $usage = $plugin->getUsage();
        $usages = $usage->getFieldUsages();
        $nestedCounts = $usage->getNestedFieldCounts();
        $checks = $plugin->getInsights()->runChecks();
        $flagged = $plugin->getInsights()->getFlaggedFields($checks);
        $findings = $details ? $this->_fieldFindings($checks) : [];
        $translationMethods = $this->_translationMethodOptions();
        $fieldTags = $plugin->getSettings()->fieldTags;
        $rows = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            $fieldUsages = $usages[$field->uid] ?? [];
            $owners = array_values(array_unique(array_map(static fn(array $usage) => $usage['owner'], $fieldUsages)));
            $renamed = array_values(array_filter($fieldUsages, static fn(array $usage) => !empty($usage['label']) || !empty($usage['handle'])));
            $rate = $fillRates['fields'][$field->uid] ?? null;
            $isMissing = $field instanceof MissingField;

            $rows[] = [
                'id' => $field->id,
                'uid' => $field->uid,
                'name' => $field->name,
                'handle' => $field->handle,
                'type' => $isMissing ? $field->expectedType : $field::displayName(),
                'typeClass' => $isMissing ? $field->expectedType : $field::class,
                'icon' => Cp::iconSvg($field::icon()),
                'missing' => $isMissing,
                'usedBy' => Usage::countLayouts($fieldUsages),
                'owners' => $owners,
                'renamedInstances' => count($renamed),
                'nested' => $nestedCounts[$field->id] ?? null,
                'translationMethod' => $field->translationMethod,
                'translationMethodLabel' => $translationMethods[$field->translationMethod] ?? $field->translationMethod,
                'searchable' => (bool)$field->searchable,
                'isMatrix' => $field instanceof Matrix,
                'isNeo' => $field::class === 'benf\\neo\\Field',
                'editUrl' => UrlHelper::cpUrl('settings/fields/edit/' . $field->id),
                'tags' => array_values((array)($fieldTags[$field->uid] ?? [])),
                'fillRate' => $fillRates ? $this->_fillRatePercent($rate) : null,
                'filled' => $rate && $rate['counted'] ? $rate['filled'] : null,
                'total' => $rate && $rate['counted'] ? $rate['total'] : null,
                'flagged' => $flagged[$field->id] ?? [],
            ];

            if ($details) {
                $rows[array_key_last($rows)] += [
                    'uses' => $this->_fieldUses($fieldUsages, $rate),
                    'findings' => $findings[$field->id] ?? [],
                    'nestedTypes' => $this->_nestedTypeNames($field),
                ];
            }
        }

        usort($rows, static fn(array $a, array $b) => strcasecmp($a['name'], $b['name']));

        return $rows;
    }

    /**
     * Where a field is used, each with its fill rate in that layout when fill rates have been counted.
     */
    private function _fieldUses(array $fieldUsages, ?array $rate): array
    {
        return array_map(function(array $usage) use ($rate) {
            $instance = $usage['layoutId'] ? $this->_fillInstance($rate, $usage['layoutId'], $usage['elementUid'] ?? null) : null;

            return $usage + [
                'filled' => $instance['filled'] ?? null,
                'total' => $instance['total'] ?? null,
            ];
        }, $fieldUsages);
    }

    /**
     * Finds the fill rate for one use of a field, which can be in the same layout more than once.
     */
    private function _fillInstance(?array $rate, int $layoutId, ?string $elementUid): ?array
    {
        foreach ($rate['instances'] ?? [] as $instance) {
            // Fill rates counted before 4.2.1 don't say which use they're for.
            if (($instance['layoutId'] ?? null) === $layoutId && (!isset($instance['elementUid']) || $instance['elementUid'] === $elementUid)) {
                return $instance;
            }
        }

        return null;
    }

    /**
     * What each enabled Health check found, worded about the field itself, keyed by field ID. Not being in a layout
     * is left out, since the Used In column already says so.
     *
     * @return array<int, string[]>
     */
    private function _fieldFindings(array $checks): array
    {
        $names = [];

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            $names[$field->id] = $field->name;
        }

        $findings = [];

        foreach ($checks as $handle => $check) {
            if ($handle === Insights::CHECK_UNUSED) {
                continue;
            }

            foreach ($check['items'] ?? [] as $item) {
                $fieldIds = $item['fieldIds'] ?? (isset($item['fieldId']) ? [$item['fieldId']] : []);

                foreach ($fieldIds as $fieldId) {
                    $others = array_map(static fn($id) => $names[$id] ?? '', array_diff($fieldIds, [$fieldId]));

                    $findings[$fieldId][] = match ($handle) {
                        Insights::CHECK_NEVER_FILLED => Craft::t('field-manager', 'Never filled in'),
                        Insights::CHECK_DUPLICATES => Craft::t('field-manager', 'Might duplicate {fields}', ['fields' => implode(', ', $others)]),
                        Insights::CHECK_MISSING_TYPE => Craft::t('field-manager', 'Field type not installed'),
                        Insights::CHECK_NO_INSTRUCTIONS => Craft::t('field-manager', 'No instructions'),
                        Insights::CHECK_HANDLE_STYLE => Craft::t('field-manager', 'Handle not in camelCase'),
                        Insights::CHECK_RELATION_LIMITS => Craft::t('field-manager', 'No relation limit'),
                        default => $check['label'],
                    };
                }
            }
        }

        return $findings;
    }

    /**
     * The names of a Matrix field's entry types or a Neo field's block types.
     *
     * @return string[]
     */
    private function _nestedTypeNames(FieldInterface $field): array
    {
        if ($field instanceof Matrix) {
            return array_map(static fn($type) => $type->name, $field->getEntryTypes());
        }

        if ($field::class === 'benf\\neo\\Field' && method_exists($field, 'getBlockTypes')) {
            return array_map(static fn($type) => $type->name, $field->getBlockTypes());
        }

        return [];
    }

    /**
     * Each field layout as a source on the Fields page, grouped as Craft groups them. Each lists its fields in
     * layout order, with the label, handle and required setting the layout gives them, and how many of the layout's
     * elements have a value for each. Native fields such as Title are left out, since they aren't fields to manage.
     */
    private function _layoutSources(?array $fillRates): array
    {
        $fieldsService = Craft::$app->getFields();
        $sources = [];

        foreach (FieldManager::$plugin->getUsage()->getLayouts(false) as $layout) {
            $instances = [];

            foreach ($layout['tabs'] as $tab) {
                foreach ($tab['fields'] as $item) {
                    if ($item['native']) {
                        continue;
                    }

                    $uid = $fieldsService->getFieldById($item['fieldId'])?->uid;
                    $fill = $this->_fillInstance($fillRates['fields'][$uid] ?? null, $layout['id'], $item['elementUid']);

                    $filled = $fill['filled'] ?? null;
                    $total = $fill['total'] ?? null;

                    $instances[] = [
                        'key' => 'l' . $layout['id'] . '-' . count($instances),
                        'position' => count($instances),
                        'fieldId' => $item['fieldId'],
                        'label' => $item['label'],
                        'name' => $item['name'],
                        'handle' => $item['handle'],
                        'renamed' => $item['renamed'],
                        'required' => $item['required'],
                        'tab' => $tab['name'],
                        'filled' => $filled,
                        'total' => $total,
                        'fillRate' => $filled !== null && $total ? (int)round(min(1, $filled / $total) * 100) : null,
                    ];
                }
            }

            $sources[] = [
                'id' => $layout['id'],
                'label' => $layout['label'],
                'group' => $layout['group'],
                'url' => $layout['url'],
                'usedIn' => $layout['usedIn'],
                'orphaned' => $layout['orphaned'],
                'fields' => $instances,
            ];
        }

        return $sources;
    }

    private function _getFieldSettings(string $type): mixed
    {
        // Field Manager's own forms namespace settings by class; Craft's field screen uses `Html::id()` of it.
        $settings = $this->request->getBodyParam('types.' . $type) ?? $this->request->getBodyParam('types.' . Html::id($type));

        if (is_string($settings)) {
            $decodedSettings = Json::decode($settings);

            if (is_array($decodedSettings)) {
                $settings = $decodedSettings;
            }
        }

        if (is_array($settings)) {
            unset($settings['id'], $settings['uid']);
        }

        return $settings;
    }

    private function _fillRatePercent(?array $rate): ?int
    {
        if (!$rate || !$rate['counted'] || $rate['total'] < 1) {
            return null;
        }

        return (int)round(min(1, $rate['filled'] / $rate['total']) * 100);
    }

    private function _availableFieldHandle(string $handle): string
    {
        $candidate = $handle;
        $i = 2;

        while (Craft::$app->getFields()->getFieldByHandle($candidate)) {
            $candidate = $handle . $i++;
        }

        return $candidate;
    }

    private function _requireField(int $fieldId): FieldInterface
    {
        $field = $fieldId ? Craft::$app->getFields()->getFieldById($fieldId) : null;

        if (!$field) {
            throw new BadRequestHttpException("Invalid field ID: $fieldId");
        }

        return $field;
    }

    private function _requireFieldType(mixed $type): string
    {
        if (!is_string($type) || !in_array($type, Craft::$app->getFields()->getAllFieldTypes(), true)) {
            throw new BadRequestHttpException('Invalid field type.');
        }

        return $type;
    }

    private function _firstErrorMessage(FieldInterface $field, string $fallback): string
    {
        foreach ($field->getErrors() as $errors) {
            foreach ((array)$errors as $error) {
                if (is_string($error) && $error !== '') {
                    return $error;
                }
            }
        }

        return $fallback;
    }

    private function _translationMethodOptions(): array
    {
        return [
            Field::TRANSLATION_METHOD_NONE => Craft::t('app', 'Not translatable'),
            Field::TRANSLATION_METHOD_SITE => Craft::t('app', 'Translate for each site'),
            Field::TRANSLATION_METHOD_SITE_GROUP => Craft::t('app', 'Translate for each site group'),
            Field::TRANSLATION_METHOD_LANGUAGE => Craft::t('app', 'Translate for each language'),
            Field::TRANSLATION_METHOD_CUSTOM => Craft::t('app', 'Custom…'),
        ];
    }
}
