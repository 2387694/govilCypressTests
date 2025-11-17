import GovernmentServiceBranchesPage from '../pages/governmentServiceBranches.page'


describe('Government Service Branches - network checks', () => {
beforeEach(() => {
cy.intercept('GET', '**/search**').as('searchReq')
cy.intercept('GET', '**/api/**').as('apiReq')
cy.intercept('GET', '**/assets/**').as('assetsReq')
cy.visit('/he/government-service-branches')
})


it('three key requests return 200', () => {
cy.wait('@searchReq', { timeout: 20000 }).its('response.statusCode').should('eq', 200)
cy.wait('@apiReq', { timeout: 20000 }).its('response.statusCode').should('eq', 200)
cy.wait('@assetsReq', { timeout: 20000 }).its('response.statusCode').should('eq', 200)
})
})
