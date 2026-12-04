const { defineConfig } = require('cypress');

module.exports = defineConfig({
  // HTML run report (submission screenshot): cypress/reports/index.html
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportPageTitle: 'PhysiX UI tests (Cypress)',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  e2e: {
    // Live deployment by default; npm run test:local targets a local preview.
    baseUrl: 'https://physix.physix.workers.dev',
    viewportWidth: 1600,
    viewportHeight: 1000,
    defaultCommandTimeout: 20000, // 3D workspaces mount WebGL first
    video: false,
    retries: 0, // a pass must be a first-attempt pass
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      // Print axe results in the terminal (cy.task('table') in the a11y spec).
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
        table(rows) {
          console.table(rows);
          return null;
        },
      });
      return config;
    },
  },
});
