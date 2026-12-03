# Learning Playwright Project

A learning workspace for Playwright and browser automation using JavaScript and TypeScript.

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
├── 02_Test_annotations/       Test and describe annotations
├── 03_Playwright_Codgen/      Tests created with Playwright Codegen
└── 04_BCP/                    Standalone Playwright browser scripts
```

The Playwright configuration is in `playwright.config.ts`. Tests run by default in Chromium, Firefox, and WebKit.

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/01_Playwright_basic/example.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## Run a Standalone JavaScript Script

The browser lifecycle example can be run directly with Node.js:

```bash
node tests/04_BCP/08_BCP_example.spec.js
```

This example launches Chromium, creates a browser context and page, then closes them in reverse order.

## Useful Commands

```bash
npx playwright codegen
npx playwright test --project=chromium
npx playwright test --debug
npx playwright test --reporter=line
```
