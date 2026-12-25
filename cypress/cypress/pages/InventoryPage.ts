export class InventoryPage {
  title() {
    return cy.get('.title');
  }

  cartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  itemPrices() {
    return cy.get('.inventory_item_price');
  }

  addToCart(productId: string) {
    cy.getByTestId(`add-to-cart-${productId}`).click();
  }

  removeFromCart(productId: string) {
    cy.getByTestId(`remove-${productId}`).click();
  }

  sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    cy.get('.product_sort_container').select(option);
  }

  openCart() {
    cy.get('.shopping_cart_link').click();
  }
}
