import { type Page, type Locator } from '@playwright/test';

// Page Object: giriş sonrası ürünler sayfası ve sepet etkileşimleri.
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
  }

  async addToCart(productId: string) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  // Sıralama menüsünden bir seçenek seç (az/za/lohi/hilo)
  async sortBy(value: string) {
    await this.sortDropdown.selectOption(value);
  }

  // Sayfadaki tüm ürün adlarını sırayla döndürür
  async getProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  // Fiyat metinlerini ("$29.99") sayıya çevirip döndürür
  async getProductPrices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }
}
