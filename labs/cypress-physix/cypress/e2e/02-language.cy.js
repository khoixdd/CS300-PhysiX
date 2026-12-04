// Feature 2 — Language (VI default, remembered VI/EN selector).
describe('F2 Language', () => {
  it('TC-LANG-01: a first visit opens in Vietnamese', () => {
    cy.openPhysix('/', null); // no stored preference

    cy.get('html').should('have.attr', 'lang', 'vi');
    cy.findByRole('combobox', { name: 'Ngôn ngữ' }).should('have.value', 'vi');
    cy.findByRole('heading', { name: 'Con lắc đơn' }).should('be.visible');
  });

  it('TC-LANG-02: choosing English is remembered after a reload', () => {
    cy.openPhysix('/', null);
    cy.findByRole('combobox', { name: 'Ngôn ngữ' }).select('en');
    cy.get('html').should('have.attr', 'lang', 'en');

    cy.reload();
    cy.findByRole('combobox', { name: 'Language' }).should('have.value', 'en');
    cy.findByRole('heading', { name: 'Simple Pendulum' }).should('be.visible');
  });

  it('TC-LANG-03: switching language keeps a prepared pendulum length', () => {
    cy.openPhysix('/#/lab/pendulum/guided', 'vi');
    cy.findByRole('textbox', { name: 'Chiều dài theo mét' }).clear().type('0.5').blur();

    cy.findByRole('combobox', { name: 'Ngôn ngữ' }).select('en');
    cy.findByRole('textbox', { name: 'Length in metres' }).should('have.value', '0.50');
  });
});
