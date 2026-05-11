const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

Given("que o usuário está na tela de login", () => {
  cy.visit("https://www.saucedemo.com/");
});

When("preencher usuário e senha válidos", () => {
  cy.get('[data-test="username"]').type("standard_user");
  cy.get('[data-test="password"]').type("secret_sauce");
});

When("clicar no botão login", () => {
  cy.get('[data-test="login-button"]').click();
});

Then("deve acessar a página de produtos", () => {
  cy.url().should("include", "/inventory.html");
});

When("preencher usuário e senha inválidos", () => {
  cy.get('[data-test="username"]').type("usuario_errado");
  cy.get('[data-test="password"]').type("senha_errada");
});

Then("deve exibir mensagem de erro", () => {
  cy.get('[data-test="error"]')
    .should("be.visible");
});
When("preencher usuário bloqueado e senha válida", () => {
  cy.get('[data-test="username"]').type("locked_out_user");
  cy.get('[data-test="password"]').type("secret_sauce");
});

Then("deve exibir mensagem de usuário bloqueado", () => {
  cy.get('[data-test="error"]')
    .should("contain", "locked out");
});