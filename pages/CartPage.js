const { Logger } = require('../utils/logger');

class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.cartList = page.locator('.cart_list');
    this.cartItems = page.locator('.cart_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemQuantities = page.locator('.cart_quantity');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async isDisplayed() {
    return this.cartList.isVisible();
  }

  async getCartItemNames() {
    return this.itemNames.allTextContents();
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  _removeButtonFor(productName) {
    return this.page
      .locator('.cart_item')
      .filter({ hasText: productName })
      .locator('button', { hasText: 'Remove' });
  }

  async removeItem(productName) {
    Logger.step(`Removing item from cart: ${productName}`);
    await this._removeButtonFor(productName).click();
  }

  /**
   * SauceDemo's cart does not support changing quantity via a stepper —
   * quantity is fixed at 1 per line item when added from inventory. This
   * method reflects that reality by returning the currently displayed
   * quantity for a given product, and exists as a hook so the framework
   * can be extended if the app under test adds this feature later.
   * @param {string} productName
   */
  async getQuantityFor(productName) {
    const qty = await this.page
      .locator('.cart_item')
      .filter({ hasText: productName })
      .locator('.cart_quantity')
      .textContent();
    return parseInt(qty, 10);
  }

  async continueShopping() {
    Logger.step('Continuing shopping');
    await this.continueShoppingButton.click();
  }

  async checkout() {
    Logger.step('Proceeding to checkout');
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
