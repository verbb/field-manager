<?php

// Browser fixtures for the CP screens. Runs in the owned DDEV project after a clean install, then keeps
// run.php's runtime lock until the Playwright run on the host says it has finished.
require __DIR__ . '/verify.php';

use craft\elements\Entry;
use craft\fieldlayoutelements\CustomField;
use craft\fieldlayoutelements\entries\EntryTitleField;
use craft\fields\Matrix;
use craft\fields\PlainText;
use craft\models\EntryType;
use craft\models\FieldLayout;
use craft\models\FieldLayoutTab;
use craft\models\Section;
use craft\models\Section_SiteSettings;
use verbb\fieldmanager\FieldManager;

$save = static function($model, callable $save) {
    if (!$save($model)) {
        throw new RuntimeException(json_encode($model->getErrors()));
    }

    return $model;
};
$fields = Craft::$app->getFields();
$entries = Craft::$app->getEntries();

$field = static fn(string $type, array $config) => $save($fields->createField(['type' => $type] + $config), $fields->saveField(...));
$layout = static function(array $layoutFields, bool $title = false): FieldLayout {
    $layout = new FieldLayout(['type' => Entry::class]);
    $tab = new FieldLayoutTab(['name' => 'Content', 'layout' => $layout]);
    $elements = array_map(static fn($field) => new CustomField($field), $layoutFields);
    $tab->setElements($title ? [new EntryTitleField(['required' => true]), ...$elements] : $elements);
    $layout->setTabs([$tab]);

    return $layout;
};

$summary = $field(PlainText::class, ['name' => 'Summary', 'handle' => 'summary', 'charLimit' => 120, 'instructions' => 'A short summary.']);
$summaryDuplicate = $field(PlainText::class, ['name' => 'Summary 2', 'handle' => 'summary2', 'charLimit' => 120, 'instructions' => 'A short summary.']);
$body = $field(PlainText::class, ['name' => 'Body', 'handle' => 'body', 'multiline' => true, 'instructions' => 'The article body.']);
$lonely = $field(PlainText::class, ['name' => 'Lonely Field', 'handle' => 'lonelyField', 'instructions' => 'Not used anywhere.']);
$replacement = $field(PlainText::class, ['name' => 'Replacement Body', 'handle' => 'replacementBody', 'multiline' => true, 'instructions' => 'Takes over from Body.']);
$heading = $field(PlainText::class, ['name' => 'Heading', 'handle' => 'heading', 'instructions' => 'Block heading.']);

$block = new EntryType(['name' => 'Text Block', 'handle' => 'textBlock']);
$block->setFieldLayout($layout([$heading]));
$save($block, $entries->saveEntryType(...));
$builder = $field(Matrix::class, ['name' => 'Page Builder', 'handle' => 'pageBuilder', 'instructions' => 'Page content.', 'entryTypes' => [$block]]);

$article = new EntryType(['name' => 'Article', 'handle' => 'article']);
$article->setFieldLayout($layout([$summary, $body, $summaryDuplicate, $builder], true));
$save($article, $entries->saveEntryType(...));

$section = new Section([
    'name' => 'Articles',
    'handle' => 'articles',
    'type' => Section::TYPE_CHANNEL,
    'siteSettings' => [new Section_SiteSettings(['siteId' => Craft::$app->getSites()->getPrimarySite()->id, 'hasUrls' => false])],
]);
$section->setEntryTypes([$article]);
$save($section, $entries->saveSection(...));

foreach ([['First article', 'Filled in'], ['Second article', '']] as [$title, $summaryValue]) {
    $entry = new Entry(['sectionId' => $section->id, 'typeId' => $article->id, 'title' => $title]);
    $entry->setFieldValues(['summary' => $summaryValue, 'body' => 'Body copy']);
    $save($entry, Craft::$app->getElements()->saveElement(...));
}

FieldManager::$plugin->getInsights()->calculateFillRates();

// A long-lived fixture lease doesn't reach Craft's after-request event, so write project config now.
Craft::$app->getProjectConfig()->flush();

$ids = static fn($field) => ['id' => $field->id, 'uid' => $field->uid, 'name' => $field->name, 'handle' => $field->handle];
$metadata = [
    'runId' => null,
    'url' => 'https://' . getenv('DDEV_SITENAME') . '.ddev.site',
    'fields' => [
        'summary' => $ids($summary),
        'summaryDuplicate' => $ids($summaryDuplicate),
        'body' => $ids($body),
        'lonely' => $ids($lonely),
        'replacement' => $ids($replacement),
        'heading' => $ids($heading),
        'builder' => $ids($builder),
    ],
    'articleEntryTypeId' => $article->id,
];

$runId = null;

foreach ($argv as $argument) {
    if (str_starts_with($argument, '--browser-run=')) {
        $runId = substr($argument, 14);
    }
}

$metadata['runId'] = $runId;
file_put_contents(dirname(__DIR__, 2) . '/.cache/verbb-tests/browser.json', json_encode($metadata, JSON_PRETTY_PRINT));
echo "Seeded disposable Craft browser fixtures.\n";

// Keep run.php's exclusive runtime lock until the host browser process finishes.
if ($runId !== null) {
    $done = dirname(__DIR__, 2) . '/.cache/verbb-tests/browser-done-' . $runId;
    $deadline = time() + 900;

    while (!is_file($done)) {
        if (time() > $deadline) {
            throw new RuntimeException('Browser run did not release its runtime lease');
        }

        usleep(250_000);
    }
}
