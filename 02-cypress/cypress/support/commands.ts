/// <reference types="cypress" />

// Özel komut (custom command): tekrar eden login akışını tek satıra indirir.
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * UI üzerinden giriş yapar.
       * @example cy.login('standard_user', 'secret_sauce')
       */
      login(username: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', (username: string, password: string) => {
  cy.visit('/');
  cy.get('[data-test="username"]').type(username);
  // { log: false } → şifre Cypress komut günlüğünde görünmez
  cy.get('[data-test="password"]').type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});

export {};
