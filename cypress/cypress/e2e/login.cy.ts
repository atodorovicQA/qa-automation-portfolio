import { InventoryPage } from '../pages/InventoryPage';

describe('Login', () => {
  const inventory = new InventoryPage();

  beforeEach(function () {
    cy.fixture('testData').as('data');
  });

  it('TC-01: user can log in with valid credentials', function () {
    const { username, password } = this.data.users.standard;
    cy.login(username, password);

    cy.url().should('include', '/inventory.html');
    inventory.title().should('have.text', 'Products');
  });

  it('TC-02: locked out user sees an error message', function () {
    const { username, password } = this.data.users.lockedOut;
    cy.login(username, password);

    cy.getByTestId('error').should('have.text', this.data.messages.lockedOut);
  });

  it('TC-03: invalid credentials show an error message', function () {
    const { username, password } = this.data.users.invalid;
    cy.login(username, password);

    cy.getByTestId('error').should('have.text', this.data.messages.invalidCredentials);
  });
});
