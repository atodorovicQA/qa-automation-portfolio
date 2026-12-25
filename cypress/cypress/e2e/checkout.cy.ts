import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

describe('Checkout', () => {
  const inventory = new InventoryPage();
  const cart = new CartPage();
  const checkout = new CheckoutPage();

  beforeEach(function () {
    cy.fixture('testData').as('data').then((data) => {
      cy.login(data.users.standard.username, data.users.standard.password);
    });
    inventory.addToCart('sauce-labs-backpack');
    inventory.openCart();
    cart.checkout();
  });

  it('TC-07: user can complete an order end to end', function () {
    const { firstName, lastName, postalCode } = this.data.customer;
    checkout.fillCustomerInfo(firstName, lastName, postalCode);
    cy.url().should('include', '/checkout-step-two.html');

    checkout.finish();
    checkout.completeHeader().should('have.text', this.data.messages.orderComplete);
  });

  it('TC-08: checkout requires a first name', function () {
    const { lastName, postalCode } = this.data.customer;
    checkout.fillCustomerInfo('', lastName, postalCode);

    checkout.errorMessage().should('have.text', this.data.messages.firstNameRequired);
  });
});
