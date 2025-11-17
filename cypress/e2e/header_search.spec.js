import HeaderPage from '../pages/header.page'


describe('Header - Search component', () => {
beforeEach(() => {
cy.visit('/')
})


it('search box accepts input and navigates to results', () => {
HeaderPage.searchInput().should('exist').type('בדיקה{enter}')
cy.url().should('include', '/search')
cy.contains('בדיקה').should('exist')
})


it('shows suggestions while typing', () => {
HeaderPage.searchInput().clear().type('תורים')
HeaderPage.suggestions().should('exist').and('not.be.empty')
})


it('clear button works and search is cleared', () => {
HeaderPage.searchInput().clear().type('מבחן')
// try to click clear button if present
cy.get('button[aria-label="Clear"]').click({ force: true }).then(() => {
HeaderPage.searchInput().should('have.value', '')
})
})
})
