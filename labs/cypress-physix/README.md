# In-class Lab 2: PhysiX UI tests with Cypress

Students: Trần Thiên Phúc (24125076), Đặng Trần Tuấn Khôi (24125034), Trần Đặng Lê Huy (24125057).

Cypress end-to-end UI tests for PhysiX (<https://physix.physix.workers.dev>): 15 test cases for 5 features, plus a bonus axe-core accessibility check. The test cases, results and defects are in [docs/UI_Test_Automation_Report.md](docs/UI_Test_Automation_Report.md).

This folder is a standalone npm package, separate from `physix-platform/`, so the PhysiX build and deploy workflows do not download Cypress.

## Install and run

You need Node.js 22.x and Microsoft Edge. Electron has no WebGL in headless mode, so it cannot render the 3D workspaces.

```powershell
cd labs/cypress-physix
npm ci
npm run cy:open       # interactive Cypress window (Edge)
npm test              # all specs headless → cypress/reports/index.html
npm run test:local    # against a local preview on http://127.0.0.1:5173
npm run test:defects  # DEF-01 contrast regression check (fails on mvp-1.1, passes once the fix is deployed)
```

## Layout

```
cypress/e2e/01-library.cy.js        F1 Experiment library   TC-LIB-01..03
cypress/e2e/02-language.cy.js       F2 Language             TC-LANG-01..03
cypress/e2e/03-pendulum.cy.js       F3 Simple Pendulum      TC-PEN-01..03 (01 is data-driven)
cypress/e2e/04-ohms-law.cy.js       F4 Ohm's Law            TC-OHM-01..03
cypress/e2e/05-assistant.cy.js      F5 Lab assistant        TC-AI-01..03
cypress/e2e/06-accessibility.cy.js  Bonus                   TC-A11Y-01..02
cypress/defects/                    DEF-01 colour contrast
cypress/fixtures/pendulum-lengths.json
cypress/support/commands.js         cy.openPhysix, cy.recordOhmReading
```

## Demo (about 5 minutes)

1. Run `npm run cy:open` and pick `04-ohms-law.cy.js`. Watch the switch being refused on an unwired bench, the step order being enforced, and the confirmed reading surviving a reload.
2. Run `03-pendulum.cy.js` to show the data-driven test: four length rows from the fixture.
3. Run `05-assistant.cy.js` to show the assistant opened and closed with real key presses.
4. Show a failure: run `npm run test:defects` against the live mvp-1.1 site, which reports the colour-contrast defect DEF-01. The same check passes on a local build with the fix (`npx cypress run --browser edge --config "baseUrl=http://127.0.0.1:5173,specPattern=cypress/defects/**/*.cy.js"`).
5. Run `npm test` and open `cypress/reports/index.html`. Use this report for the Moodle screenshot.
