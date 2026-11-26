<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\Settings;

use Craft;
use craft\base\Field;
use craft\base\FieldInterface;
use craft\fields\MissingField;
use craft\fields\PlainText;
use craft\helpers\ArrayHelper;
use craft\helpers\Json;
use craft\web\Controller;

use yii\web\BadRequestHttpException;
use yii\web\Response;

class BaseController extends Controller
{
    // Public Methods
    // =========================================================================

    public function beforeAction($action): bool
    {
        if (!parent::beforeAction($action)) {
            return false;
        }

        $this->requireCpRequest();
        $this->requireAdmin();

        return true;
    }

    public function actionIndex(): Response
    {
        $variables = [];
        $variables['getUnusedFields'] = FieldManager::$plugin->getService()->getUnusedFields();

        return $this->renderTemplate('field-manager/index', $variables);
    }

    public function actionSettings(): Response
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();

        return $this->renderTemplate('field-manager/settings', [
            'settings' => $settings,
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
        ]);

        if (!FieldManager::$plugin->getService()->cloneField($field, $originField)) {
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
        ]);

        if (!$fieldsService->saveField($field)) {
            return $this->asFailure($this->_firstErrorMessage($field, Craft::t('field-manager', 'Couldn’t save the field.')), [
                'errors' => $field->getErrors(),
            ]);
        }

        return $this->asSuccess();
    }

    public function actionExport(): ?Response
    {
        $this->requirePostRequest();

        $fields = $this->request->getParam('selectedFields');
        $download = $this->request->getParam('download');

        if (is_array($fields) && $fields) {
            $fieldsObj = FieldManager::$plugin->getExport()->export($fields);

            // Values are written as they're stored. JSON_NUMERIC_CHECK used to turn option values
            // like "01" or "1.50" into numbers, which changed them on import.
            $json = Json::encode($fieldsObj, JSON_PRETTY_PRINT);

            if ($download) {
                Craft::$app->getResponse()->sendContentAsFile($json, 'export.json');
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

    private function _getFieldSettings(string $type): mixed
    {
        $settings = $this->request->getBodyParam('types.' . $type);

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
