import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

describe('Products and cart', () => {
  const inventory = new InventoryPage();
  const cart = new CartPage();

  beforeEach(() => {
    cy.fixture('testData').then((data) => {
      cy.login(data.users.standard.username, data.users.standard.password);
    });
  });

  it('TC-04: adding products updates the cart badge and cart content', () => {
    inventory.addToCart('sauce-labs-backpack');
    inventory.addToCart('sauce-labs-bike-light');
    inventory.cartBadge().should('have.text', '2');

    inventory.openCart();
    cart.cartItems().should('have.length', 2);
    cart.itemNames().should('contain', 'Sauce Labs Backpack').and('contain', 'Sauce Labs Bike Light');
  });

  it('TC-05: removing a product empties the cart badge', () => {
    inventory.addToCart('sauce-labs-backpack');
    inventory.cartBadge().should('have.text', '1');

    inventory.removeFromCart('sauce-labs-backpack');
    inventory.cartBadge().should('not.exist');
  });

  it('TC-06: products can be sorted by price from low to high', () => {
    inventory.sortBy('lohi');

    inventory.itemPrices().then(($prices) => {
      const prices = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });
});
