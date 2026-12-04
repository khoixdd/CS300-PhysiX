// Reusable steps. Queries use accessible roles and names (Testing Library's
// cy.findByRole), the same names a screen reader announces, so the tests also
// check that controls are labelled.

/**
 * Open a PhysiX route in a chosen UI language. The app remembers the language
 * in localStorage ('physix.locale'); Cypress clears storage between tests, so
 * each test starts from a known language and an empty session.
 */
Cypress.Commands.add('openPhysix', (route = '/', locale = 'en') => {
  cy.visit(route, {
    onBeforeLoad(win) {
      if (locale) win.localStorage.setItem('physix.locale', locale);
    },
  });
});

/** Record (Ghi số liệu) and confirm (Xác nhận) one Ohm's Law reading, Vietnamese UI. */
Cypress.Commands.add('recordOhmReading', (volts) => {
  cy.findByRole('button', { name: `${volts}V` }).click();
  cy.findByRole('button', { name: 'Ghi số liệu' }).click();
  cy.findByRole('button', { name: 'Xác nhận' }).click();
});
