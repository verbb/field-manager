import { defineConfig, devices } from '@playwright/test';
import fs from 'node:fs';

// The disposable Craft app seeded by `ddev test --task=browser` (see tests/browser-cp/run.mjs).
const fixture = JSON.parse(fs.readFileSync('.cache/verbb-tests/browser.json', 'utf8'));

export default defineConfig({
    testDir: './tests/browser-cp',
    fullyParallel: false,
    workers: 1,
    timeout: 60_000,
    reporter: 'line',
    outputDir: 'test-results/craft-cp',
    use: { baseURL: fixture.url, ignoreHTTPSErrors: true, trace: 'retain-on-failure' },
    projects: [
        // Craft ties a session to the user agent it signed in with, so both projects use the same device.
        { name: 'setup', testMatch: /auth\.setup\.ts/, use: { ...devices['Desktop Chrome'] } },
        {
            name: 'craft-chromium',
            dependencies: ['setup'],
            use: { ...devices['Desktop Chrome'], storageState: 'test-results/.auth/admin.json' },
        },
    ],
});
