class GoVisitAuthorityPage {
services() { return cy.get('.authority-services').or(() => cy.get('.service-item')).or(() => cy.get('[data-role="services-list"]')) }
}
export default new GoVisitAuthorityPage()
