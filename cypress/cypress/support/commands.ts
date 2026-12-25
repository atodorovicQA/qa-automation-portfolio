/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /** Selects an element by its data-test attribute */
      getByTestId(id: string): Chainable<JQuery<HTMLElement>>;
      /** Opens SauceDemo and logs in with the given credentials */
      login(username: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('getByTestId', (id: string) => {
  return cy.get(`[data-test="${id}"]`);
});

Cypress.Commands.add('login', (username: string, password: string) => {
  cy.visit('/');
  cy.getByTestId('username').type(username);
  cy.getByTestId('password').type(password, { log: false });
  cy.getByTestId('login-button').click();
});

export {};
