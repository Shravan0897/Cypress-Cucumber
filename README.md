# Cypress + Cucumber (Badeball) — Minimal Sample

This is a tiny, clean starter with **2–3 feature tests** using the Cucumber (Gherkin) syntax on **Cypress 13** with the **@badeball/cypress-cucumber-preprocessor**.

## Prereqs
- Node.js 18+

## Install
```bash
npm install
```

## Run interactively
```bash
npm run cy:open
```
Pick a browser and run the feature files under `cypress/e2e`.

## Run headless
```bash
npm run cy:run
```

## What's inside?

- **Feature files** under `cypress/e2e/`
  - `example_domain.feature` — asserts title and heading on example.com
  - `login_error.feature` — invalid login shows error on the-internet.herokuapp.com
  - `checkboxes.feature` — toggles and asserts checkbox states

- **Step definitions** in `cypress/support/step_definitions/common.steps.js`
  - Reusable steps: visit URL, assert title/heading, fill inputs, click login, toggle checkboxes.

- **Config**
  - `cypress.config.js` sets the Cucumber preprocessor, esbuild bundler, `specPattern` for `.feature` files, and `baseUrl` for shorter paths.

## Notes
- To keep things simple, steps are generic and work across features.
- Internet is required at runtime because tests hit public demo sites.
- If you prefer a different base URL, edit `baseUrl` in `cypress.config.js` and update the features.
