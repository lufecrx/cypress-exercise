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

  it('CT16 - Deve verificar Lazy Load, Spinner e Slider no catálogo', () => {
      // Login
      cy.visit('https://www.saucedemo.com/');
      cy.get('[data-test="username"]').type('standard_user');
      cy.get('[data-test="password"]').type('secret_sauce');
      cy.get('[data-test="login-button"]').click();
      cy.wait(1500);

      cy.get('[data-test="inventory-item-description"]').should('be.visible');

      // Entrando no modo lazy load
      cy.get('#react-burger-menu-btn').click();
      cy.get('#dynamic_catalog_sidebar_link').should('be.visible').click();
      cy.get('#dynamic_catalog_lazy_load_link').should('be.visible').click();
      cy.get('[data-test="lazy-load-item-0-name"]').should('be.visible');
      cy.wait(1500);

      // Entrando no modo Spinner
      cy.get('#react-burger-menu-btn').click();
      cy.get('#dynamic_catalog_sidebar_link').should('be.visible').click();
      cy.get('#dynamic_catalog_spinner_link').should('be.visible').click();
      cy.get('[data-test="spinner-item-0-name"]').should('be.visible');
      cy.wait(1500);

      // Entrando no modo Slider
      cy.get('#react-burger-menu-btn').click();
      cy.get('#dynamic_catalog_sidebar_link').should('be.visible').click();
      cy.get('#dynamic_catalog_slider_link').should('be.visible').click();
      cy.get('[data-test="dynamic-catalog-slider-item-name"]').should('be.visible');
    });
});
