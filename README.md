# QA Bootcamp Week 2 – Playwright Test Suite

This repository contains automated UI and API tests developed during Week 2 of the QA Bootcamp.

The project uses TypeScript and Playwright to practise software testing against the Practice Software Testing (Toolshop) application and REST API. It also includes a flakiness exercise focused on identifying, diagnosing and fixing unreliable automated tests.

## Technologies Used

- TypeScript
- Playwright
- Node.js
- Toolshop REST API

## Prerequisites

Before getting started, install:

- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

Clone the repository and open the project folder before following the setup instructions.

## Setup and Running Tests

### Step 1: Install dependencies and Chromium

Run the following commands from the project root directory:

```bash
npm install
npx playwright install chromium
```

### Step 2: Configure environment variables

Copy `.env.example` to `.env`.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

The `.env.example` file contains the default Toolshop website and API URLs. Update them only if necessary.

### Step 3: Run the complete test suite

Execute:

```bash
npm test
```

This runs the Playwright tests configured in the project using Chromium.

## Test Coverage

The suite covers UI testing, API testing and test reliability.

| Test file | Test coverage |
|---|---|
| `homepage.spec.ts` | Homepage title verification |
| `invalid login.spec.ts` | Invalid login error message |
| `search pliers.spec.ts` | Search for pliers using direct locators |
| `search pliers page object.spec.ts` | Search for pliers using the Page Object Model |
| `products-api.spec.ts` | Product API and cart operations, including a non-existent cart returning 404 |
| `c1-search.spec.ts` | C1: Searches by product name and verifies that every displayed product name contains the search term |
| `c4-add-to-cart.spec.ts` | C4: Creates a cart, adds a dynamically retrieved product, verifies cart contents and deletes the created cart during cleanup |
| `drill/flaky-save.spec.ts` | Flakiness drill: verifies the Save message using condition-based waiting |

## Flakiness Drill

The flakiness exercise uses a local HTML page located at `tests/drill/index.html`.

The page displays a `Saved` message after a random delay between 0 and 1000 milliseconds.

### Initial test

The initial test used a fixed 500 ms wait before reading the status message:

```typescript
await page.waitForTimeout(500);

const message = await page.locator('#status').textContent();

expect(message).toBe('Saved');
```

The test was executed 20 times:

- Passed: 14
- Failed: 6
- Total: 20

The failures occurred because the message had not appeared when the test read the status element. The random delay could exceed the fixed 500 ms wait.

### Improved test

The fixed wait and one-time text read were replaced with a condition-based assertion:

```typescript
const status = page.locator('#status');

await expect(status).toHaveText('Saved');
```

This allows Playwright to retry the assertion until the expected text appears or the assertion times out.

After the change, the test was executed 20 times:

- Passed: 20
- Failed: 0
- Total: 20

### Run the flakiness drill

To repeat the test 20 times:

```bash
npx playwright test tests/drill/flaky-save.spec.ts --repeat-each=20
```

## Playwright HTML Report

To open the HTML report after a test run, execute:

```bash
npx playwright show-report
```

## Project Structure

```text
qa-bootcamp-week2-starter/
│
├── pages/
│   └── search.page.ts
│
├── tests/
│   ├── drill/
│   │   ├── flaky-save.spec.ts
│   │   └── index.html
│   │
│   ├── homepage.spec.ts
│   ├── invalid login.spec.ts
│   ├── search pliers.spec.ts
│   ├── search pliers page object.spec.ts
│   ├── products-api.spec.ts
│   ├── c1-search.spec.ts
│   └── c4-add-to-cart.spec.ts
│
├── scripts/
│   └── check.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Available Scripts

| Command | Description |
|---|---|
| `npm test` | Runs the configured Playwright test suite |
| `npm run check` | Checks environment configuration and API connectivity |

## Optional Cucumber.js Scenario

The optional Cucumber.js scenario was not completed as part of this submission.

## Important

Never commit your `.env` file to GitHub. It may contain sensitive configuration values and credentials. The file is included in `.gitignore`.

Always use `.env.example` as the template when setting up the project on a new machine.