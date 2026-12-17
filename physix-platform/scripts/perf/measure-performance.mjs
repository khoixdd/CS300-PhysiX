#!/usr/bin/env node
/**
 * PhysiX performance measurement (SCRUM-33, Vision v2.6 "Performance").
 *
 * Measures the Vision targets against the production build and reports the
 * median of N runs (default 10), as the Vision verification rule requires:
 *
 *   library-search / library-filter   search or filter results shown        ≤ 1 s
 *   lab-load-first / lab-load-repeat  experiment ready (first 3D frame)     ≤ 20 s / ≤ 5 s
 *   control-feedback                  input → next paint for lab controls   ≤ 200 ms
 *   live-update-rate                  live readings refresh during a trial  ≥ 10 /s
 *   trial-comparison                  comparison view open                  ≤ 1 s
 *   open-lab-feedback                 unsupported-setting message           ≤ 500 ms
 *
 * plus idle resource use of each lab (3D frames/s, WebGL draw calls/s and
 * main-thread busy time while nobody interacts).
 *
 * Usage (from physix-platform/, after `npm run build`):
 *   node scripts/perf/measure-performance.mjs [--runs 10] [--browser chromium|msedge]
 *        [--cpu 2] [--mbps 20] [--out perf-results.json] [--only lab-load,...]
 *
 * Results depend on the machine: the Vision targets apply to the reference
 * computer (Core i3 8th gen, 8 GB RAM, integrated graphics, 20 Mbps). Run this
 * on that computer for acceptance evidence; elsewhere use --cpu to approximate.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = Object.fromEntries(
    process.argv.slice(2).reduce((pairs, arg, i, all) => {
        if (arg.startsWith('--')) pairs.push([arg.slice(2), all[i + 1]?.startsWith('--') ? 'true' : all[i + 1]]);
        return pairs;
    }, []),
);
const RUNS = Number(args.runs ?? 10);
const CPU = Number(args.cpu ?? 2);
const MBPS = Number(args.mbps ?? 20);
const BROWSER = args.browser ?? 'chromium';
const ONLY = args.only ? new Set(args.only.split(',')) : null;
const PORT = Number(args.port ?? 4317);
const BASE = `http://127.0.0.1:${PORT}`;
const want = (name) => !ONLY || [...ONLY].some((prefix) => name.startsWith(prefix));

const median = (xs) => {
    const s = [...xs].sort((a, b) => a - b);
    return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : NaN;
};
const percentile = (xs, p) => {
    const s = [...xs].sort((a, b) => a - b);
    return s.length ? s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)] : NaN;
};
const results = [];
function record(metric, unit, target, samples, note = '') {
    const value = median(samples);
    const pass = target.kind === 'max' ? value <= target.value : value >= target.value;
    results.push({ metric, unit, target, median: value, p90: percentile(samples, 90), samples, pass, note });
    const shown = Number.isFinite(value) ? value.toFixed(unit === 'ms' ? 0 : 1) : 'n/a';
    console.log(
        `${pass ? 'PASS' : 'FAIL'}  ${metric.padEnd(34)} median ${shown} ${unit}  (target ${target.kind === 'max' ? '≤' : '≥'} ${target.value} ${unit})${note ? `  ${note}` : ''}`,
    );
}

/* ----------------------------------------------------------- server */
function startPreview() {
    if (!fs.existsSync(path.join(root, 'dist', 'index.html')))
        throw new Error('dist/ is missing: run `npm run build` first.');
    const child = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
        cwd: root,
        shell: process.platform === 'win32',
        stdio: 'ignore',
    });
    return child;
}
async function waitForServer() {
    for (let i = 0; i < 100; i++) {
        try {
            if ((await fetch(BASE)).ok) return;
        } catch {
            // not up yet
        }
        await new Promise((r) => setTimeout(r, 200));
    }
    throw new Error(`preview server did not start on ${BASE}`);
}

/* ---------------------------------------------------------- browser */
const launchOptions = {
    headless: args.headed !== 'true',
    ...(BROWSER === 'msedge' ? { channel: 'msedge' } : {}),
    // Use the real GPU (integrated graphics), not the SwiftShader software fallback.
    args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'],
};

