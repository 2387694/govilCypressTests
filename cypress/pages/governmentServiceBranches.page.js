class GovernmentServiceBranchesPage {
servicesList() { return cy.get('[data-testid="service-list"]').or(() => cy.get('.service-list')) }
serviceCards() { return cy.get('.service-card').or(() => cy.get('.govil-card')) }
}
export default new GovernmentServiceBranchesPage()