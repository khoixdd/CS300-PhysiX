// Bonus (lab task 6) — automated accessibility check with axe-core (cypress-axe).
// Colour contrast is included again since DEF-01 was fixed; cypress/defects/
// keeps the contrast-only regression check. Automated rules find only part of
// the WCAG problems; they do not replace a manual keyboard and screen-reader
// review.
const report = (violations) =>
  cy.task('table', violations.map(({ id, impact, nodes }) => ({ rule: id, impact, nodes: nodes.length })));
const wcagAA = {
  runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] },
  includedImpacts: ['critical', 'serious'],
};

describe('Bonus: accessibility (axe-core)', () => {
  it('TC-A11Y-01: library page has no critical or serious WCAG 2.x A/AA violations', () => {
    cy.openPhysix('/', 'vi');
    cy.get('.experiment-card').should('have.length', 17);
    cy.injectAxe();
    cy.checkA11y(null, wcagAA, report);
  });

  it('TC-A11Y-02: pendulum Guided Lab has no critical or serious WCAG 2.x A/AA violations', () => {
    cy.openPhysix('/#/lab/pendulum/guided', 'en');
    cy.get('canvas').should('be.visible');
    cy.injectAxe();
    cy.checkA11y(null, wcagAA, report);
  });
});
