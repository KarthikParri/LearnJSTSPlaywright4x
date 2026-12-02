import { test } from '@playwright/test';

async function getExample() {
    return 'abc';
}

test('user say hello', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await getExample();
});