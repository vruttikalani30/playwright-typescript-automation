import { test, expect } from '../../fixtures/test-fixtures';
import { users, PASSWORD } from '../../data/users';

test.describe('Login and session', () => {
  test('standard user can log in @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user is blocked with a clear message', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.lockedOut, PASSWORD);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('wrong password shows an error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard, 'wrong_password');
    await loginPage.expectError('Username and password do not match');
  });

  test('protected page cannot be opened without logging in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });

  test('session ends after logout', async ({ page, loggedIn, loginPage }) => {
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(loginPage.loginButton).toBeVisible();
    await page.goto('/inventory.html');
    await loginPage.expectError('when you are logged in');
  });
});
