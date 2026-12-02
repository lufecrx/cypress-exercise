describe('Finalização de Compra (Checkout) - SauceDemo', () => {
  beforeEach(() => {
    cy.login();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');
  });

  it('CT09 - Deve concluir uma compra completa com dados válidos', () => {
    cy.get('[data-test="firstName"]').type('Maria');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('44001-000');
    cy.get('[data-test="continue"]').click();

    cy.url().should('include', '/checkout-step-two.html');
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');
    cy.get('[data-test="finish"]').click();

    cy.url().should('include', '/checkout-complete.html');
    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
  });

  it('CT10 - Deve impedir avanço no checkout quando First Name estiver vazio', () => {
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('44001-000');
    cy.get('[data-test="continue"]').click();

    cy.url().should('include', '/checkout-step-one.html');
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Error: First Name is required');
  });
});
