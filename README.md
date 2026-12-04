# Learning Playwright Project

A learning workspace for Playwright browser automation using JavaScript and TypeScript.

## Prerequisites

- [Node.js](https://nodejs.org/) installed
- npm installed
- Playwright browser binaries installed

## Setup

```bash
npm install
npx playwright install
```

## Project Structure

```text
tests/
├── 01_Playwright_basic/       Basic browser, context, and page examples
├── 02_Test_annotations/       Test.only, skip, fail, fixme, and describe examples
├── 03_Playwright_Codgen/      Tests created with Playwright Codegen
├── 04_BCP/                    Browser context and browser project examples
└── 05_Locators/               Navigation and element locator examples

login-page/                    Standalone HTML, CSS, and JavaScript login page
playwright.config.ts           Playwright project and browser configuration
```

The Playwright configuration runs tests in Chromium, Firefox, and WebKit unless a project is selected.

## Run Tests

Run every test in the `tests` folder:

```bash
npx playwright test tests
```

Run all tests in Chromium only:

```bash
npx playwright test tests --project=chromium
```

Run a single test file:

```bash
npx playwright test tests/01_Playwright_basic/example.spec.ts --project=chromium
```

Run a complete test folder:

```bash
npx playwright test tests/05_Locators --project=chromium
```

Run tests with a visible browser:

```bash
npx playwright test tests --project=chromium --headed
```

List all discovered tests:

```bash
npx playwright test --list
```

View the HTML report:

```bash
npx playwright show-report
```

## Test Discovery

Playwright automatically discovers files with these patterns:

- `*.spec.ts`
- `*.spec.js`
- `*.test.ts`
- `*.test.js`

Plain `.ts` files containing standalone scripts are not discovered as test files.

## Test Annotations

- `test.only()` runs only the focused test.
- `test.skip()` skips a test.
- `test.fail()` marks an expected failure.
- `test.fixme()` marks a test that needs to be fixed later.
- `test.describe()` groups related tests.

Use `test()` instead of `test.only()` when all tests should run.

## Open the Login Page Locally

```bash
cd login-page
python3 -m http.server 4173
```

Then open `https://login-page-rr-smoky-kappa.vercel.app/`.

## Generate Tests

Open Playwright Codegen:

```bash
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
```

## Useful Commands

```bash
npx playwright test --debug
npx playwright test --reporter=line
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --workers=1
```
