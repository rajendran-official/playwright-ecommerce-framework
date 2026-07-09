const { test, expect } = require('../fixtures/testFixture');
const { Helper } = require('../utils/helper');
const products = require('../test-data/products.json');

test.describe('Inventory', () => {
  // Reuses the pre-authenticated `loggedInPage` fixture so every test in
  // this file starts already logged in on the inventory page.
  test.beforeEach(async ({ loggedInPage, inventoryPage }) => {
    expect(await inventoryPage.isDisplayed()).toBeTruthy();
  });

  test('product list is displayed with expected items @smoke', async ({
    inventoryPage,
  }) => {
    const names = await inventoryPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    for (const expectedProduct of products.products) {
      expect(names).toContain(expectedProduct);
    }
  });

  test('sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(products.sortOptions.nameAZ);
    const names = await inventoryPage.getProductNames();
    expect(Helper.isSortedAZ(names)).toBeTruthy();
  });

  test('sort products by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(products.sortOptions.nameZA);
    const names = await inventoryPage.getProductNames();
    expect(Helper.isSortedZA(names)).toBeTruthy();
  });

  test('sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(products.sortOptions.priceLowHigh);
    const priceTexts = await inventoryPage.getProductPrices();
    const prices = priceTexts.map(Helper.parsePrice);
    expect(Helper.isSortedLowHigh(prices)).toBeTruthy();
  });

  test('sort products by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(products.sortOptions.priceHighLow);
    const priceTexts = await inventoryPage.getProductPrices();
    const prices = priceTexts.map(Helper.parsePrice);
    expect(Helper.isSortedHighLow(prices)).toBeTruthy();
  });

  test('add a product to the cart updates the cart badge', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addProductToCart(products.products[0]);
    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(1);
  });

  test('add multiple products to the cart updates badge count', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addMultipleProductsToCart(products.cartTestProducts);
    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(products.cartTestProducts.length);
  });

  test('remove a product from the cart via inventory page', async ({
    inventoryPage,
  }) => {
    const product = products.products[0];
    await inventoryPage.addProductToCart(product);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);

    await inventoryPage.removeProductFromCart(product);
    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
  });
});
