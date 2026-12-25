export class CheckoutPage {
  fillCustomerInfo(firstName: string, lastName: string, postalCode: string) {
    if (firstName) cy.getByTestId('firstName').type(firstName);
    if (lastName) cy.getByTestId('lastName').type(lastName);
    if (postalCode) cy.getByTestId('postalCode').type(postalCode);
    cy.getByTestId('continue').click();
  }

  finish() {
    cy.getByTestId('finish').click();
  }

  errorMessage() {
    return cy.getByTestId('error');
  }

  completeHeader() {
    return cy.get('.complete-header');
  }
}
