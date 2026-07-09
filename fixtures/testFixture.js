const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { CheckoutOverviewPage } = require('../pages/CheckoutOverviewPage');
const { CheckoutCompletePage } = require('../pages/CheckoutCompletePage');
const users = require('../test-data/users.json');

/**
 * Custom Playwright fixture that:
 *  - Instantiates every Page Object once per test and exposes it directly,
 *    so tests never need to `new` anything themselves.
 *  - Provides a `loggedInPage` fixture that performs login with a valid
 *    user before the test body runs, for specs that don't care about the
 *    login flow itself (inventory, cart, checkout, e2e specs).
 */
const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },

  // Pre-authenticated page: navigates and logs in as the standard user.
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await page.waitForURL('**/inventory.html');
    await use(page);
  },
});

const expect = base.expect;

module.exports = { test, expect };
