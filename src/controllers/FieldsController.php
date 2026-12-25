<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\services\Cloning;

use Craft;
use craft\base\Field;
use craft\base\FieldInterface;
use craft\controllers\FieldsController as CraftFieldsController;
use craft\fields\Matrix;
use craft\fields\MissingField;
use craft\helpers\Html;
use craft\web\CpScreenResponseBehavior;
use craft\web\View;

use yii\web\BadRequestHttpException;
use yii\web\Response;

use benf\neo\Field as NeoField;

/**
 * Cloning a field in Craft's own field editor.
 */
class FieldsController extends BaseCpController
{
    // Properties
    // =========================================================================

    protected array $writeActions = ['clone', 'save-clone'];


    // Public Methods
    // =========================================================================

    /**
     * Craft's field editor, filled in from another field, for saving a copy of it. Field Manager adds the choices
     * Craft's screen doesn't have, and saves the copy itself so a Matrix field's entry types are handled.
     */
    public function actionClone(): Response
    {
        $origin = $this->_requireField((int)$this->request->getRequiredParam('fieldId'));

        if ($origin instanceof MissingField) {
            throw new BadRequestHttpException('Fields whose type isn’t installed can’t be cloned.');
        }

        $clone = Craft::$app->getFields()->createField([
            'type' => $origin::class,
            'name' => Craft::t('field-manager', '{name} Copy', ['name' => $origin->name]),
            'handle' => $origin->handle . 'Copy',
            'instructions' => $origin->instructions,
            'searchable' => $origin->searchable,
            'translationMethod' => $origin->translationMethod,
            'translationKeyFormat' => $origin->translationKeyFormat,
            'settings' => $origin->getSettings(),
        ]);

        // Neo's block types aren't in its settings, and its editor needs them to work.
        if ($clone instanceof NeoField) {
            $clone->setGroups($origin->getGroups());
            $clone->setBlockTypes($origin->getBlockTypes());
        }

        foreach (Cloning::newerFieldAttributes() as $attribute) {
            $clone->$attribute = $origin->$attribute;
        }

        // Craft's own field screen, with its admin checks, run on the clone.
        $craftController = new CraftFieldsController('fields', Craft::$app);

        /** @var Response|CpScreenResponseBehavior $response */
        $response = $craftController->runAction('edit-field', ['field' => $clone]);
        $craftContent = $response->contentHtml;

        $response
            ->title(Craft::t('field-manager', 'Clone “{name}”', ['name' => $origin->name]))
            ->action('field-manager/fields/save-clone')
            ->redirectUrl('field-manager')
            ->altActions([])
            ->submitButtonLabel(Craft::t('field-manager', 'Clone field'))
            ->contentHtml(fn() => $this->getView()->renderTemplate('field-manager/fields/_clone', [
                'origin' => $origin,
                'isMatrix' => $origin instanceof Matrix,
            ], View::TEMPLATE_MODE_CP) . (is_callable($craftContent) ? $craftContent() : (string)$craftContent));

        return $response;
    }

    /**
     * Saves the clone screen as a new field, copying a Matrix field's entry types unless they're shared.
     */
    public function actionSaveClone(): Response
    {
        $this->requirePostRequest();

        $origin = $this->_requireField((int)$this->request->getRequiredBodyParam('originFieldId'));
        $type = $this->request->getRequiredBodyParam('type');

        if (!is_string($type) || !in_array($type, Craft::$app->getFields()->getAllFieldTypes(), true)) {
            throw new BadRequestHttpException('Invalid field type.');
        }

        $config = [
            'type' => $type,
            'name' => $this->request->getBodyParam('name'),
            'handle' => $this->request->getBodyParam('handle'),
            'instructions' => $this->request->getBodyParam('instructions'),
            'searchable' => (bool)$this->request->getBodyParam('searchable', true),
            'translationMethod' => $this->request->getBodyParam('translationMethod', Field::TRANSLATION_METHOD_NONE),
            'translationKeyFormat' => $this->request->getBodyParam('translationKeyFormat'),
            'settings' => $this->request->getBodyParam(sprintf('types.%s', Html::id($type))),
        ];

        // Craft's screen has tip and warning inputs from Craft 5.12 on; older versions don't have the properties.
        foreach (['tip', 'warning'] as $property) {
            if (property_exists(Field::class, $property)) {
                $config[$property] = $this->request->getBodyParam($property);
            }
        }

        $field = Craft::$app->getFields()->createField($config);
        $shareEntryTypes = $this->request->getBodyParam('entryTypes') === 'share';

        if (!FieldManager::$plugin->getCloning()->cloneField($field, $origin, $shareEntryTypes, true)) {
            return $this->asModelFailure($field, Craft::t('field-manager', 'Couldn’t clone the field.'), 'field');
        }

        return $this->asModelSuccess($field, Craft::t('field-manager', 'Field cloned.'), 'field');
    }


    // Private Methods
    // =========================================================================

    private function _requireField(int $fieldId): FieldInterface
    {
        $field = $fieldId ? Craft::$app->getFields()->getFieldById($fieldId) : null;

        if (!$field) {
            throw new BadRequestHttpException("Invalid field ID: $fieldId");
        }

        return $field;
    }
}
