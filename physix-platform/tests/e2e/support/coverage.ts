import { test as base } from '@playwright/test';
import MCR from 'monocart-coverage-reports';

import { systemCoverageOptions } from '../../../scripts/system-coverage/system-coverage-options.mjs';

/**
 * System-test coverage (SCRUM-102). When PHYSIX_SYSTEM_COVERAGE=1, every test
 * records the V8 JavaScript coverage of the real application in the browser
 * (Chromium/Edge) while it exercises the UI. `resetOnNavigation: false` keeps
 * the counts across reloads, which several workflows test on purpose.
 * Without the variable the fixture does nothing, so normal runs are unchanged.
 *
 * Specs import `test` and `expect` from here instead of '@playwright/test'.
 */
export const test = base.extend<{ systemCoverage: void }>({
    systemCoverage: [
        async ({ page, browserName }, use) => {
            const enabled = process.env.PHYSIX_SYSTEM_COVERAGE === '1' && browserName === 'chromium';
            if (enabled) await page.coverage.startJSCoverage({ resetOnNavigation: false });
            await use();
            if (enabled) {
                const entries = await page.coverage.stopJSCoverage();
                await MCR(systemCoverageOptions).add(entries);
            }
        },
        { auto: true },
    ],
});

export { expect, type Page } from '@playwright/test';
