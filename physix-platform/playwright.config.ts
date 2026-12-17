import os from 'node:os';
import path from 'node:path';

import { defineConfig } from '@playwright/test';

// Set PHYSIX_E2E_BASE_URL (for example https://physix.<subdomain>.workers.dev) to run the
// same suites against a deployment instead of a local production preview.
const deployedBaseUrl = process.env.PHYSIX_E2E_BASE_URL?.replace(/\/+$/, '');

export default defineConfig({
    testDir: './tests/e2e',
    // The live-AI spec needs the AI stack (npm run test:e2e:ai); the default build is offline.
    testIgnore: process.env.PHYSIX_E2E_AI === '1' ? [] : ['**/ai-assistant-live.spec.ts'],
    timeout: 300_000,
    expect: { timeout: 15_000 },
    workers: 1,
    outputDir: path.join(os.tmpdir(), 'physix-ui-evidence'),
    use: {
        baseURL: deployedBaseUrl ?? 'http://127.0.0.1:5173',
        viewport: { width: 1600, height: 1000 },
        actionTimeout: 15_000,
        // Installed Chromium-based browser: chrome (default), msedge or chromium.
        channel: process.env.PHYSIX_E2E_CHANNEL ?? 'chrome',
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
    webServer: deployedBaseUrl
        ? undefined
        : {
              // Serve the production bundle: a cold Vite dev transform of the 3D
              // workspace takes longer than a Playwright assertion timeout on CI.
              command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 5173',
              url: 'http://127.0.0.1:5173',
              timeout: 120_000,
              reuseExistingServer: true,
          },
});
