// DEF-01 regression check: text colour contrast must meet WCAG 2.x AA (4.5:1).
// Failed on mvp-1.1 (51 + 13 elements); passes after the colour fix. Run with
// `npm run test:defects` (add --config baseUrl=... for a local build).
const report = (violations) =>
  cy.task('table', violations.flatMap((v) => v.nodes.map((n) => ({ target: n.target[0], ...n.any[0].data && { ratio: n.any[0].data.contrastRatio, fg: n.any[0].data.fgColor, bg: n.any[0].data.bgColor } }))));
const contrast = { runOnly: { type: 'rule', values: ['color-contrast'] } };

describe('DEF-01 colour contrast (WCAG 1.4.3)', () => {
  it('library text meets 4.5:1', () => {
    cy.openPhysix('/', 'vi');
    cy.get('.experiment-card').should('have.length', 17);
    cy.injectAxe();
    cy.checkA11y(null, contrast, report);
  });

  it('pendulum Guided Lab text meets 4.5:1', () => {
    cy.openPhysix('/#/lab/pendulum/guided', 'en');
    cy.get('canvas').should('be.visible');
    cy.injectAxe();
    cy.checkA11y(null, contrast, report);
  });
});
