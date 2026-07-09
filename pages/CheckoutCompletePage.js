class CheckoutCompletePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.ponyExpressImage = page.locator('.pony_express');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async getConfirmationHeader() {
    return this.completeHeader.textContent();
  }

  async getConfirmationText() {
    return this.completeText.textContent();
  }

  async isOrderComplete() {
    return this.completeHeader.isVisible();
  }

  async backToProducts() {
    await this.backHomeButton.click();
  }
}

module.exports = { CheckoutCompletePage };
