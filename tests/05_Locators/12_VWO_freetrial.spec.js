import{test, expect} from '@playwright/test'

test('Verify the invalid login error message', async ({ page }) => {

    await page.goto("https://wingify.com/free-trial/",{
        referer : "https://google.com/",
        waitUntil : "networkidle"
    });
let emailInput = await page.locator('//input[@id="free-trial-step1-email"]');
await emailInput.fill('abcd');
await page.locator('//input[@id="free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox"]').check();
await page.locator('//input[@id="free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox"]').check();
await page.locator('//button[@data-qa="page-su-submit"]').first().click();
let errorMessage = await page.locator('//*[@id="free-trial-step1"]/div[1]/div');
await expect(errorMessage).toContainText(`The email address you entered is incorrect`);


});
  