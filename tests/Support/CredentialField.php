<?php

declare(strict_types=1);

namespace Tests\Support;

use craft\fields\PlainText;

/**
 * A field type with credential-like settings, as some third-party field types have.
 */
class CredentialField extends PlainText
{
    public ?string $apiKey = null;
    public ?string $client_secret = null;
    public ?string $accessToken = null;
    public array $service = [];
    public ?string $tokenFormat = null;
}
