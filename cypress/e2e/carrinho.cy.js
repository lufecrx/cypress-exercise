describe('Carrinho de Compras - SauceDemo', () => {
  beforeEach(() => {
    cy.login();
    cy.url().should('include', '/inventory.html');
  });

  it('CT07 - Deve adicionar produto ao carrinho a partir da vitrine', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    cy.get('.shopping_cart_badge').should('be.visible').and('have.text', '1');
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible').and('have.text', 'Remove');
  });

  it('CT08 - Deve remover produto dentro da página do carrinho', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();

    cy.url().should('include', '/cart.html');
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');

    cy.get('[data-test="remove-sauce-labs-backpack"]').click();

    cy.get('.cart_item').should('not.exist');
    cy.get('.shopping_cart_badge').should('not.exist');
  });
});
