const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

Given("que o usuário realizou login", () => {
  cy.visit("https://www.saucedemo.com/");

  cy.get('[data-test="username"]').type("standard_user");
  cy.get('[data-test="password"]').type("secret_sauce");

  cy.get('[data-test="login-button"]').click();
});

When("adicionar um produto ao carrinho", () => {
  cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
});

When("acessar o carrinho", () => {
  cy.get('.shopping_cart_link').click();
});

Then("o produto deve estar no carrinho", () => {
  cy.contains("Sauce Labs Backpack")
    .should("be.visible");
});
When("remover o produto do carrinho", () => {
  cy.get('[data-test="remove-sauce-labs-backpack"]').click();
});

Then("o carrinho deve ficar vazio", () => {
  cy.get('.cart_item')
    .should('not.exist');
});