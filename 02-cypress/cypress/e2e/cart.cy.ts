import { InventoryPage } from '../pages/InventoryPage';

describe('Sepet Akışı', () => {
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    // Custom command ile hızlı giriş; her test temiz bir oturumla başlar
    cy.login('standard_user', 'secret_sauce');
    inventoryPage.title().should('have.text', 'Products');
  });

  it('sepete ürün eklenince rozet güncellenir', () => {
    inventoryPage.addBackpackToCart();
    inventoryPage.cartBadge().should('have.text', '1');
  });

  it('sepete eklenen ürün sepet sayfasında görünür', () => {
    inventoryPage.addBackpackToCart();
    inventoryPage.openCart();

    cy.url().should('include', '/cart.html');
    inventoryPage.cartItems().should('have.length', 1);
    inventoryPage.itemNames().should('contain.text', 'Sauce Labs Backpack');
  });
});
