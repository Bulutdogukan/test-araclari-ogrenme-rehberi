import { LoginPage } from '../pages/LoginPage';

// 🟢 Kolay Proje: fixture'dan veri-güdümlü (data-driven) login.
// Test verisi koddan ayrı (fixtures/login-data.json); tek akış, çok veri.
describe('Data-Driven Login (fixture)', () => {
  const loginPage = new LoginPage();

  it('geçerli kullanıcıların hepsi ürünler sayfasına ulaşır', () => {
    cy.fixture('login-data').then((data: any) => {
      data.valid.forEach((user: any) => {
        loginPage.visit();
        loginPage.fillUsername(user.username);
        loginPage.fillPassword(user.password);
        loginPage.submit();
        // Web-first assertion: otomatik retry, sabit bekleme yok
        cy.url().should('include', '/inventory.html');
      });
    });
  });

  it('geçersiz kullanıcıların her biri doğru hata mesajını görür', () => {
    cy.fixture('login-data').then((data: any) => {
      data.invalid.forEach((user: any) => {
        loginPage.visit();
        // Cypress boş string'e .type() atamaz; boş alanı atla
        if (user.username) loginPage.fillUsername(user.username);
        if (user.password) loginPage.fillPassword(user.password);
        loginPage.submit();

        loginPage.errorMessage().should('be.visible').and('contain', user.error);
        cy.url().should('not.include', '/inventory.html');
      });
    });
  });
});
