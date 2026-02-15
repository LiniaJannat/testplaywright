## Playwright UI Automation (POM) for medicare-web-client-v2

This directory contains a **UI-only Playwright test setup** using the **Page Object Model (POM)**.  
It is intentionally minimal: only `tests`, `pages`, `fixtures`, `utils` plus the root config files.

### Folder structure

- **tests**: All test specs (UI only, no API tests).
- **pages**: Page Object Model classes (one class per logical page/area).
- **fixtures**: Custom Playwright fixtures that wire page objects into tests.
- **utils**: Generic helpers shared across tests (non-page-specific).
- **Root**: `playwright.config.ts`, `package.json`, `tsconfig.json`, `README.md`.

### Installation

From `medicare-web-client-v2`:

```bash
npm install
```

This installs:

- `@playwright/test` – Playwright test runner and browser automation
- `typescript`, `ts-node` – TypeScript support for tests and configs

> Browsers are not auto-installed by this setup; run the command below once:

```bash
npx playwright install
```

### Running tests

Basic run (headless):

```bash
npm test
```

Headed mode:

```bash
npm run test:headed
```

UI mode (Playwright Test Explorer):

```bash
npm run test:ui
```

Debug a single test:

```bash
npm run test:debug
```

### Configuration

- **Base URL**: Controlled via `BASE_URL` env var in `playwright.config.ts`.  
  - Default: `http://localhost:3000`
  - Override:

```bash
set BASE_URL=http://localhost:5173 && npm test
```

### Page Object Model example

- `pages/BasePage.ts`: shared navigation and helpers.
- `pages/HomePage.ts`: example page object with `open` and `clickLogin` methods.
- `fixtures/test-fixtures.ts`: exposes `homePage` fixture to tests.
- `tests/home.smoke.spec.ts`: simple UI smoke test using the `homePage` object.

Replace selectors and flows in `HomePage` and the `home.smoke.spec.ts` test to match your real Medicare web client UI.

