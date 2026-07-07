import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Akışı', () => {
  test('kullanıcı satın alma akışını uçtan uca tamamlayabilir', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const checkout = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventory.addToCart('sauce-labs-backpack');
    await inventory.openCart();

    await checkout.startCheckout();
    await checkout.fillInformation('Dogukan', 'Bagis', '34000');
    await checkout.finish();

    await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
  });
});
