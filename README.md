# 🛒 Playwright E-Commerce Automation Framework

An end-to-end **Playwright + JavaScript** test automation framework built against [SauceDemo](https://www.saucedemo.com), a public e-commerce practice site. Designed as a portfolio-ready, production-style QA project demonstrating the **Page Object Model**, data-driven testing, custom fixtures, and CI/CD integration with GitHub Actions.

![Playwright](https://img.shields.io/badge/Playwright-1.47-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

- ✅ Playwright with JavaScript
- ✅ Page Object Model (POM)
- ✅ Data-driven testing (JSON test data)
- ✅ Custom Playwright fixtures (auto page-object injection + pre-authenticated sessions)
- ✅ Reusable helper & logging utilities
- ✅ HTML + JUnit reports
- ✅ Screenshot on failure
- ✅ Trace on first retry
- ✅ Video recording on failure
- ✅ Parallel test execution
- ✅ Cross-browser testing (Chromium, Firefox, Edge)
- ✅ GitHub Actions CI/CD pipeline
- ✅ Clean, scalable folder structure

---

## 📁 Project Structure

```
playwright-ecommerce-framework/
│
├── pages/                     # Page Object Model classes
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── CheckoutOverviewPage.js
│   └── CheckoutCompletePage.js
│
├── tests/                     # Test specs
│   ├── login.spec.js
│   ├── inventory.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   └── endToEnd.spec.js
│
├── fixtures/
│   └── testFixture.js         # Custom fixtures (page objects + logged-in session)
│
├── test-data/
│   ├── users.json
│   └── products.json
│
├── utils/
│   ├── logger.js
│   ├── helper.js
│   └── constants.js
│
├── reports/                   # HTML & JUnit reports (generated)
├── screenshots/                # Failure screenshots (generated)
├── traces/                     # Playwright traces (generated)
├── .github/workflows/playwright.yml
├── playwright.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ (20 recommended)
- npm

### Installation

```bash
git clone https://github.com/<your-username>/playwright-ecommerce-framework.git
cd playwright-ecommerce-framework
npm install
npx playwright install --with-deps
```

### Running tests

```bash
# Run the full suite (all browsers)
npm test

# Run in headed mode (see the browser)
npm run test:headed

# Run against a specific browser
npm run test:chrome
npm run test:firefox
npm run test:edge

# Run a specific spec file
npm run test:login
npm run test:inventory
npm run test:cart
npm run test:checkout
npm run test:e2e

# Debug mode (Playwright Inspector)
npm run test:debug

# View the last HTML report
npm run report
```

You can also use Playwright's own tag filters, e.g. run only smoke tests:

```bash
npx playwright test --grep @smoke
```

---

## 🧪 Test Coverage

| Area | Scenarios |
|---|---|
| **Login** | Valid login, invalid login, locked-out user, empty username, empty password |
| **Inventory** | Verify product list, sort products (name/price, asc/desc), add products to cart, remove products |
| **Cart** | Verify cart contents, verify quantities, remove items, continue shopping, proceed to checkout |
| **Checkout** | Fill customer details, field validation, verify order summary math, complete checkout |
| **End-to-End** | Login → add multiple products → checkout → verify success message → logout |

---

## 🏗️ Design Notes

- **Page Object Model** — every screen of the app is represented by a class in `pages/`, exposing locators and user-facing actions. Tests never touch raw selectors.
- **Custom fixtures** (`fixtures/testFixture.js`) auto-instantiate each page object and expose a `loggedInPage` fixture so specs that don't test login itself (inventory, cart, checkout, e2e) start already authenticated — cutting boilerplate from every test.
- **Data-driven** — credentials, checkout info, and product lists live in `test-data/*.json`, kept separate from test logic so scenarios can be extended without touching code.
- **Utilities** — `helper.js` centralizes price parsing/sorting checks and totals math; `logger.js` gives consistent, timestamped console output useful for reading CI logs.
- **Reporting & debugging** — HTML report, JUnit XML (for CI dashboards), screenshots on failure, trace on first retry, and video retained on failure are all configured in `playwright.config.js`.

---

## 🔄 CI/CD

Tests run automatically via **GitHub Actions** (`.github/workflows/playwright.yml`) on every push and pull request to `main`/`master`, plus a nightly scheduled run. The workflow installs dependencies and browsers, runs the full suite, and uploads the HTML report, JUnit results, and any failure traces/screenshots as build artifacts.

---

## 📌 About This Project

This framework was built as a hands-on demonstration of scalable Playwright test automation practices for a QA/SDET portfolio, using the public [SauceDemo](https://www.saucedemo.com) site as the application under test. It's intentionally structured the way a real test suite for a production e-commerce app would be organized, so it can be extended with new page objects, specs, and test data as needed.

---

## 📄 License

MIT
