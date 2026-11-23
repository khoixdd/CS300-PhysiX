import os from 'node:os';
import path from 'node:path';

import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    timeout: 300_000,
    expect: { timeout: 15_000 },
    workers: 1,
    outputDir: path.join(os.tmpdir(), 'physix-ui-evidence'),
    use: {
        baseURL: 'http://127.0.0.1:5173',
        viewport: { width: 1600, height: 1000 },
        actionTimeout: 15_000,
        channel: 'chrome',
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
    webServer: {
        // Serve the production bundle: a cold Vite dev transform of the 3D
        // workspace takes longer than a Playwright assertion timeout on CI.
        command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 5173',
        url: 'http://127.0.0.1:5173',
        timeout: 120_000,
        reuseExistingServer: true,
    },
});
