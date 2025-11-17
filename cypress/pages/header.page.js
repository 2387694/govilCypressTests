class HeaderPage {
searchInput() { return cy.get('input[type="search"]').or(() => cy.get('input[placeholder*="חפש"]')) }
searchButton() { return cy.get('button[type="submit"]').or(() => cy.get('[aria-label="Search"]')) }
suggestions() { return cy.get('[role="listbox"]').or(() => cy.get('.search-suggestions')) }
}
export default new HeaderPage()