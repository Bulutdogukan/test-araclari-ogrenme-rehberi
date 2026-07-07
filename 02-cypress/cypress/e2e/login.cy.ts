import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

describe('Login Akışı', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  it('geçerli kullanıcı ürünler sayfasına yönlendirilir', () => {
    loginPage.visit();
    loginPage.fillUsername('standard_user');
    loginPage.fillPassword('secret_sauce');
    loginPage.submit();

    // Web-first assertion: Cypress otomatik retry yapar, sabit bekleme gerekmez
    cy.url().should('include', '/inventory.html');
    inventoryPage.title().should('have.text', 'Products');
  });

  it('kilitli kullanıcı hata mesajı görür', () => {
    loginPage.visit();
    loginPage.fillUsername('locked_out_user');
    loginPage.fillPassword('secret_sauce');
    loginPage.submit();

    loginPage.errorMessage().should('be.visible').and('contain', 'locked out');
    cy.url().should('not.include', '/inventory.html');
  });
});
