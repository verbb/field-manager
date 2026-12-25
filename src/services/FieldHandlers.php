<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\base\FieldHandlerInterface;
use verbb\fieldmanager\events\RegisterFieldHandlersEvent;
use verbb\fieldmanager\integrations\fields\Assets;
use verbb\fieldmanager\integrations\fields\Categories;
use verbb\fieldmanager\integrations\fields\CkEditor;
use verbb\fieldmanager\integrations\fields\ContentBlock;
use verbb\fieldmanager\integrations\fields\Entries;
use verbb\fieldmanager\integrations\fields\Hyper;
use verbb\fieldmanager\integrations\fields\Link;
use verbb\fieldmanager\integrations\fields\Matrix;
use verbb\fieldmanager\integrations\fields\Neo;
use verbb\fieldmanager\integrations\fields\Position;
use verbb\fieldmanager\integrations\fields\SuperTable;
use verbb\fieldmanager\integrations\fields\Tags;
use verbb\fieldmanager\integrations\fields\Users;

use Craft;
use craft\base\FieldInterface;

use yii\base\Component;
use yii\base\InvalidConfigException;

/**
 * Field-type handlers teach Field Manager how to export, import and clone field types with nested
 * definitions or external configuration. Fields without a handler are copied as plain settings.
 */
class FieldHandlers extends Component
{
    // Constants
    // =========================================================================

    /**
     * @event RegisterFieldHandlersEvent Lets plugins add handlers for their own field types.
     *
     * ```php
     * Event::on(FieldHandlers::class, FieldHandlers::EVENT_REGISTER_FIELD_HANDLERS, function(RegisterFieldHandlersEvent $event) {
     *     $event->handlers[] = MyFieldHandler::class;
     * });
     * ```
     */
    public const EVENT_REGISTER_FIELD_HANDLERS = 'registerFieldHandlers';


    // Properties
    // =========================================================================

    /**
     * @var FieldHandlerInterface[]|null Indexed by field class.
     */
    private ?array $_handlers = null;


    // Public Methods
    // =========================================================================

    /**
     * @return FieldHandlerInterface[] Indexed by the field class each handles.
     */
    public function getAllHandlers(): array
    {
        if ($this->_handlers !== null) {
            return $this->_handlers;
        }

        $event = new RegisterFieldHandlersEvent([
            'handlers' => [
                Matrix::class,
                SuperTable::class,
                Neo::class,
                CkEditor::class,
                Position::class,
                Assets::class,
                Entries::class,
                Categories::class,
                Tags::class,
                Users::class,
                Link::class,
                ContentBlock::class,
                Hyper::class,
            ],
        ]);

        $this->trigger(self::EVENT_REGISTER_FIELD_HANDLERS, $event);

        $this->_handlers = [];

        foreach ($event->handlers as $class) {
            if (!is_string($class) || !is_subclass_of($class, FieldHandlerInterface::class)) {
                throw new InvalidConfigException("Field handler $class must implement " . FieldHandlerInterface::class . '.');
            }

            $this->_handlers[$class::fieldType()] = Craft::createObject($class);
        }

        return $this->_handlers;
    }

    /**
     * Returns the handler for a field or field class, falling back to a handler that copies plain settings.
     */
    public function getHandler(FieldInterface|string $field): FieldHandlerInterface
    {
        $type = is_string($field) ? $field : $field::class;
        $handlers = $this->getAllHandlers();

        if (isset($handlers[$type])) {
            return $handlers[$type];
        }

        // Subclasses (such as a plugin's Matrix-based field) use their parent's handler. Parents are only
        // looked up for registered field types, so import data can't make this autoload an arbitrary class.
        if (!is_string($field) || in_array($type, Craft::$app->getFields()->getAllFieldTypes(), true)) {
            foreach (class_parents($type) ?: [] as $parent) {
                if (isset($handlers[$parent])) {
                    return $handlers[$parent];
                }
            }
        }

        return new class () extends FieldHandler {
            public static function fieldType(): string
            {
                return '';
            }
        };
    }
}
