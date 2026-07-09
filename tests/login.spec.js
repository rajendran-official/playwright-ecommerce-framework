const { test, expect } = require('../fixtures/testFixture');
const users = require('../test-data/users.json');
const { MESSAGES } = require('../utils/constants');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid login navigates to the inventory page @smoke', async ({
    page,
    loginPage,
  }) => {
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('invalid login shows an error message', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(MESSAGES.INVALID_CREDENTIALS_ERROR);
  });

  test('locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);
    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(MESSAGES.LOCKED_USER_ERROR);
  });

  test('empty username shows required error', async ({ loginPage }) => {
    await loginPage.login(users.emptyUsername.username, users.emptyUsername.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(MESSAGES.USERNAME_REQUIRED_ERROR);
  });

  test('empty password shows required error', async ({ loginPage }) => {
    await loginPage.login(users.emptyPassword.username, users.emptyPassword.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(MESSAGES.PASSWORD_REQUIRED_ERROR);
  });
});
