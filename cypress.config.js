const { defineConfig } = require('cypress')


module.exports = defineConfig({
e2e: {
baseUrl: 'https://www.gov.il',
specPattern: 'cypress/e2e/**/*.spec.js',
supportFile: 'cypress/support/e2e.js',
setupNodeEvents (on, config) {
// implement node event listeners if needed
}
}
})