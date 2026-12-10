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

  it('CT17 - Deve visualizar informações no resumo do pedido', function() {
      cy.get('[data-test="firstName"]').type('Maria');
      cy.get('[data-test="lastName"]').type('Silva');
      cy.get('[data-test="postalCode"]').type('44001-000');
      cy.get('[data-test="continue"]').click();

        // Checando se os dados do resumo da compra batem
         cy.get('[data-test="inventory-item-name"]')
           .should('be.visible')
           .and('have.text', 'Sauce Labs Backpack');

         cy.get('[data-test="inventory-item-desc"]')
           .should('be.visible')
           .and(
             'have.text',
             'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.'
           );

         cy.get('[data-test="inventory-item-price"]')
           .should('be.visible')
           .and('have.text', '$29.99');

         cy.get('[data-test="payment-info-value"]')
           .should('be.visible')
           .and('have.text', 'SauceCard #31337');

         cy.get('[data-test="shipping-info-value"]')
           .should('be.visible')
           .and('have.text', 'Free Pony Express Delivery!');

         cy.get('[data-test="subtotal-label"]')
           .should('be.visible')
           .and('contain.text', 'Item total: $29.99');

         cy.get('[data-test="tax-label"]')
           .should('be.visible')
           .and('contain.text', 'Tax: $2.40');

         cy.get('[data-test="total-label"]')
           .should('be.visible')
           .and('contain.text', 'Total: $32.39');
  });
    // Este caso de teste usa a biblioteca pdf-parse para checar se o PDF gerado pelo site atende as expectativas
    it('CT018 - Deve validar o PDF do pedido realizado', function () {
        cy.get('[data-test="firstName"]').type('Maria');
        cy.get('[data-test="lastName"]').type('Silva');
        cy.get('[data-test="postalCode"]').type('44001-000');
        cy.get('[data-test="continue"]').click();

        cy.get('[data-test="finish"]').click();
        cy.url().should('include', '/checkout-complete.html');

        cy.contains('button', /pdf/i).should('be.visible').click();

        cy.wait(1500);
        cy.task('aguardarELerPdfPedido').then((pdfData) => {
          expect(pdfData, 'O arquivo PDF deve ter sido baixado').to.not.be.null;
          expect(pdfData.numpages).to.be.greaterThan(0);
          // Dados do pdf analisados
          expect(pdfData.text).to.include('Sauce Labs Backpack');
          expect(pdfData.text).to.include('29.99');
          expect(pdfData.text).to.include('32.39');
    });
  });
});
