#!/usr/bin/env node
/**
 * System-test coverage, one command (SCRUM-102):
 *
 *   npm run coverage:system
 *
 * 1. Builds the application with source maps into dist-coverage/ (the
 *    deployment bundle in dist/ is not touched).
 * 2. Serves it with `vite preview` on 127.0.0.1:4174.
 * 3. Runs the automated system tests (Playwright, tests/e2e) against it with
 *    PHYSIX_SYSTEM_COVERAGE=1, so each test records browser V8 coverage.
 *    Then runs the live-AI scenarios (SCRUM-94) against an AI-enabled build,
 *    the PhysiX server and a stub provider (scripts/e2e-ai/run.mjs --coverage).
 * 4. Maps the coverage back to src/ through the source maps and writes
 *    reports/system/coverage/ (HTML, coverage-summary.json, console summary).
 *
 * Unit coverage is never added here: only the browser running the real app
 * during system tests contributes. Set PHYSIX_E2E_CHANNEL (chrome, msedge,
 * chromium) to choose the installed Chromium browser; the default is chrome.
 */
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import MCR from 'monocart-coverage-reports';

import { systemCoverageOptions } from './system-coverage-options.mjs';

const platform = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const port = 4174;
const baseUrl = `http://127.0.0.1:${port}`;
const node = process.execPath;
const bin = (p) => path.join(platform, 'node_modules', p);
const log = (msg) => console.log(`[coverage:system] ${msg}`);

function run(args, env = {}) {
    log(`$ node ${args.map((a) => path.relative(platform, a) || a).join(' ')}`);
    return spawnSync(node, args, { cwd: platform, stdio: 'inherit', env: { ...process.env, ...env } }).status ?? 1;
}

const playwrightArgs = process.argv.slice(2).filter((arg) => arg !== '--no-ai');
const withAi = !process.argv.includes('--no-ai') && playwrightArgs.every((arg) => arg.startsWith('-'));

await MCR(systemCoverageOptions).cleanCache();
rmSync(path.join(platform, 'dist-coverage'), { recursive: true, force: true });

if (run([bin('vite/bin/vite.js'), 'build', '--sourcemap', '--outDir', 'dist-coverage', '--emptyOutDir']) !== 0) {
    console.error('Build failed.');
    process.exit(1);
}

const preview = spawn(node, [bin('vite/bin/vite.js'), 'preview', '--outDir', 'dist-coverage', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: platform,
    stdio: 'ignore',
});
let testStatus = 1;
try {
    for (let i = 0; i < 60; i++) {
        try {
            if ((await fetch(baseUrl)).ok) break;
        } catch {
            /* not ready yet */
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
    }
    testStatus = run([bin('@playwright/test/cli.js'), 'test', ...playwrightArgs], {
        PHYSIX_E2E_BASE_URL: baseUrl,
        PHYSIX_SYSTEM_COVERAGE: '1',
    });
} finally {
    preview.kill();
}

// SCRUM-94: the live-AI scenarios need an AI-enabled build plus the PhysiX
// server; scripts/e2e-ai/run.mjs starts that stack and records into the same
// coverage cache. Skip with --no-ai, or when only some specs were selected.
if (withAi) {
    const aiStatus = run([path.join(platform, 'scripts/e2e-ai/run.mjs'), '--coverage']);
    if (aiStatus !== 0) testStatus = aiStatus;
}

const results = await MCR(systemCoverageOptions).generate();
const summary = results?.summary;
const out = path.join(platform, 'reports/system');
mkdirSync(out, { recursive: true });
const metrics = summary
    ? Object.fromEntries(['statements', 'branches', 'functions', 'lines'].map((k) => [k, { covered: summary[k].covered, total: summary[k].total, pct: summary[k].pct }]))
    : null;
const commit = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: platform, encoding: 'utf8' }).stdout.trim();
writeFileSync(
    path.join(out, 'system-coverage-summary.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), commit, node: process.version, browserChannel: process.env.PHYSIX_E2E_CHANNEL ?? 'chrome', playwrightExitStatus: testStatus, metrics }, null, 2),
);
if (metrics) log(`system statements ${metrics.statements.pct}% (${metrics.statements.covered}/${metrics.statements.total})`);
log(`report → ${path.relative(platform, systemCoverageOptions.outputDir)}/index.html`);
if (!existsSync(path.join(systemCoverageOptions.outputDir, 'coverage-summary.json'))) log('warning: no coverage-summary.json was written');
process.exit(testStatus === 0 && metrics ? 0 : 1);
