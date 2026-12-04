// Feature 4 — Ohm's Law Guided Lab (UC03.2, Vietnamese UI).
describe("F4 Ohm's Law (Guided)", () => {
  beforeEach(() => {
    cy.openPhysix('/#/lab/ohms-law/guided', 'vi');
    cy.findByRole('heading', { name: /Bước 1/ }, { timeout: 60000 }).should('exist');
  });

  const toStep3 = () => {
    cy.findByRole('button', { name: 'Nối dây mẫu' }).click();
    cy.findByRole('button', { name: /Tiếp theo/ }).click();
    cy.findByRole('button', { name: 'Đóng khóa K' }).click();
    cy.findByRole('button', { name: /Tiếp theo/ }).click();
    cy.findByRole('heading', { name: /Bước 3/ }).should('exist');
  };

  it('TC-OHM-01: switch K cannot close on an unwired bench', () => {
    cy.findByRole('button', { name: /Tiếp theo/ }).should('be.disabled');
    cy.findByRole('button', { name: 'Đóng khóa K' }).click();

    cy.findAllByRole('alert').should('contain.text', 'Chưa đóng được khóa K');
    cy.findByRole('heading', { name: /Bước 1/ }).should('exist');
  });

  it('TC-OHM-02: only the next planned voltage (2 V) can be recorded', () => {
    toStep3();
    cy.findByRole('button', { name: '4V' }).click();

    cy.findByRole('button', { name: 'Ghi số liệu' }).should('be.disabled');
    cy.contains('Mức điện áp kế tiếp là 2 V').should('be.visible');
  });

  it('TC-OHM-03: a confirmed reading survives a reload, a provisional one does not', () => {
    toStep3();
    cy.recordOhmReading(2);
    cy.findByRole('button', { name: 'X (1/5)' }).should('exist');
    cy.findByRole('button', { name: '4V' }).click();
    cy.findByRole('button', { name: 'Ghi số liệu' }).click();
    cy.get('tr.is-provisional').should('have.length', 1);

    cy.reload();
    cy.findByRole('heading', { name: /Bước 3/ }, { timeout: 60000 }).should('exist');
    cy.findByRole('button', { name: 'X (1/5)' }).should('exist');
    cy.get('.ohms-provisional').should('not.exist');
    cy.contains('Mức điện áp cần đo tiếp:').should('contain.text', '4 V');
  });
});
