<?php

declare(strict_types=1);

namespace Tests\Support;

use Craft;
use craft\elements\User;
use craft\web\Controller;
use craft\web\Request;
use craft\web\Response;
use craft\web\View;
use Throwable;
use verbb\fieldmanager\controllers\AuditController;
use verbb\fieldmanager\controllers\BaseController;
use verbb\fieldmanager\controllers\SettingsController;
use verbb\fieldmanager\FieldManager;
use yii\web\HttpException;

/**
 * Runs Field Manager controller actions through `runAction()` so Craft's login, CSRF,
 * CP-request and admin checks in `beforeAction()` all apply.
 */
final class CpActionRequest
{
    /**
     * Template variables of a `renderTemplate()` response, without rendering it.
     */
    public static function templateVariables(?Response $response): ?array
    {
        $behavior = $response?->getBehavior(\craft\web\TemplateResponseBehavior::NAME);

        return $behavior instanceof \craft\web\TemplateResponseBehavior ? $behavior->variables : null;
    }

    /**
     * @return array{status: int, response: ?Response, exception: ?Throwable}
     */
    public static function run(
        string $route,
        ?User $identity,
        array $body = [],
        bool $cp = true,
        bool $allowAdminChanges = true,
        bool $validCsrf = true,
        array $query = [],
    ): array {
        [$controllerId, $actionId] = explode('/', $route, 2);

        return self::within($identity, function(Request $request) use ($controllerId, $actionId, $body, $validCsrf, $query): array {
            $request->setBodyParams($body + [$request->csrfParam => $validCsrf ? $request->getCsrfToken() : 'invalid']);
            $request->setQueryParams($query);
            $controller = self::controller($controllerId);

            try {
                $response = $controller->runAction($actionId);

                return ['status' => $response instanceof Response ? $response->getStatusCode() : 200, 'response' => $response instanceof Response ? $response : null, 'exception' => null];
            } catch (HttpException $exception) {
                return ['status' => $exception->statusCode, 'response' => null, 'exception' => $exception];
            }
        }, $cp, $allowAdminChanges, 'actions/field-manager/' . $route);
    }

    /**
     * Runs a callback inside a simulated web request for the given identity, restoring the console app afterwards.
     */
    public static function within(?User $identity, callable $callback, bool $cp = true, bool $allowAdminChanges = true, string $path = 'field-manager'): mixed
    {
        $app = Craft::$app;
        $general = $app->getConfig()->getGeneral();
        $original = ['request' => $app->request, 'response' => $app->response, 'user' => $app->user];
        $originalAdminChanges = $general->allowAdminChanges;
        $originalController = $app->controller;
        $view = $app->getView();
        $mode = $view->getTemplateMode();

        try {
            $general->allowAdminChanges = $allowAdminChanges;
            self::bootstrapWebOnlyModules();

            $request = new class(['isCpRequest' => $cp, 'isConsoleRequest' => false, 'enableCookieValidation' => false]) extends Request {
                public function getMethod(): string
                {
                    return 'POST';
                }
            };
            $request->setScriptUrl('/index.php');
            $request->setHostInfo('https://field-manager-tests.example.test');
            $request->setScriptFile(CRAFT_WEB_ROOT . '/index.php');
            $request->setUrl('/index.php?p=' . ($cp ? 'admin/' : '') . $path);
            $request->getHeaders()->set('Accept', 'application/json');
            $app->set('request', $request);
            $app->set('response', new Response());

            $user = new class extends \craft\console\User {
                public string $idParam = '__id';

                public function getRemainingSessionTime(): int
                {
                    return -1;
                }

                public function getImpersonator(): ?User
                {
                    return null;
                }

                // Craft's web user throws this for JSON requests from guests.
                public function loginRequired($checkAjax = true, $checkAcceptHeader = true): never
                {
                    throw new \yii\web\ForbiddenHttpException('Login Required');
                }
            };
            $user->setIdentity($identity);
            $app->set('user', $user);
            $view->setTemplateMode($cp ? View::TEMPLATE_MODE_CP : View::TEMPLATE_MODE_SITE);

            return $callback($request);
        } finally {
            $general->allowAdminChanges = $originalAdminChanges;
            $app->controller = $originalController;
            $view->setTemplateMode($mode);

            foreach ($original as $id => $component) {
                $app->set($id, $component);
            }
        }
    }

    private static bool $webOnlyModulesBootstrapped = false;

    /**
     * nystudio107's code editor (used by CKEditor's field settings) only bootstraps in a web app, so it's
     * missing from this console-backed harness. Run its own setup, skipping just that web-app check.
     */
    private static function bootstrapWebOnlyModules(): void
    {
        if (self::$webOnlyModulesBootstrapped || !class_exists(\nystudio107\codeeditor\CodeEditor::class)) {
            return;
        }

        self::$webOnlyModulesBootstrapped = true;
        $module = new \nystudio107\codeeditor\CodeEditor(\nystudio107\codeeditor\CodeEditor::ID, Craft::$app);
        \nystudio107\codeeditor\CodeEditor::setInstance($module);

        foreach (['configureModule', 'registerComponents', 'registerEventHandlers'] as $method) {
            (new \ReflectionMethod($module, $method))->invoke($module);
        }

        // View memoises template roots per mode; clear them so the module's root is picked up.
        (new \ReflectionProperty(View::class, '_templateRoots'))->setValue(Craft::$app->getView(), null);
    }

    private static function controller(string $id): Controller
    {
        return match ($id) {
            'base' => new BaseController('base', FieldManager::$plugin),
            'audit' => new AuditController('audit', FieldManager::$plugin),
            'health' => new \verbb\fieldmanager\controllers\HealthController('health', FieldManager::$plugin),
            'fields' => new \verbb\fieldmanager\controllers\FieldsController('fields', FieldManager::$plugin),
            'settings' => new SettingsController('settings', FieldManager::$plugin),
            default => throw new \InvalidArgumentException('Unknown Field Manager controller: ' . $id),
        };
    }
}
