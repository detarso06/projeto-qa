const {
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

When("iniciar checkout", () => {
  cy.get('[data-test="checkout"]').click();
});

When("preencher os dados da compra", () => {
  cy.get('[data-test="firstName"]').type("Paulo");
  cy.get('[data-test="lastName"]').type("Teste");
  cy.get('[data-test="postalCode"]').type("63000");

  cy.get('[data-test="continue"]').click();
});

When("finalizar compra", () => {
  cy.get('[data-test="finish"]').click();
});

Then("a compra deve ser concluída com sucesso", () => {
  cy.contains("Thank you for your order!")
    .should("be.visible");
});
When("continuar checkout sem preencher dados", () => {
  cy.get('[data-test="continue"]').click();
});

Then("deve exibir mensagem de erro no checkout", () => {
  cy.get('[data-test="error"]')
    .should("be.visible");
});