# Cypress E2E Tests for SauceDemo

Automated end-to-end tests for the [SauceDemo](https://www.saucedemo.com/) online store, written in Cypress with TypeScript.

## What is tested

- **Login**: a user can log in with valid credentials and reach the inventory page
- **Cart**: adding a product to the cart updates the cart badge
- **Data extraction**: reading several product names at once with Cypress `.then()` and `.spread()`

## Tech stack

- Cypress
- TypeScript
- Node.js

## Project structure

```
cypress/
  e2e/        Test specs (saucedemo.cy.ts)
  support/    Custom commands and global setup
  fixtures/   Test data
cypress.config.ts
```

## Run the tests

```bash
npm install
npx cypress open    # interactive mode
npx cypress run     # headless mode
```

## Author

[Sanat Abdalov](https://www.linkedin.com/in/sanat-abdalov-03b488192). Portfolio: [sanatdev99.github.io](https://sanatdev99.github.io)
