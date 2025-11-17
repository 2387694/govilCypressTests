Cypress.Commands.add('visitWithRetries', (url, options = {}) => {
const attempts = 3
let attempt = 0
function _visit(resolve, reject) {
attempt++
cy.visit(url, options).then(resolve).catch(err => {
if (attempt < attempts) {
_visit(resolve, reject)
} else {
reject(err)
}
})
}
return new Cypress.Promise((resolve, reject) => _visit(resolve, reject))
})