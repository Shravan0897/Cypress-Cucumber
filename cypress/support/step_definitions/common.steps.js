const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

Given("I open {string}", (pathOrUrl) => {
  if (pathOrUrl.startsWith("http")) {
    cy.visit(pathOrUrl);
  } else {
    cy.visit(pathOrUrl);
  }
});

Then("the page title should contain {string}", (text) => {
  cy.title().should("include", text);
});

Then("I should see the heading {string}", (text) => {
  cy.get("h1").should("contain.text", text);
});

When("I fill in {string} with {string}", (name, value) => {
  cy.get(`input[name="${name}"], input#${name}`).clear().type(value);
});

When("I click the login button", () => {
  cy.get('button[type="submit"], button.radius').first().click();
});

Then("I should see a flash message containing {string}", (text) => {
  cy.get("#flash").should("contain.text", text);
});

When("I toggle checkbox number {int}", (index) => {
  cy.get("#checkboxes input").eq(index - 1).click();
});

Then("checkbox number {int} should be checked", (index) => {
  cy.get("#checkboxes input").eq(index - 1).should("be.checked");
});

Then("checkbox number {int} should not be checked", (index) => {
  cy.get("#checkboxes input").eq(index - 1).should("not.be.checked");
});
