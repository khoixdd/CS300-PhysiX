#!/usr/bin/env node
/**
 * One command for the whole unit-testing activity (SCRUM-100):
 *
 *   npm run test:unit            (from physix-platform/)
 *
 * 1. GENERATE  every agent in agents.mjs writes its test file.
 * 2. EXECUTE   Vitest runs the frontend unit tests (tests/scientific and the
 *              generated tests/unit) with V8 coverage; node:test runs the
 *              backend unit tests under c8.
 * 3. REPORT    reports/unit/unit-test-report.{json,md} lists every case with
 *              its agent, component, kind, result and source commit, plus the
 *              unit coverage of both packages.
 *
 * The exit status is non-zero when any test fails or a runner errors, so CI
 * and the developer see the failure. Options: --no-coverage, --generate-only.
 */
import { spawnSync, execSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { AGENTS } from './agents.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const platform = path.resolve(here, '../..');
const server = path.resolve(platform, '../physix-server');
const out = path.join(platform, 'reports/unit');
const args = new Set(process.argv.slice(2));
const withCoverage = !args.has('--no-coverage');

const rel = (p) => path.relative(path.resolve(platform, '..'), p).replaceAll('\\', '/');
const log = (msg) => console.log(`[test-agents] ${msg}`);

// Existing hand-written unit suites keep their own coverage ownership.
const EXISTING = {
    'tests/scientific/pendulumOde.test.ts': 'src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)',
    'tests/scientific/pendulumGuidedFlow.test.ts': 'src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts',
    'tests/scientific/pendulumSession.test.ts': 'src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts',
    'tests/scientific/ohmsLawSolver.test.ts': 'src/simulation-core/solvers/electrical/ohmsLawSolver.ts',
    'tests/scientific/ohmsLawGuidedFlow.test.ts': 'src/experiments/ohms-law + src/store/useOhmsLawStore.ts',
    'tests/scientific/circuitDiagnosis.test.ts':
        'src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)',
    'physix-server/tests/api.test.js': 'physix-server/src (app, config, ai, jsonStore, worker entry)',
    'physix-server/tests/worker.test.js': 'physix-server/src/worker.js',
    'physix-server/tests/ai-live.test.js':
        'physix-server/src/ai.js + physix-server/src/validation.js (SCRUM-94 live context, prompt, suggestion allow-list, provider stub)',
};

function run(cmd, cmdArgs, cwd, env = {}) {
    log(`$ ${cmd} ${cmdArgs.join(' ')}   (in ${rel(cwd) || '.'})`);
    // No shell: paths with spaces (for example a Windows user folder) stay intact.
    const result = spawnSync(cmd, cmdArgs, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
    return result.status ?? 1;
}

function git(command) {
    try {
        return execSync(`git ${command}`, { cwd: platform, encoding: 'utf8' }).trim();
    } catch {
        return 'unknown';
    }
}

// 1. GENERATE ---------------------------------------------------------------
const generated = [];
rmSync(path.join(platform, 'tests/unit/generated'), { recursive: true, force: true });
rmSync(path.join(server, 'tests/generated'), { recursive: true, force: true });
for (const agent of AGENTS) {
    const file =
        agent.level === 'frontend'
            ? path.join(platform, 'tests/unit/generated', `${agent.id}.generated.test.ts`)
            : path.join(server, 'tests/generated', `${agent.id}.generated.test.js`);
    mkdirSync(path.dirname(file), { recursive: true });
    const source = agent.generate();
    writeFileSync(file, source);
    const count = (source.match(/"kind": "/g) ?? []).length;
    generated.push({ agent: agent.id, level: agent.level, component: agent.component, oracle: agent.oracle, file: rel(file), generatedCases: count });
    log(`generated ${String(count).padStart(3)} cases  ${agent.id.padEnd(26)} → ${rel(file)}`);
}
if (args.has('--generate-only')) process.exit(0);

// 2. EXECUTE ----------------------------------------------------------------
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const vitestArgs = [
    path.join(platform, 'node_modules/vitest/vitest.mjs'), 'run', 'tests/scientific', 'tests/unit',
    '--reporter=default', '--reporter=json', `--outputFile.json=${path.join(out, 'vitest-results.json')}`,
];
if (withCoverage) vitestArgs.push('--coverage.enabled', `--coverage.reportsDirectory=${path.join(out, 'coverage-frontend')}`);
const frontendStatus = run(process.execPath, vitestArgs, platform);

const reporter = pathToFileURL(path.join(here, 'node-json-reporter.mjs')).href;
const nodeTestArgs = [
    '--test',
    '--test-reporter=spec', '--test-reporter-destination=stdout',
    `--test-reporter=${reporter}`, `--test-reporter-destination=${path.join(out, 'node-test-results.json')}`,
    // The HTTP system suite starts a server and runs separately via npm test in physix-server.
    ...readdirSync(path.join(server, 'tests'))
        .filter((file) => file.endsWith('.test.js') && file !== 'system-http.test.js')
        .map((file) => `tests/${file}`),
    'tests/generated/*.test.js',
];
const backendStatus = withCoverage
    ? run(process.execPath, [path.join(platform, 'node_modules/c8/bin/c8.js'), '--reporter=text-summary', '--reporter=json-summary', '--reporter=html', `--report-dir=${path.join(out, 'coverage-backend')}`, '--include=src/**', process.execPath, ...nodeTestArgs], server)
    : run(process.execPath, nodeTestArgs, server);

// 3. REPORT -----------------------------------------------------------------
const commit = git('rev-parse HEAD');
const dirty = git('status --porcelain') !== '';
const kindOf = (name) => /^\[(normal|boundary|error)\]/.exec(name)?.[1] ?? 'unclassified';
const agentByFile = new Map(generated.map((g) => [g.file, g]));

const unmapped = new Set();

function owner(file) {
    const key = rel(file);
    const agent = agentByFile.get(key);
    if (agent) return { agent: agent.agent, component: agent.component };
    const local = key.replace(/^physix-platform\//, '');
    const component = EXISTING[local] ?? EXISTING[key];
    // Every hand-written suite needs an explicit owner mapping; flag gaps loudly.
    if (!component) unmapped.add(key);
    return { agent: 'existing-suite', component: component ?? `UNMAPPED: ${local}` };
}

const cases = [];
const vitest = existsSync(path.join(out, 'vitest-results.json')) ? JSON.parse(readFileSync(path.join(out, 'vitest-results.json'), 'utf8')) : { testResults: [] };
for (const file of vitest.testResults) {
    for (const t of file.assertionResults) {
        cases.push({
            ...owner(file.name),
            case: [...t.ancestorTitles.slice(1), t.title].join(' › '),
            kind: kindOf(t.title),
            result: t.status === 'passed' ? 'passed' : t.status === 'failed' ? 'failed' : 'skipped',
            file: rel(file.name),
            durationMs: t.duration ?? null,
            error: t.failureMessages?.[0]?.split('\n')[0] ?? null,
        });
    }
}
const nodeResults = existsSync(path.join(out, 'node-test-results.json')) ? JSON.parse(readFileSync(path.join(out, 'node-test-results.json'), 'utf8')) : { tests: [] };
for (const t of nodeResults.tests) {
    const file = t.file?.startsWith('file:') ? fileURLToPath(t.file) : t.file ?? server;
    cases.push({ ...owner(file), case: t.name, kind: kindOf(t.name), result: t.status, file: rel(file), durationMs: t.durationMs, error: t.error });
}

const readCoverage = (dir) => {
    const file = path.join(out, dir, 'coverage-summary.json');
    if (!existsSync(file)) return null;
    const total = JSON.parse(readFileSync(file, 'utf8')).total;
    return Object.fromEntries(['statements', 'branches', 'functions', 'lines'].map((k) => [k, { covered: total[k].covered, total: total[k].total, pct: total[k].pct }]));
};
const coverage = withCoverage ? { frontend: readCoverage('coverage-frontend'), backend: readCoverage('coverage-backend') } : null;
if (coverage?.frontend && coverage?.backend) {
    // Aggregate from the underlying counts, never by averaging percentages.
    coverage.combined = Object.fromEntries(
        ['statements', 'branches', 'functions', 'lines'].map((k) => {
            const covered = coverage.frontend[k].covered + coverage.backend[k].covered;
            const total = coverage.frontend[k].total + coverage.backend[k].total;
            return [k, { covered, total, pct: Math.round((10000 * covered) / total) / 100 }];
        }),
    );
}

const count = (filter) => cases.filter(filter).length;
const summary = {
    total: cases.length,
    passed: count((c) => c.result === 'passed'),
    failed: count((c) => c.result === 'failed'),
    skipped: count((c) => c.result === 'skipped'),
    byKind: Object.fromEntries(['normal', 'boundary', 'error', 'unclassified'].map((k) => [k, count((c) => c.kind === k)])),
};
const report = {
    generatedAt: new Date().toISOString(),
    commit,
    workingTreeDirty: dirty,
    environment: { node: process.version, platform: `${process.platform} ${process.arch}` },
    command: 'npm run test:unit',
    runners: { frontend: { tool: 'vitest', exitStatus: frontendStatus }, backend: { tool: 'node:test', exitStatus: backendStatus } },
    agents: generated.map((g) => ({
        ...g,
        executed: count((c) => c.agent === g.agent),
        passed: count((c) => c.agent === g.agent && c.result === 'passed'),
        failed: count((c) => c.agent === g.agent && c.result === 'failed'),
    })),
    summary,
    coverage,
    cases,
};
writeFileSync(path.join(out, 'unit-test-report.json'), JSON.stringify(report, null, 2));

const pct = (m) => (m ? `${m.pct}% (${m.covered}/${m.total})` : 'not measured');
const md = [
    '# PhysiX unit-test report (generated)',
    '',
    `- Command: \`npm run test:unit\` · commit \`${commit}\`${dirty ? ' (working tree had uncommitted changes)' : ''}`,
    `- Environment: Node ${process.version}, ${process.platform} ${process.arch} · ${report.generatedAt}`,
    `- Result: **${summary.passed} passed, ${summary.failed} failed, ${summary.skipped} skipped** of ${summary.total} cases (normal ${summary.byKind.normal}, boundary ${summary.byKind.boundary}, error ${summary.byKind.error}, unclassified ${summary.byKind.unclassified})`,
    '',
    '## Agents',
    '',
    '| Agent | Component | Generated | Executed | Passed | Failed |',
    '| --- | --- | --- | --- | --- | --- |',
    ...report.agents.map((a) => `| ${a.agent} | \`${a.component}\` | ${a.generatedCases} | ${a.executed} | ${a.passed} | ${a.failed} |`),
    `| existing-suite | hand-written scientific and API suites | — | ${count((c) => c.agent === 'existing-suite')} | ${count((c) => c.agent === 'existing-suite' && c.result === 'passed')} | ${count((c) => c.agent === 'existing-suite' && c.result === 'failed')} |`,
    '',
    '## Unit coverage',
    '',
    '| Scope | Statements | Branches | Functions | Lines |',
    '| --- | --- | --- | --- | --- |',
    ...(coverage
        ? ['frontend', 'backend', 'combined'].filter((k) => coverage[k]).map((k) => `| ${k} | ${pct(coverage[k].statements)} | ${pct(coverage[k].branches)} | ${pct(coverage[k].functions)} | ${pct(coverage[k].lines)} |`)
        : ['| — | not measured (--no-coverage) | | | |']),
    '',
    '## Cases',
    '',
    '| Agent | Component | Case | Kind | Result |',
    '| --- | --- | --- | --- | --- |',
    ...cases.map((c) => `| ${c.agent} | \`${c.component}\` | ${c.case.replaceAll('|', '\\|')} | ${c.kind} | ${c.result === 'failed' ? `**FAILED** ${String(c.error ?? '').replaceAll('|', '\\|')}` : c.result} |`),
    '',
].join('\n');
writeFileSync(path.join(out, 'unit-test-report.md'), md);

log(`report → ${rel(path.join(out, 'unit-test-report.md'))}`);
log(`${summary.passed} passed, ${summary.failed} failed, ${summary.skipped} skipped (${summary.total} cases)`);
if (coverage) for (const k of ['frontend', 'backend', 'combined']) if (coverage[k]) log(`unit coverage ${k.padEnd(8)} statements ${pct(coverage[k].statements)}`);
if (unmapped.size) log(`warning: suites without an owner mapping in EXISTING: ${[...unmapped].join(', ')}`);
const failed = frontendStatus !== 0 || backendStatus !== 0 || summary.failed > 0 || summary.total === 0;
process.exit(failed ? 1 : 0);
