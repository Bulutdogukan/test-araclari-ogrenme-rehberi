import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// 🟢 Kolay Proje: sıralama ve filtre doğrulaması (SauceDemo).
// Her senaryo Chromium + Firefox'ta ayrı koşar (config'deki projects).
test.describe('Sıralama ve Filtre (SauceDemo)', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('isme göre A-Z sıralama doğru olmalı', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('az');
    const names = await inventory.getProductNames();
    // Beklenen: sayfadaki sıra, aynı listenin sıralanmış haliyle birebir eşleşmeli
    expect(names).toEqual([...names].sort());
  });

  test('isme göre Z-A sıralama doğru olmalı', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('za');
    const names = await inventory.getProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('fiyata göre düşükten yükseğe sıralama doğru olmalı', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');
    const prices = await inventory.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('fiyata göre yüksekten düşüğe sıralama doğru olmalı', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('hilo');
    const prices = await inventory.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
