// Page Object: giriş sonrası ürünler ve sepet etkileşimleri.
export class InventoryPage {
  private pageTitle = '[data-test="title"]';
  private backpackAddButton = '[data-test="add-to-cart-sauce-labs-backpack"]';
  private cartBadgeIcon = '[data-test="shopping-cart-badge"]';
  private cartLink = '[data-test="shopping-cart-link"]';
  private cartItem = '[data-test="inventory-item"]';
  private itemName = '[data-test="inventory-item-name"]';

  title() {
    return cy.get(this.pageTitle);
  }

  addBackpackToCart() {
    cy.get(this.backpackAddButton).click();
  }

  cartBadge() {
    return cy.get(this.cartBadgeIcon);
  }

  openCart() {
    cy.get(this.cartLink).click();
  }

  cartItems() {
    return cy.get(this.cartItem);
  }

  itemNames() {
    return cy.get(this.itemName);
  }
}
