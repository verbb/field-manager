<?php

declare(strict_types=1);

use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;

/*
 * Tags organise fields on the Fields page (#81). The tag list and the field-to-tags map are plugin settings,
 * so they're stored in project config.
 */

function resetTags(): void
{
    Craft::$app->getPlugins()->savePluginSettings(FieldManager::$plugin, ['fieldTags' => [], 'tags' => []]);
}

it('adds tags to fields and lists new ones in the tag list', function() {
    $tags = FieldManager::$plugin->getTags();
    $field = Fixtures::plainText();

    try {
        $result = CpActionRequest::run('base/save-tags', AdminUser::findAdmin(), ['fieldIds' => [$field->id], 'add' => ['SEO', ' Legacy ']]);

        expect($result['exception'])->toBeNull()
            ->and($tags->getFieldTags($field->uid))->toBe(['SEO', 'Legacy'])
            ->and(array_column($tags->getAllTags(), 'name'))->toBe(['SEO', 'Legacy'])
            ->and(array_column($tags->getAllTags(), 'count'))->toBe([1, 1]);

        CpActionRequest::run('base/save-tags', AdminUser::findAdmin(), ['fieldIds' => [$field->id], 'remove' => ['SEO']]);

        expect($tags->getFieldTags($field->uid))->toBe(['Legacy'])
            ->and(array_column($tags->getAllTags(), 'count'))->toBe([0, 1]);
    } finally {
        resetTags();
    }
});

it('creates a tag with a colour before any field has it', function() {
    try {
        $result = CpActionRequest::run('base/create-tag', AdminUser::findAdmin(), ['name' => 'Commerce', 'color' => 'emerald']);

        expect($result['exception'])->toBeNull()
            ->and(FieldManager::$plugin->getTags()->getAllTags())->toBe([['name' => 'Commerce', 'color' => 'emerald', 'count' => 0]]);

        // An unknown colour is stored without one.
        FieldManager::$plugin->getTags()->createTag('Plain', 'not-a-colour');
        expect(FieldManager::$plugin->getTags()->getAllTags()[1]['color'])->toBeNull();
    } finally {
        resetTags();
    }
});

it('renames and deletes tags on the fields that have them', function() {
    $tags = FieldManager::$plugin->getTags();
    $first = Fixtures::plainText();
    $second = Fixtures::plainText();

    try {
        $tags->saveFieldTags([$first->uid, $second->uid], ['Old', 'Gone'], []);

        $settings = $tags->prepareTagSettings([
            ['name' => 'New', 'color' => 'red', 'original' => 'Old'],
            ['name' => 'Added', 'color' => '', 'original' => null],
        ]);

        expect($settings['tags'])->toBe([['name' => 'New', 'color' => 'red'], ['name' => 'Added', 'color' => null]])
            ->and($settings['fieldTags'][$first->uid])->toBe(['New'])
            ->and($settings['fieldTags'][$second->uid])->toBe(['New']);
    } finally {
        resetTags();
    }
});

it('saves the Tags settings page, carrying renames over to fields', function() {
    $tags = FieldManager::$plugin->getTags();
    $field = Fixtures::plainText();

    try {
        $tags->saveFieldTags([$field->uid], ['Draft'], []);

        // The settings save before Craft sets its success flash, which needs a session this console harness lacks.
        try {
            CpActionRequest::run('settings/save-settings', AdminUser::findAdmin(), [
                'settings' => ['tagRows' => ['t0' => ['name' => 'Final', 'color' => 'blue']]],
            ]);
        } catch (\craft\errors\MissingComponentException) {
        }

        $settings = FieldManager::$plugin->getSettings();
        expect($settings->tags)->toBe([['name' => 'Final', 'color' => 'blue']])
            ->and($settings->fieldTags[$field->uid])->toBe(['Final']);
    } finally {
        resetTags();
    }
});

it('forgets a deleted field’s tags', function() {
    $tags = FieldManager::$plugin->getTags();
    $field = Fixtures::plainText();

    try {
        $tags->saveFieldTags([$field->uid], ['Temporary'], []);
        Craft::$app->getFields()->deleteField($field);

        expect(FieldManager::$plugin->getSettings()->fieldTags)->not->toHaveKey($field->uid);
    } finally {
        resetTags();
    }
});
