const { test, expect } = require('../fixtures/testFixture');
const products = require('../test-data/products.json');

test.describe('Cart', () => {
  test.beforeEach(async ({ loggedInPage, inventoryPage }) => {
    await inventoryPage.addMultipleProductsToCart(products.cartTestProducts);
    await inventoryPage.goToCart();
  });

  test('cart displays previously added items @smoke', async ({ cartPage }) => {
    expect(await cartPage.isDisplayed()).toBeTruthy();
    const names = await cartPage.getCartItemNames();
    expect(names).toEqual(expect.arrayContaining(products.cartTestProducts));
    expect(await cartPage.getCartItemCount()).toBe(products.cartTestProducts.length);
  });

  test('each cart item has a quantity of 1 by default', async ({ cartPage }) => {
    for (const product of products.cartTestProducts) {
      const qty = await cartPage.getQuantityFor(product);
      expect(qty).toBe(1);
    }
  });

  test('remove an item from the cart', async ({ cartPage }) => {
    const [firstProduct] = products.cartTestProducts;
    await cartPage.removeItem(firstProduct);

    const names = await cartPage.getCartItemNames();
    expect(names).not.toContain(firstProduct);
    expect(await cartPage.getCartItemCount()).toBe(products.cartTestProducts.length - 1);
  });

  test('continue shopping returns to the inventory page', async ({
    cartPage,
    inventoryPage,
    page,
  }) => {
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory.html/);
    expect(await inventoryPage.isDisplayed()).toBeTruthy();
  });

  test('checkout button navigates to checkout step one', async ({ cartPage, page }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one.html/);
  });
});
