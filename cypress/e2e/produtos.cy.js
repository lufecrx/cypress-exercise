describe('Produtos e Navegação - SauceDemo', () => {
  beforeEach(() => {
    cy.login();
    cy.url().should('include', '/inventory.html');
  });

  it('CT05 - Deve ordenar produtos por preço (menor para maior)', () => {
    cy.get('[data-test="product-sort-container"]').select('lohi');

    cy.get('.inventory_item_price').first().should('have.text', '$7.99');
    cy.get('.inventory_item_price').then(($prices) => {
      const valores = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      const ordenados = [...valores].sort((a, b) => a - b);
      expect(valores).to.deep.equal(ordenados);
    });
  });

  it('CT06 - Deve exibir a página de detalhes de um produto', () => {
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').click();

    cy.url().should('include', '/inventory-item.html');
    cy.get('.inventory_details_name').should('have.text', 'Sauce Labs Backpack');
    cy.get('.inventory_details_desc').should('not.be.empty');
    cy.get('.inventory_details_price').should('have.text', '$29.99');
    cy.get('[data-test="back-to-products"]').should('be.visible');
  });
});
