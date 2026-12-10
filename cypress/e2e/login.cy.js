describe('Autenticação - SauceDemo', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CT01 - Deve realizar login com usuário válido (standard_user)', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  it('CT02 - Deve impedir login com senha incorreta', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('senha_errada');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('CT03 - Deve impedir acesso de usuário bloqueado (locked_out_user)', () => {
    cy.get('[data-test="username"]').type('locked_out_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');
  });

  it('CT04 - Deve validar obrigatoriedade dos campos no formulário de login', () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Username is required');
  });

    it('CT19 - Deve abrir/fechar o menu lateral, navegar entre telas e retornar', () => {
      // Faz o login
      cy.get('[data-test="username"]').type('standard_user');
      cy.get('[data-test="password"]').type('secret_sauce');
      cy.get('[data-test="login-button"]').click();
      cy.url().should('include', '/inventory.html');
      // checa o Drawer se todos os botões são visiveis
      cy.get('#react-burger-menu-btn').should('be.visible').click();
      cy.get('.bm-menu-wrap')
        .should('be.visible')
        .within(() => {
          cy.get('#inventory_sidebar_link').should('be.visible');
          cy.get('#about_sidebar_link').should('be.visible');
          cy.get('#logout_sidebar_link').should('be.visible');
          cy.get('#reset_sidebar_link').should('be.visible');
        });
      cy.wait(1500);
      // Fecha o Drawer
      cy.get('#react-burger-cross-btn').should('be.visible').click();
      cy.get('.bm-menu-wrap').should('not.be.visible');
      cy.wait(1500);
      // Vai a tela de produto
      cy.get('[data-test="inventory-item-name"]').first().should('be.visible').click();
      cy.url().should('include', '/inventory-item.html');
      cy.get('[data-test="inventory-item-name"]').should('be.visible');
      cy.wait(1500);
      // Retorna pelo botão de retorno
      cy.get('[data-test="back-to-products"]').should('be.visible').click();
      cy.url().should('include', '/inventory.html');
      cy.get('[data-test="inventory-item"]').should('have.length.greaterThan', 0);
      cy.wait(1500);
      // Vai ate o carrinho
      cy.get('[data-test="shopping-cart-link"]').should('be.visible').click();
      cy.url().should('include', '/cart.html');
      cy.wait(1500);
      // Retorna para a página inicial
      cy.get('[data-test="continue-shopping"]').should('be.visible').click();
      cy.url().should('include', '/inventory.html');
    });
});