/** In-page instrumentation installed before any app script runs. */
function instrument() {
    window.__physixEvents = [];
    try {
        new PerformanceObserver((list) => {
            for (const e of list.getEntries()) window.__physixEvents.push({ name: e.name, duration: e.duration });
        }).observe({ type: 'event', durationThreshold: 16, buffered: true });
    } catch {
        // Event Timing unsupported
    }
    // Count WebGL draw calls to measure idle rendering work.
    window.__physixDraws = 0;
    for (const proto of [window.WebGL2RenderingContext?.prototype, window.WebGLRenderingContext?.prototype]) {
        if (!proto) continue;
        for (const fn of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
            const original = proto[fn];
            if (!original) continue;
            proto[fn] = function (...a) {
                window.__physixDraws++;
                return original.apply(this, a);
            };
        }
    }
}

async function newPage(browser, { unlock = false } = {}) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.addInitScript((u) => {
        localStorage.setItem('physix.locale', 'en');
        if (u) sessionStorage.setItem('physix_unlocked_experiments', JSON.stringify({ 'simple-pendulum': true, 'ohms-law': true }));
    }, unlock);
    await context.addInitScript(instrument);
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 20,
        downloadThroughput: (MBPS * 1e6) / 8,
        uploadThroughput: (MBPS * 1e6) / 8 / 4,
    });
    await cdp.send('Performance.enable');
    return { context, page, cdp };
}

const nextPaint = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

/** Longest Event Timing entry (input → next paint) produced by `action`; ≤16 ms when none. */
async function interactionLatency(page, action) {
    await page.evaluate(() => (window.__physixEvents = []));
    await action();
    await page.waitForTimeout(250);
    const durations = await page.evaluate(() => window.__physixEvents.map((e) => e.duration));
    return durations.length ? Math.max(...durations) : 16;
}

async function waitForSceneReady(page, name, count = 1) {
    await page.waitForFunction(
        ([n, c]) => performance.getEntriesByName(`physix:scene-ready:${n}`).length >= c,
        [name, count],
        { timeout: 120_000 },
    );
    return page.evaluate((n) => performance.getEntriesByName(`physix:scene-ready:${n}`).at(-1).startTime, name);
}

