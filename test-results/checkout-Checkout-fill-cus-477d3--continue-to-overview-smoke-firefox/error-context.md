# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.js >> Checkout >> fill customer details and continue to overview @smoke
- Location: tests\checkout.spec.js:13:3

# Error details

```
TimeoutError: page.goto: Timeout 15000ms exceeded.
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | const { Logger } = require('../utils/logger');
  2  | 
  3  | class LoginPage {
  4  |   /**
  5  |    * @param {import('@playwright/test').Page} page
  6  |    */
  7  |   constructor(page) {
  8  |     this.page = page;
  9  | 
  10 |     this.usernameInput = page.locator('#user-name');
  11 |     this.passwordInput = page.locator('#password');
  12 |     this.loginButton = page.locator('#login-button');
  13 |     this.errorMessage = page.locator('[data-test="error"]');
  14 |     this.errorButton = page.locator('.error-button');
  15 |     this.loginLogo = page.locator('.login_logo');
  16 |   }
  17 | 
  18 |   async goto() {
  19 |     Logger.step('Navigating to login page');
> 20 |     await this.page.goto('/');
     |                     ^ TimeoutError: page.goto: Timeout 15000ms exceeded.
  21 |   }
  22 | 
  23 |   async login(username, password) {
  24 |     Logger.step(`Logging in with username: "${username}"`);
  25 |     await this.usernameInput.fill(username);
  26 |     await this.passwordInput.fill(password);
  27 |     await this.loginButton.click();
  28 |   }
  29 | 
  30 |   async getErrorMessage() {
  31 |     return this.errorMessage.textContent();
  32 |   }
  33 | 
  34 |   async isErrorDisplayed() {
  35 |     return this.errorMessage.isVisible();
  36 |   }
  37 | 
  38 |   async isLoginPageDisplayed() {
  39 |     return this.loginLogo.isVisible();
  40 |   }
  41 | }
  42 | 
  43 | module.exports = { LoginPage };
  44 | 
```