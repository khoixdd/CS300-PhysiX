// Feature 3 — Simple Pendulum Guided Lab (UC03.1). Data-driven test: TC-PEN-01.
import data from '../fixtures/pendulum-lengths.json';

describe('F3 Simple Pendulum (Guided)', () => {
  beforeEach(() => cy.openPhysix('/#/lab/pendulum/guided', 'en'));

  describe('TC-PEN-01: Run is enabled only for the planned trial-1 length (data-driven)', () => {
    data.rows.forEach((row) => {
      it(`${row.id}: length ${row.input} m → Run ${row.run} (${row.why})`, () => {
        cy.findByRole('textbox', { name: 'Length in metres' }).clear().type(row.input).blur();

        cy.findByRole('textbox', { name: 'Length in metres' }).should('have.value', row.shown);
        cy.findByRole('button', { name: 'Run' }).should(row.run === 'enabled' ? 'be.enabled' : 'be.disabled');
      });
    });
  });

  it('TC-PEN-02: Open Lab cannot be opened before the Guided assessment passes', () => {
    cy.openPhysix('/#/lab/pendulum/open', 'en');

    cy.location('hash').should('match', /experiments\/simple-pendulum/);
    cy.findByRole('button', { name: 'Start Guided' }).should('be.visible');
  });

  it('TC-PEN-03: the 3D bench and its essential controls are present', () => {
    cy.get('canvas').should('be.visible');
    ['Library', 'Lab assistant', 'Default view'].forEach((name) =>
      cy.findAllByRole('button', { name: new RegExp(name) }).should('have.length.at.least', 1),
    );
    cy.findByRole('textbox', { name: 'Mass in grams' }).should('be.visible');
    cy.get('.webgl-unavailable').should('not.exist');
  });
});
