import { test as setup } from '@playwright/test';
import { login } from './support';

// Signs in once and saves the session: Craft rate-limits repeated sign-ins from one address.
setup('sign in as the admin', async ({ page }) => {
    await login(page);
    await page.context().storageState({ path: 'test-results/.auth/admin.json' });
});
