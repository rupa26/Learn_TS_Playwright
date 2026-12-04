import { test , expect } from '@playwright/test'

test('Verify', async ({ page }) => {});

test.skip('Verify the skipped login functionality', async ({ page }) => {
    // skip the test case
});

test('Verify the only login functionality', async ({ page }) => {
// this test case will also run
});

test.fail('Verify the failed login functionality', async ({ page }) => {
    // this test case is expected to fail
    expect(1).toBe(2);
});

test.fixme('Verify the fixme functionality ', async ({ page }) => {
    // this test case is expected to fail, but we want to fix it later
});
test('Verify the TheTestingAcademy works', () => {
    test.slow();
    console.log(test.info().timeout);
});