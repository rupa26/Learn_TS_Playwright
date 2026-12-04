import { expect, test } from "playwright/test";

test('Verify the invalid login error message', async ({ page }) => {
  await page.goto("https://wingify.com/free-trial/");
  await page.locator('#free-trial-step1-email').fill('abc@gmail.com');
  await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').click();
  await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').click();
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('#free-trial-step1-error')).toContainText(`gmail.com doesn't look like a business domain. Please use your business email.`);
});