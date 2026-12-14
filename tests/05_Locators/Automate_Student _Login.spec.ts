import {test , expect} from '@playwright/test'

test('Automate Student Login', async ({ page }) => {
    await page. goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    await page.locator('input[id="email"]').fill("rr@gmail.com");
    await page.locator('input[id="password"]').fill("Test123");
    await page.locator('button[data-testid="login-button"]').click();
});
