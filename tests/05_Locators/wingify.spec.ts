import { expect, Locator, test } from "playwright/test";

test('Verify the invalid login error message', async ({ page }) => {
  await page.goto("https://wingify.com/free-trial/");
  let emailInput :Locator = await page.locator('#free-trial-step1-email');
  await emailInput.fill('abc@gmail.com');
  let marketingConsentCheckbox :Locator = await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
  await marketingConsentCheckbox.click();
  let gdprConsentCheckbox :Locator = await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
  await gdprConsentCheckbox.click();
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('#free-trial-step1-error')).toContainText(`gmail.com doesn't look like a business domain. Please use your business email.`);
});