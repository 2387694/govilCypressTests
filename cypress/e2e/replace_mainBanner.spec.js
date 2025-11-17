import GovilLandingPage from '../pages/govilLanding.page'


describe('Replace mainBanner response data', () => {
it('stubs mainBanner on PMO landing page with public security banner', () => {
// load fixture containing mainBanner data (from ministry_of_public_security)
cy.fixture('mainBanner.json').then(bannerData => {
cy.intercept('GET', '**/content/**', (req) => {
req.on('response', (res) => {
try {
if (res.body && res.body.mainBanner) {
res.body.mainBanner = bannerData
}
} catch (e) {}
})
}).as('contentReq')


cy.visit('/he/departments/prime_ministers_office/govil-landing-page')
cy.wait('@contentReq', { timeout: 20000 })
// verify that the banner is present with a property from fixture
cy.get('main').within(() => {
cy.contains(bannerData.title || bannerData.headline || '').should('exist')
})
})
})
})