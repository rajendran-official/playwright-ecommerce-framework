const { Logger } = require('../utils/logger');

class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.pageTitle = page.locator('.title');
  }

  async isDisplayed() {
    return this.inventoryList.isVisible();
  }

  async getProductNames() {
    return this.itemNames.allTextContents();
  }

  async getProductPrices() {
    return this.itemPrices.allTextContents();
  }

  async sortBy(optionValue) {
    Logger.step(`Sorting products by: ${optionValue}`);
    await this.sortDropdown.selectOption(optionValue);
  }

  /**
   * Locate an inventory item's "Add to cart" button by product name.
   * @param {string} productName
   */
  _addToCartButton(productName) {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: productName })
      .locator('button', { hasText: 'Add to cart' });
  }

  /**
   * Locate an inventory item's "Remove" button by product name.
   * @param {string} productName
   */
  _removeButton(productName) {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: productName })
      .locator('button', { hasText: 'Remove' });
  }

  async addProductToCart(productName) {
    Logger.step(`Adding product to cart: ${productName}`);
    await this._addToCartButton(productName).click();
  }

  async removeProductFromCart(productName) {
    Logger.step(`Removing product from cart: ${productName}`);
    await this._removeButton(productName).click();
  }

  async addMultipleProductsToCart(productNames) {
    for (const name of productNames) {
      await this.addProductToCart(name);
    }
  }

  async getCartBadgeCount() {
    if (await this.cartBadge.isVisible()) {
      return parseInt(await this.cartBadge.textContent(), 10);
    }
    return 0;
  }

  async goToCart() {
    Logger.step('Navigating to cart');
    await this.cartIcon.click();
  }

  async logout() {
    Logger.step('Logging out');
    await this.burgerMenuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };
