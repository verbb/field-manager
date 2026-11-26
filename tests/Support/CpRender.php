<?php

declare(strict_types=1);

namespace Tests\Support;

use Craft;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;
use verbb\fieldmanager\controllers\BaseController;
use verbb\fieldmanager\FieldManager;

/**
 * Renders a Field Manager CP template as an admin inside a simulated CP web request, with a
 * controller in place for `{% requireAdmin %}`.
 *
 * Craft's own `_layouts/cp` needs a session, which a console process can't have, so only that
 * outer chrome is replaced with a stub. Field Manager's templates and layouts render for real.
 */
final class CpRender
{
    private const CP_LAYOUT_STUB = '<main>{% block actionButton %}{% endblock %}{% block content %}{% endblock %}</main>';

    public static function template(string $template, array $variables = []): string
    {
        return CpActionRequest::within(AdminUser::findAdmin(), function() use ($template, $variables): string {
            $app = Craft::$app;
            $app->controller = new BaseController('base', FieldManager::$plugin);
            $twig = $app->getView()->getTwig();
            $loader = $twig->getLoader();
            $twig->setLoader(new ChainLoader([new ArrayLoader(['_layouts/cp' => self::CP_LAYOUT_STUB]), $loader]));

            try {
                return $app->getView()->renderTemplate($template, $variables);
            } finally {
                $twig->setLoader($loader);
            }
        });
    }
}
