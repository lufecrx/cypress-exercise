// Comandos customizados do Cypress para a aplicação SauceDemo

// Comando para realizar login na aplicação SauceDemo
Cypress.Commands.add('login', (username = 'standard_user', password = 'secret_sauce') => {
  cy.visit('/');
  if (username) {
    cy.get('[data-test="username"]').type(username);
  }
  if (password) {
    cy.get('[data-test="password"]').type(password);
  }
  cy.get('[data-test="login-button"]').click();
});
