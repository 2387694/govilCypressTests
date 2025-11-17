import GoVisitAuthorityPage from '../pages/govisitAuthority.page'


describe('GoVisit - authority services appointment links', () => {
it('loops services and clicks appointment link for each', () => {
cy.visit('https://govisit.gov.il/he/authorities/authority/262')
// attempt to locate each service item and click its appointment link
GoVisitAuthorityPage.services().each($el => {
cy.wrap($el).within(() => {
cy.contains('לזימון תור').then($btn => {
if ($btn.length) {
cy.wrap($btn).click()
cy.url().should('include', 'appointment')
cy.go('back')
}
})
})
})
})
})