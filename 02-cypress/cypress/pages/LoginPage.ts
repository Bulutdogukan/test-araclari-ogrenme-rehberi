// Page Object: Login sayfasının locator'ları ve eylemleri tek yerde toplanır.
export class LoginPage {
  private usernameInput = '[data-test="username"]';
  private passwordInput = '[data-test="password"]';
  private loginButton = '[data-test="login-button"]';
  private errorText = '[data-test="error"]';

  visit() {
    cy.visit('/');
  }

  fillUsername(username: string) {
    cy.get(this.usernameInput).type(username);
  }

  fillPassword(password: string) {
    cy.get(this.passwordInput).type(password, { log: false });
  }

  submit() {
    cy.get(this.loginButton).click();
  }

  errorMessage() {
    return cy.get(this.errorText);
  }
}
