#!/usr/bin/env node
/**
 * Automated system test of the live AI assistant (SCRUM-94), one command:
 *
 *   npm run test:e2e:ai              # run tests/e2e/ai-assistant-live.spec.ts
 *   npm run test:e2e:ai -- --coverage  # same, recording system coverage (used by coverage:system)
 *
 * It starts the whole chain the learner uses, with only the OpenAI endpoint
 * replaced by a deterministic stub:
 *
 *   browser (production build, VITE_PHYSIX_API_URL → PhysiX server)
 *     → physix-server (Node, real proxy code, key held server-side)
 *       → stub Chat Completions endpoint (physix-server/scripts/stub-openai.mjs)
 *
 * The real GPT-4o mini is checked separately with
 * `node physix-server/scripts/ai-live-smoke.mjs` and the team's key.
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const platform = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const serverDir = path.resolve(platform, '../physix-server');
const node = process.execPath;
const bin = (p) => path.join(platform, 'node_modules', p);
const log = (msg) => console.log(`[e2e:ai] ${msg}`);

const coverage = process.argv.includes('--coverage');
const extra = process.argv.slice(2).filter((a) => a !== '--coverage');
const WEB_PORT = 4175;
const API_PORT = 8788;
const STUB_PORT = 8790;
const webUrl = `http://127.0.0.1:${WEB_PORT}`;
const apiUrl = `http://127.0.0.1:${API_PORT}`;
const outDir = coverage ? 'dist-coverage-ai' : 'dist-ai';

async function waitFor(url) {
    for (let i = 0; i < 120; i++) {
        try {
            if ((await fetch(url)).ok) return true;
        } catch {
            /* not ready yet */
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
    }
    return false;
}

log(`build ${outDir} with VITE_PHYSIX_API_URL=${apiUrl}`);
const build = spawnSync(
    node,
    [
        bin('vite/bin/vite.js'),
        'build',
        ...(coverage ? ['--sourcemap'] : []),
        '--outDir',
        outDir,
        '--emptyOutDir',
    ],
    { cwd: platform, stdio: 'inherit', env: { ...process.env, VITE_PHYSIX_API_URL: apiUrl } },
);
if (build.status !== 0) process.exit(1);

// Separate processes: Playwright runs synchronously below and would block an in-process server.
const stubUrl = `http://127.0.0.1:${STUB_PORT}/v1/chat/completions`;
const stub = spawn(node, ['scripts/stub-openai.mjs', String(STUB_PORT)], {
    cwd: serverDir,
    stdio: 'inherit',
});
log(`stub provider ${stubUrl}`);
const dataDir = mkdtempSync(path.join(os.tmpdir(), 'physix-e2e-ai-'));
const api = spawn(node, ['src/index.js'], {
    cwd: serverDir,
    stdio: ['ignore', 'inherit', 'inherit'],
    env: {
        ...process.env,
        PORT: String(API_PORT),
        PHYSIX_DATA_DIR: dataDir,
        PHYSIX_AI_PROVIDER_URL: stubUrl,
        PHYSIX_AI_API_KEY: 'stub-server-side-key',
        PHYSIX_AI_MODEL: 'gpt-4o-mini',
        // Short upstream timeout so the timeout scenario stays quick (production: 15 s).
        PHYSIX_AI_TIMEOUT_MS: '3000',
        PHYSIX_AI_RATE_MAX: '500',
        PHYSIX_AI_IP_RATE_MAX: '1000',
        PHYSIX_ALLOWED_ORIGINS: webUrl,
    },
});
const preview = spawn(
    node,
    [
        bin('vite/bin/vite.js'),
        'preview',
        '--outDir',
        outDir,
        '--host',
        '127.0.0.1',
        '--port',
        String(WEB_PORT),
        '--strictPort',
    ],
    { cwd: platform, stdio: 'ignore' },
);

let status = 1;
try {
    if (!(await waitFor(`${apiUrl}/api/health`)) || !(await waitFor(webUrl)))
        throw new Error('stack did not start');
    log(`health ${JSON.stringify(await (await fetch(`${apiUrl}/api/health`)).json())}`);
    status =
        spawnSync(
            node,
            [
                bin('@playwright/test/cli.js'),
                'test',
                'tests/e2e/ai-assistant-live.spec.ts',
                ...extra,
            ],
            {
                cwd: platform,
                stdio: 'inherit',
                env: {
                    ...process.env,
                    PHYSIX_E2E_BASE_URL: webUrl,
                    PHYSIX_E2E_AI: '1',
                    PHYSIX_E2E_API_URL: apiUrl,
                    ...(coverage ? { PHYSIX_SYSTEM_COVERAGE: '1' } : {}),
                },
            },
        ).status ?? 1;
} catch (error) {
    console.error(error);
} finally {
    preview.kill();
    api.kill();
    stub.kill();
    rmSync(dataDir, { recursive: true, force: true });
}
process.exit(status);
