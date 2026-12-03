import { test, expect } from '@playwright/test'

test.describe.parallel('login scenarios', () => {
    test('Verify the valid credentials login', async ({ page }) => {
        await page.goto("https://sdet.live");
    });

    test('Verify the invalid credentials login ', async ({ page }) => {
        await page.goto("https://sdet.live");
    });
    test.fixme('Verify the fixme functionality 2', async ({ page }) => {
        //
    });
    test.skip('Verify the skipped login functionality', async ({ page }) => {
        //
    });
});