// Feature 5 — Lab assistant (Level 2 AI panel, NFR-U8).
describe('F5 Lab assistant', () => {
  it('TC-AI-01: the pendulum assistant opens from the keyboard beside the bench', () => {
    cy.openPhysix('/#/lab/pendulum/guided', 'en');
    cy.findByRole('button', { name: 'Lab assistant' }).as('trigger').should('have.attr', 'aria-expanded', 'false');
    cy.get('@trigger').focus().realPress('Enter'); // a real key press (CDP), not a synthetic click

    cy.findByRole('dialog', { name: 'Lab assistant' }).should('be.visible');
    cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    cy.focused().closest('.assistant-drawer').should('exist');
    cy.get('.drawer-scrim').should('not.exist'); // not modal: the lab stays usable
  });

  it('TC-AI-02: without live AI the assistant answers from built-in guidance', () => {
    cy.openPhysix('/#/lab/pendulum/guided', 'en');
    cy.findByRole('button', { name: 'Lab assistant' }).click();
    cy.findByRole('dialog', { name: 'Lab assistant' }).within(() => {
      cy.findByRole('button', { name: 'How does the timer work?' }).click();
      cy.get('.assistant-answer').should('contain.text', 'start the stopwatch yourself');
      cy.findByRole('textbox', { name: 'Ask about this experiment' }).type('Why does length matter?{enter}');
      cy.findByRole('status').should('contain.text', 'Live AI is unavailable');
    });
  });

  it("TC-AI-03: the Ohm's Law assistant follows the step, never acts on the circuit, and Escape closes it", () => {
    cy.openPhysix('/#/lab/ohms-law/guided', 'en');
    cy.findByRole('button', { name: 'Lab assistant' }).as('trigger').focus().realPress('Enter');
    cy.findByRole('dialog', { name: 'Lab assistant' }).as('panel').should('contain.text', 'Step 1/6');
    cy.findByRole('button', { name: 'Auto-wire' }).click();
    cy.findByRole('button', { name: /Next step/ }).click();
    cy.get('@panel').should('contain.text', 'Step 2/6');
    cy.get('@panel').within(() => {
      cy.findAllByRole('button', { name: /Confirm|Record|Apply/i }).should('not.exist');
      cy.findByRole('button', { name: 'How do I connect the meters?' }).focus(); // Escape works inside the panel
    });

    cy.realPress('Escape');
    cy.findByRole('dialog', { name: 'Lab assistant' }).should('not.exist');
    cy.get('@trigger').should('have.focus').and('have.attr', 'aria-expanded', 'false');
  });
});
