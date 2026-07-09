const { test, expect } = require('../fixtures/testFixture');
const products = require('../test-data/products.json');
const users = require('../test-data/users.json');
const { MESSAGES } = require('../utils/constants');

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedInPage, inventoryPage, cartPage }) => {
    await inventoryPage.addMultipleProductsToCart(products.cartTestProducts);
    await inventoryPage.goToCart();
    await cartPage.checkout();
  });

  test('fill customer details and continue to overview @smoke', async ({
    checkoutPage,
    page,
  }) => {
    await checkoutPage.fillCustomerDetails(users.checkoutInfo);
    await checkoutPage.continueToOverview();
    await expect(page).toHaveURL(/checkout-step-two.html/);
  });

  test('missing first name blocks checkout with an error', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerDetails({
      firstName: '',
      lastName: users.checkoutInfo.lastName,
      postalCode: users.checkoutInfo.postalCode,
    });
    await checkoutPage.continueToOverview();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  test('order summary shows correct items and consistent totals', async ({
    checkoutPage,
    checkoutOverviewPage,
  }) => {
    await checkoutPage.fillCustomerDetails(users.checkoutInfo);
    await checkoutPage.continueToOverview();

    const orderItems = await checkoutOverviewPage.getOrderItemNames();
    expect(orderItems).toEqual(expect.arrayContaining(products.cartTestProducts));

    expect(await checkoutOverviewPage.isTotalConsistent()).toBeTruthy();
  });

  test('complete checkout shows confirmation message', async ({
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await checkoutPage.fillCustomerDetails(users.checkoutInfo);
    await checkoutPage.continueToOverview();
    await checkoutOverviewPage.finish();

    expect(await checkoutCompletePage.isOrderComplete()).toBeTruthy();
    const header = await checkoutCompletePage.getConfirmationHeader();
    expect(header).toBe(MESSAGES.ORDER_COMPLETE_HEADER);
  });
});
