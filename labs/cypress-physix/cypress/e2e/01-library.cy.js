// Feature 1 — Experiment library (UC02, Vietnamese default UI).
describe('F1 Experiment library', () => {
  beforeEach(() => cy.openPhysix('/', 'vi'));

  it('TC-LIB-01: the library lists 17 experiments and marks the 2 runnable ones', () => {
    cy.get('.experiment-card').should('have.length', 17);
    cy.get('.experiment-card .is-available').should('have.length', 2);
    cy.findByRole('heading', { name: 'Con lắc đơn' }).should('be.visible');
    cy.findByRole('heading', { name: 'Định luật Ohm' }).should('be.visible');
  });

  it('TC-LIB-02: search ignores Vietnamese accents ("con lac" finds "Con lắc đơn")', () => {
    cy.findByRole('textbox', { name: 'Tìm thí nghiệm' }).type('con lac');

    cy.get('.experiment-card').should('have.length', 1);
    cy.findByRole('heading', { name: 'Con lắc đơn' }).should('be.visible');
    cy.findByRole('link', { name: 'Tìm hiểu thí nghiệm' }).click();
    cy.findByRole('button', { name: 'Bắt đầu có hướng dẫn' }).should('be.visible');
  });

  it('TC-LIB-03: a planned experiment cannot be started and an unknown lab route returns to the library', () => {
    cy.openPhysix('/', 'en');
    cy.findByRole('textbox', { name: 'Search experiments' }).type('sound');
    cy.findByRole('link', { name: 'Explore experiment' }).click();
    cy.findByRole('button', { name: 'Interactive experiment coming soon' }).should('be.disabled');

    cy.openPhysix('/#/experiments/boyle-law', 'en');
    cy.location('hash').should('eq', '#/');
    cy.get('.experiment-card').should('have.length', 17);
  });
});
