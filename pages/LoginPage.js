const { Logger } = require('../utils/logger');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorButton = page.locator('.error-button');
    this.loginLogo = page.locator('.login_logo');
  }

  async goto() {
    Logger.step('Navigating to login page');
    await this.page.goto('/');
  }

  async login(username, password) {
    Logger.step(`Logging in with username: "${username}"`);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }

  async isErrorDisplayed() {
    return this.errorMessage.isVisible();
  }

  async isLoginPageDisplayed() {
    return this.loginLogo.isVisible();
  }
}

module.exports = { LoginPage };
