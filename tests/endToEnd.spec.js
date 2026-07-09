const { test, expect } = require('../fixtures/testFixture');
const users = require('../test-data/users.json');
const products = require('../test-data/products.json');
const { MESSAGES } = require('../utils/constants');
const { Logger } = require('../utils/logger');

test.describe('End-to-End purchase flow', () => {
  test('login, add multiple products, checkout, verify success, logout @e2e @smoke', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    // 1. Login
    await loginPage.goto();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
    Logger.success('Logged in successfully');

    // 2. Add multiple products to the cart
    await inventoryPage.addMultipleProductsToCart(products.e2eProducts);
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe(products.e2eProducts.length);
    Logger.success(`Added ${badgeCount} products to cart`);

    // 3. Go to cart and verify items, then proceed to checkout
    await inventoryPage.goToCart();
    const cartItemNames = await cartPage.getCartItemNames();
    expect(cartItemNames).toEqual(expect.arrayContaining(products.e2eProducts));
    await cartPage.checkout();

    // 4. Fill in checkout details
    await checkoutPage.fillCustomerDetails(users.checkoutInfo);
    await checkoutPage.continueToOverview();
    await expect(page).toHaveURL(/checkout-step-two.html/);

    // 5. Verify order summary before finishing
    const orderItems = await checkoutOverviewPage.getOrderItemNames();
    expect(orderItems).toEqual(expect.arrayContaining(products.e2eProducts));
    expect(await checkoutOverviewPage.isTotalConsistent()).toBeTruthy();

    // 6. Complete checkout
    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(/checkout-complete.html/);

    // 7. Verify success message
    expect(await checkoutCompletePage.isOrderComplete()).toBeTruthy();
    expect(await checkoutCompletePage.getConfirmationHeader()).toBe(
      MESSAGES.ORDER_COMPLETE_HEADER
    );
    Logger.success('Order completed successfully');

    // 8. Back to products, then logout
    await checkoutCompletePage.backToProducts();
    await expect(page).toHaveURL(/inventory.html/);
    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    Logger.success('Logged out successfully');
  });
});