/* ---------------------------------------------------------- metrics */
async function measureLibrary(browser) {
    const { context, page } = await newPage(browser);
    await page.goto(`${BASE}/#/`);
    await page.getByRole('textbox', { name: 'Search experiments' }).waitFor();
    const queries = ['pendulum', 'ohm', 'zzzz', 'law', ''];
    const search = [];
    for (let i = 0; i < RUNS; i++) {
        search.push(
            await page.evaluate(async (q) => {
                const input = document.querySelector('input[aria-label="Search experiments"]');
                const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
                const t0 = performance.now();
                setter.call(input, q);
                input.dispatchEvent(new Event('input', { bubbles: true }));
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                return performance.now() - t0;
            }, queries[i % queries.length]),
        );
    }
    record('library-search', 'ms', { kind: 'max', value: 1000 }, search, 'input → results painted');
    await page.evaluate(() => {
        const input = document.querySelector('input[aria-label="Search experiments"]');
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '');
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const grade = (n) => page.getByRole('button', { name: 'Grade ' + n, exact: true });
    await grade(11).click();
    await page.locator('.chapter-picker select:enabled').waitFor();
    const filter = [];
    for (let i = 0; i < RUNS; i++) {
        filter.push(await interactionLatency(page, () => grade([10, 11, 12][i % 3]).click()));
    }
    record('library-filter', 'ms', { kind: 'max', value: 1000 }, filter, 'grade click → results painted (index loaded)');
    await context.close();
}

async function measureLoad(browser, lab, route) {
    const first = [];
    const repeat = [];
    for (let i = 0; i < RUNS; i++) {
        const { context, page } = await newPage(browser); // empty cache: first use
        await page.goto(`${BASE}/#${route}`);
        first.push(await waitForSceneReady(page, lab));
        // Apparatus loaded before: leave the lab and open it again in the same session.
        await page.evaluate(() => (location.hash = '#/'));
        await page.getByRole('textbox', { name: 'Search experiments' }).waitFor();
        const start = await page.evaluate(() => performance.now());
        await page.evaluate((r) => (location.hash = `#${r}`), route);
        repeat.push((await waitForSceneReady(page, lab, 2)) - start);
        await context.close();
    }
    record(`lab-load-first:${lab}`, 'ms', { kind: 'max', value: 20000 }, first, 'navigation → first 3D frame, empty cache');
    record(`lab-load-repeat:${lab}`, 'ms', { kind: 'max', value: 5000 }, repeat, 'reopen in the same session');
}

async function idleUsage(page, cdp, lab) {
    await page.waitForTimeout(1500);
    const metric = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
    const before = await metric();
    const draws0 = await page.evaluate(() => window.__physixDraws);
    const frames = await page.evaluate(async () => {
        let n = 0;
        const end = performance.now() + 3000;
        await new Promise((resolve) => {
            const tick = () => (performance.now() < end ? (n++, requestAnimationFrame(tick)) : resolve());
            requestAnimationFrame(tick);
        });
        return n / 3;
    });
    const after = await metric();
    const draws = ((await page.evaluate(() => window.__physixDraws)) - draws0) / 3;
    const busy = ((after.TaskDuration - before.TaskDuration) / (after.Timestamp - before.Timestamp)) * 100;
    results.push({ metric: `idle:${lab}`, drawCallsPerSecond: draws, browserFramesPerSecond: frames, mainThreadBusyPercent: busy });
    console.log(`INFO  idle:${lab.padEnd(29)} draw calls ${draws.toFixed(0)}/s, main thread busy ${busy.toFixed(1)}%`);
}

async function measurePendulum(browser) {
    const { context, page, cdp } = await newPage(browser);
    await page.goto(`${BASE}/#/lab/pendulum/guided`);
    await waitForSceneReady(page, 'pendulum');
    if (want('idle')) await idleUsage(page, cdp, 'pendulum');

    const length = page.getByRole('textbox', { name: 'Length in metres' });
    const mass = page.getByRole('textbox', { name: 'Mass in grams' });
    if (want('control')) {
        const typed = [];
        for (let i = 0; i < RUNS; i++) {
            typed.push(
                await interactionLatency(page, async () => {
                    await length.fill(i % 2 ? '0.5' : '0.8');
                    await length.press('Tab');
                }),
            );
        }
        record('control-feedback:pendulum-typed-value', 'ms', { kind: 'max', value: 200 }, typed);
        const toggle = [];
        const labels = page.getByRole('button', { name: /Apparatus labels/ });
        for (let i = 0; i < RUNS; i++) toggle.push(await interactionLatency(page, () => labels.click()));
        record('control-feedback:pendulum-toggle', 'ms', { kind: 'max', value: 200 }, toggle);
    }

    // Trial 1: 0.50 m, 100 g, released at 10°.
    await length.fill('0.5');
    await length.press('Tab');
    await mass.fill('100');
    await mass.press('Tab');
    const runLatency = await interactionLatency(page, () => page.getByRole('button', { name: 'Run', exact: true }).click());
    const slider = page.getByRole('slider', { name: 'Bob release angle' });
    const keys = [];
    for (let i = 0; i < 20; i++) keys.push(await interactionLatency(page, () => slider.press('ArrowRight')));
    if (want('control')) {
        record('control-feedback:pendulum-run', 'ms', { kind: 'max', value: 200 }, [runLatency], '(single sample)');
        record('control-feedback:pendulum-drag-keys', 'ms', { kind: 'max', value: 200 }, keys.slice(0, RUNS));
    }
    await slider.press('Enter'); // release
    await page.keyboard.press('t'); // start the stopwatch
    if (want('live')) {
        const rates = await page.evaluate(async () => {
            const watch = document.querySelector('[aria-label="Stopwatch reading"]');
            const panel = document.querySelector('.measurement-panel');
            let watchChanges = 0;
            let panelChanges = 0;
            const mo1 = new MutationObserver(() => watchChanges++);
            const mo2 = new MutationObserver(() => panelChanges++);
            mo1.observe(watch, { subtree: true, characterData: true, childList: true });
            mo2.observe(panel, { subtree: true, characterData: true, childList: true, attributes: true });
            let frames = 0;
            const end = performance.now() + 3000;
            await new Promise((resolve) => {
                const tick = () => (performance.now() < end ? (frames++, requestAnimationFrame(tick)) : resolve());
                requestAnimationFrame(tick);
            });
            mo1.disconnect();
            mo2.disconnect();
            return { watch: watchChanges / 3, frames: frames / 3 };
        });
        record('live-update-rate:pendulum-stopwatch', '/s', { kind: 'min', value: 10 }, [rates.watch], 'DOM updates during a running trial');
        record('live-update-rate:pendulum-3d-frames', '/s', { kind: 'min', value: 10 }, [rates.frames], 'animation frames during a running trial');
    }
    await page.keyboard.press('t'); // stop
    await page.getByRole('button', { name: 'Next trial', exact: true }).click();

    if (want('trial-comparison')) {
        const open = [];
        const viewData = page.locator('.view-data-link');
        for (let i = 0; i < RUNS; i++) {
            open.push(
                await page.evaluate(async () => {
                    const t0 = performance.now();
                    document.querySelector('.view-data-link').click();
                    while (!document.querySelector('dialog[open]')) await new Promise((r) => setTimeout(r, 1));
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    return performance.now() - t0;
                }),
            );
            await page.keyboard.press('Escape');
            await page.locator('dialog[open]').waitFor({ state: 'detached' }).catch(() => {});
            await viewData.waitFor();
        }
        record('trial-comparison:pendulum', 'ms', { kind: 'max', value: 1000 }, open, 'View all recorded data → table and plot painted');
    }
    await context.close();
}

async function measurePendulumOpen(browser) {
    const { context, page } = await newPage(browser, { unlock: true });
    await page.goto(`${BASE}/#/lab/pendulum/open`);
    await waitForSceneReady(page, 'pendulum');
    const length = page.getByRole('textbox', { name: 'Length in metres' });
    const samples = [];
    for (let i = 0; i < RUNS; i++) {
        await length.fill(i % 2 ? '2.5' : '9');
        samples.push(
            await page.evaluate(async () => {
                const field = document.querySelector('input[aria-label="Length in metres"]');
                const t0 = performance.now();
                field.blur();
                field.dispatchEvent(new FocusEvent('blur'));
                while (!document.querySelector('#length-error')) await new Promise((r) => setTimeout(r, 1));
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                return performance.now() - t0;
            }),
        );
        await length.fill('0.8');
        await length.press('Tab');
    }
    record('open-lab-feedback:pendulum-out-of-range', 'ms', { kind: 'max', value: 500 }, samples, 'invalid length → message painted');
    await context.close();
}

async function measureOhm(browser) {
    const { context, page, cdp } = await newPage(browser, { unlock: true });
    await page.goto(`${BASE}/#/lab/ohms-law/open`);
    await waitForSceneReady(page, 'ohms-law');
    if (want('idle')) await idleUsage(page, cdp, 'ohms-law');

    if (want('control')) {
        const presets = [];
        for (let i = 0; i < RUNS; i++)
            presets.push(await interactionLatency(page, () => page.getByRole('button', { name: `${[2, 4, 6, 8, 10][i % 5]}V`, exact: true }).click()));
        record('control-feedback:ohm-voltage-preset', 'ms', { kind: 'max', value: 200 }, presets);
        const toggles = [];
        for (let i = 0; i < RUNS; i++)
            toggles.push(await interactionLatency(page, () => page.locator('.ohms-toggle-grid .button').first().click()));
        record('control-feedback:ohm-switch', 'ms', { kind: 'max', value: 200 }, toggles);
    }

    if (want('open-lab')) {
        const feedback = [];
        for (let i = 0; i < RUNS; i++) {
            if (await page.getByRole('button', { name: 'Open Switch' }).isVisible()) await page.getByRole('button', { name: 'Open Switch' }).click();
            await page.getByRole('button', { name: 'Clear Wires' }).click();
            await page.locator('.ohms-notice').waitFor({ state: 'detached' }).catch(() => {});
            feedback.push(
                await page.evaluate(async () => {
                    const button = [...document.querySelectorAll('.ohms-toggle-grid .button')][0];
                    const t0 = performance.now();
                    button.click();
                    while (!document.querySelector('.ohms-notice')) await new Promise((r) => setTimeout(r, 1));
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    return performance.now() - t0;
                }),
            );
            await page.getByRole('button', { name: 'Auto-wire' }).click();
            await page.getByRole('button', { name: 'Dismiss message' }).click().catch(() => {});
        }
        record('open-lab-feedback:ohm-incomplete-circuit', 'ms', { kind: 'max', value: 500 }, feedback, 'close K on an unwired bench → message painted');
    }

    if (want('trial-comparison')) {
        // Two confirmed Open Lab rows, then switch the comparison tab and open Results.
        if (await page.getByRole('button', { name: 'Close Switch' }).isVisible()) await page.getByRole('button', { name: 'Close Switch' }).click();
        for (const v of [2, 4]) {
            await page.getByRole('button', { name: `${v}V`, exact: true }).click();
            await page.getByRole('button', { name: 'Record trial', exact: true }).click();
            await page.getByRole('button', { name: 'Confirm', exact: true }).click();
        }
        const tabs = [];
        for (let i = 0; i < RUNS; i++) tabs.push(await interactionLatency(page, () => page.locator('.ohms-tabs button').nth(i % 2).click()));
        record('trial-comparison:ohm-series-tab', 'ms', { kind: 'max', value: 1000 }, tabs);
        const openResults = [];
        for (let i = 0; i < RUNS; i++) {
            openResults.push(
                await page.evaluate(async () => {
                    const t0 = performance.now();
                    location.hash = '#/results/ohms-law/open';
                    while (!document.querySelector('.ohms-results')) await new Promise((r) => setTimeout(r, 1));
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    return performance.now() - t0;
                }),
            );
            await page.evaluate(() => (location.hash = '#/lab/ohms-law/open'));
            await page.locator('.ohms-sidebar').waitFor();
        }
        record('trial-comparison:ohm-results-page', 'ms', { kind: 'max', value: 1000 }, openResults, 'Results → I–U graph and tables painted');
    }
    await context.close();
}

/* ------------------------------------------------------------- main */
const server = startPreview();
let browser;
try {
    await waitForServer();
    browser = await chromium.launch(launchOptions);
    const probe = await browser.newPage();
    const renderer = await probe.evaluate(() => {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return 'WebGL 2.0 unavailable';
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown';
    });
    await probe.close();
    const environment = {
        date: new Date().toISOString(),
        browser: `${BROWSER} ${browser.version()}`,
        renderer,
        cpu: os.cpus()[0]?.model,
        logicalCores: os.cpus().length,
        memoryGB: Math.round(os.totalmem() / 2 ** 30),
        os: `${os.type()} ${os.release()}`,
        cpuThrottle: CPU,
        networkMbps: MBPS,
        runs: RUNS,
    };
    console.log(JSON.stringify(environment, null, 2));

    if (want('library')) await measureLibrary(browser);
    if (want('lab-load')) {
        await measureLoad(browser, 'pendulum', '/lab/pendulum/guided');
        await measureLoad(browser, 'ohms-law', '/lab/ohms-law/guided');
    }
    if (want('control') || want('live') || want('trial-comparison') || want('idle')) await measurePendulum(browser);
    if (want('open-lab')) await measurePendulumOpen(browser);
    if (want('control') || want('open-lab') || want('trial-comparison') || want('idle')) await measureOhm(browser);

    const out = args.out ?? 'perf-results.json';
    fs.writeFileSync(path.resolve(root, out), JSON.stringify({ environment, results }, null, 2));
    console.log(`\nwrote ${out}`);
} finally {
    await browser?.close();
    if (process.platform === 'win32') spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    else server.kill();
}
