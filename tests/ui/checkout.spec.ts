import { test, expect } from '../../fixtures/test-fixtures';
import { customer } from '../../data/users';

test.describe('Cart and checkout', () => {
  test('user can buy a product end to end @smoke', async ({ loggedIn, checkoutPage }) => {
    await loggedIn.addToCart('sauce-labs-backpack');
    await expect(loggedIn.cartBadge).toHaveText('1');
    await loggedIn.openCart();
    await checkoutPage.startFromCart();
    await checkoutPage.fillDetails(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.finish();
  });

  test('removing a product updates the cart count', async ({ loggedIn }) => {
    await loggedIn.addToCart('sauce-labs-backpack');
    await loggedIn.addToCart('sauce-labs-bike-light');
    await expect(loggedIn.cartBadge).toHaveText('2');
    await loggedIn.removeFromCart('sauce-labs-backpack');
    await expect(loggedIn.cartBadge).toHaveText('1');
  });

  test('checkout needs a first name', async ({ loggedIn, checkoutPage }) => {
    await loggedIn.addToCart('sauce-labs-backpack');
    await loggedIn.openCart();
    await checkoutPage.startFromCart();
    await checkoutPage.fillDetails('', customer.lastName, customer.postalCode);
    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
