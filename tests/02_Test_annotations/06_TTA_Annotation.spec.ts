import { test , expect } from '@playwright/test'

test('Verify', async ({ page }) => {});

test.skip('Verify the skipped login functionality', async ({ page }) => {
    // skip the test case
});

test.only('Verify the only login functionality', async ({ page }) => {
// only this test case will run
});

test.fail('Verify the failed login functionality', async ({ page }) => {
    // this test case is expected to fail
});

test.fixme('Verify the fixme functionality ', async ({ page }) => {
    // this test case is expected to fail, but we want to fix it later
});
test('Verify the TheTestingAcademy works', () => {
    test.slow();
    console.log(test.info().timeout);
});