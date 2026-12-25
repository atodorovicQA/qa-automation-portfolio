export class CartPage {
  cartItems() {
    return cy.get('.cart_item');
  }

  itemNames() {
    return cy.get('.inventory_item_name');
  }

  checkout() {
    cy.getByTestId('checkout').click();
  }
}
