const {
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

When("abrir o menu lateral", () => {
  cy.get('#react-burger-menu-btn').click();
});

When("clicar em logout", () => {
  cy.get('#logout_sidebar_link').click();
});

Then("deve voltar para a tela de login", () => {
  cy.url().should("eq", "https://www.saucedemo.com/");
});