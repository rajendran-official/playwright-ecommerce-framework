const { Helper } = require('../utils/helper');
const { Logger } = require('../utils/logger');

class CheckoutOverviewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.paymentInfo = page.locator('.summary_value_label').first();
    this.shippingInfo = page.locator('.summary_value_label').nth(1);
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async getOrderItemNames() {
    return this.itemNames.allTextContents();
  }

  async getItemTotal() {
    const priceTexts = await this.itemPrices.allTextContents();
    return Helper.sumPrices(priceTexts);
  }

  async getSubtotal() {
    const text = await this.subtotalLabel.textContent();
    return Helper.parsePrice(text.replace('Item total: ', ''));
  }

  async getTax() {
    const text = await this.taxLabel.textContent();
    return Helper.parsePrice(text.replace('Tax: ', ''));
  }

  async getTotal() {
    const text = await this.totalLabel.textContent();
    return Helper.parsePrice(text.replace('Total: ', ''));
  }

  /**
   * Verify displayed total equals subtotal + tax (sanity check on order summary math).
   */
  async isTotalConsistent() {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();
    const expected = Math.round((subtotal + tax) * 100) / 100;
    return expected === total;
  }

  async finish() {
    Logger.step('Finishing checkout');
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { CheckoutOverviewPage };
