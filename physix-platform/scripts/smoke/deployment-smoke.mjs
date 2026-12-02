#!/usr/bin/env node
/**
 * Deployment smoke test for the PhysiX MVP (SCRUM-34).
 *
 * Checks a deployment against the release acceptance criteria: public HTTPS,
 * both labs launch from the library, Guided gating and the Open Lab guard, the
 * AI proxy configured server-side without exposing the key, and a usable lab
 * when the AI service is unreachable.
 *
 * Usage (from physix-platform/):
 *   node scripts/smoke/deployment-smoke.mjs --app https://physix.<account>.workers.dev
 *        [--api <API base URL, default: same as --app>]
 *        [--expect-ai provider|built-in] [--out smoke.json] [--browser chromium|msedge]
 *        [--wake-timeout 60000] [--allow-http] [--headed]
 *
 * Production (Cloudflare Worker) serves the page and /api/* from one origin, so
 * --api is only needed for split setups such as docker-compose.prod.yml.
 * --allow-http skips the HTTPS checks for a local stack (wrangler dev,
 * docker compose, or vite preview + physix-server).
 */
import fs from 'node:fs';
import os from 'node:os';

import { chromium } from '@playwright/test';

const args = Object.fromEntries(
    process.argv.slice(2).reduce((pairs, arg, i, all) => {
        if (arg.startsWith('--'))
            pairs.push([
                arg.slice(2),
                all[i + 1]?.startsWith('--') || all[i + 1] === undefined ? 'true' : all[i + 1],
            ]);
        return pairs;
    }, []),
);
if (!args.app) {
    console.error('Usage: deployment-smoke.mjs --app <site URL> [--api <API URL>] [options]');
    process.exit(2);
}
const APP = args.app.replace(/\/+$/, '');
const API = (args.api ?? args.app).replace(/\/+$/, '');
const APP_ORIGIN = new URL(APP).origin;
const SAME_ORIGIN = new URL(API).origin === APP_ORIGIN;
const ALLOW_HTTP = args['allow-http'] === 'true';
const EXPECT_AI = args['expect-ai'];
const WAKE_TIMEOUT = Number(args['wake-timeout'] ?? 60_000);
const BROWSER = args.browser ?? 'chromium';

const SECRET_PATTERNS = [
    { name: 'OpenAI key (sk-…)', re: /sk-(proj-)?[A-Za-z0-9_-]{20,}/ },
    { name: 'server key variable', re: /PHYSIX_AI_API_KEY/ },
    { name: 'direct OpenAI endpoint', re: /api\.openai\.com/ },
    { name: 'Authorization bearer', re: /Bearer\s+[A-Za-z0-9._-]{12,}/ },
];

const results = [];
function record(id, pass, detail, { skipped = false } = {}) {
    results.push({ id, pass: skipped ? null : Boolean(pass), detail });
    const mark = skipped ? 'SKIP' : pass ? 'PASS' : 'FAIL';
    console.log(`${mark.padEnd(5)} ${id.padEnd(34)} ${detail}`);
}
async function check(id, fn) {
    try {
        const outcome = await fn();
        if (outcome?.skipped) record(id, true, outcome.detail, { skipped: true });
        else record(id, outcome?.pass ?? true, outcome?.detail ?? '');
    } catch (error) {
        record(id, false, String(error?.message ?? error).split('\n')[0]);
    }
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------------------------------------------------------------- API checks
let health = null;
await check('api-https', async () =>
    ALLOW_HTTP
        ? { skipped: true, detail: '--allow-http' }
        : { pass: API.startsWith('https://'), detail: API },
);
await check('api-health', async () => {
    const started = Date.now();
    let lastError = '';
    while (Date.now() - started < WAKE_TIMEOUT) {
        try {
            const response = await fetch(`${API}/api/health`, {
                signal: AbortSignal.timeout(30_000),
            });
            if (response.ok) {
                health = await response.json();
                // Cloudflare reports where a placed Worker ran (e.g. remote-IAD).
                health.placement = response.headers.get('cf-placement');
                break;
            }
            lastError = `HTTP ${response.status}`;
        } catch (error) {
            lastError = error.message;
        }
        await sleep(5000);
    }
    if (!health)
        return { pass: false, detail: `no healthy response in ${WAKE_TIMEOUT} ms (${lastError})` };
    return {
        pass: health.status === 'ok' && health.service === 'physix-api',
        detail: `${Date.now() - started} ms · ai=${health.ai} · model=${health.aiModel ?? '—'} · release=${health.release ?? '—'} · storage=${health.storage} · cf-placement=${health.placement ?? '—'}`,
    };
});
await check('api-ai-mode', async () => {
    if (!health) return { pass: false, detail: 'health unavailable' };
    if (!EXPECT_AI) return { skipped: true, detail: `reported ai=${health.ai} (no --expect-ai)` };
    return {
        pass: health.ai === EXPECT_AI,
        detail: `expected ${EXPECT_AI}, reported ${health.ai}`,
    };
});
await check('api-cors-app-origin', async () => {
    if (SAME_ORIGIN)
        return { skipped: true, detail: 'page and API share one origin; CORS is not used' };
    const response = await fetch(`${API}/api/health`, { headers: { origin: APP_ORIGIN } });
    const allowed = response.headers.get('access-control-allow-origin');
    return {
        pass: allowed === APP_ORIGIN,
        detail: `Access-Control-Allow-Origin: ${allowed ?? '(none)'}`,
    };
});
await check('api-cors-other-origin', async () => {
    const response = await fetch(`${API}/api/health`, {
        headers: { origin: 'https://not-physix.example' },
    });
    const allowed = response.headers.get('access-control-allow-origin');
    return { pass: allowed === null, detail: `foreign origin → ${allowed ?? 'no CORS header'}` };
});
let assistText = '';
await check('api-ai-assist', async () => {
    const started = Date.now();
    const response = await fetch(`${API}/api/ai/assist`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', origin: APP_ORIGIN },
        body: JSON.stringify({
            experimentId: 'simple-pendulum',
            stepIndex: 0,
            question: 'Smoke test: which quantity changes the period of a simple pendulum?',
            verifiedStateSummary: { mode: 'guided', trial: 1 },
        }),
        signal: AbortSignal.timeout(30_000),
    });
    assistText = await response.text();
    const payload = JSON.parse(assistText);
    const ok =
        response.status === 200 &&
        typeof payload.answer === 'string' &&
        payload.answer.length > 0 &&
        Array.isArray(payload.suggestedActions) &&
        payload.suggestedActions.length === 0 &&
        (EXPECT_AI !== 'provider' || (payload.source === 'provider' && !payload.degraded));
    return {
        pass: ok,
        detail: `${response.status} in ${Date.now() - started} ms · source=${payload.source} · degraded=${payload.degraded}`,
    };
});
await check('api-ai-validation', async () => {
    const response = await fetch(`${API}/api/ai/assist`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ experimentId: 'unknown', stepIndex: -1, question: '' }),
    });
    return { pass: response.status === 400, detail: `invalid request → ${response.status}` };
});
await check('api-no-secret-in-responses', async () => {
    const text = JSON.stringify(health ?? {}) + assistText;
    const leaks = SECRET_PATTERNS.filter(
        (p) => p.name !== 'direct OpenAI endpoint' && p.re.test(text),
    );
    return {
        pass: leaks.length === 0,
        detail: leaks.length ? leaks.map((l) => l.name).join(', ') : 'none found',
    };
});

// ----------------------------------------------------------- static checks
let indexHtml = '';
await check('app-https', async () => {
    if (ALLOW_HTTP) return { skipped: true, detail: '--allow-http' };
    if (!APP.startsWith('https://')) return { pass: false, detail: APP };
    const insecure = APP.replace(/^https:/, 'http:');
    const response = await fetch(insecure, { redirect: 'manual' });
    const location = response.headers.get('location') ?? '';
    const redirected =
        response.status >= 300 && response.status < 400 && location.startsWith('https://');
    // Whole TLDs such as .dev (workers.dev) are on the HSTS preload list built
    // into Chrome, Edge, Firefox and Safari: browsers never send plain HTTP there,
    // even though a non-browser client like this script receives a 200.
    const hostname = new URL(APP).hostname;
    const preloadedTld = /\.(dev|app|page|new|day|foo|zip|mov)$/i.test(hostname);
    const hsts = (await fetch(APP, { method: 'HEAD' })).headers.get('strict-transport-security');
    return {
        pass: redirected || preloadedTld,
        detail: `http:// → ${response.status} ${location || '(no redirect)'}${
            !redirected && preloadedTld
                ? ` · .${hostname.split('.').pop()} is HSTS-preloaded: browsers always use HTTPS`
                : ''
        } · HSTS header: ${hsts ?? '(none)'}`,
    };
});
await check('app-index', async () => {
    const response = await fetch(`${APP}/`);
    indexHtml = await response.text();
    const cache = response.headers.get('cache-control') ?? '';
    return {
        pass: response.ok && indexHtml.includes('id="root"') && /no-cache|max-age=0/.test(cache),
        detail: `${response.status} · Cache-Control: ${cache || '(none)'} · nosniff=${response.headers.get('x-content-type-options') ?? '—'}`,
    };
});
await check('app-asset-caching', async () => {
    const asset = indexHtml.match(/(?:src|href)="(\/assets\/[^"]+\.js)"/)?.[1];
    if (!asset) return { pass: false, detail: 'no /assets/*.js referenced by index.html' };
    const response = await fetch(`${APP}${asset}`);
    const cache = response.headers.get('cache-control') ?? '';
    return {
        pass: response.ok && cache.includes('immutable'),
        detail: `${asset} · Cache-Control: ${cache || '(none)'}`,
    };
});

// ---------------------------------------------------------- browser checks
const launchArgs = [
    '--enable-gpu',
    '--ignore-gpu-blocklist',
    ...(os.platform() === 'win32' ? ['--use-angle=d3d11'] : []),
];
const browser = await chromium.launch({
    channel: BROWSER === 'msedge' ? 'msedge' : undefined,
    headless: args.headed !== 'true',
    args: launchArgs,
});
const scripts = new Map(); // JS bundle URL → body (scanned for secrets)
const pageErrors = [];
const insecureRequests = new Set();

async function newPage({ unlock = false, blockApi = false } = {}) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.addInitScript((u) => {
        localStorage.setItem('physix.locale', 'en');
        if (u)
            sessionStorage.setItem(
                'physix_unlocked_experiments',
                JSON.stringify({ 'simple-pendulum': true, 'ohms-law': true }),
            );
    }, unlock);
    // Block only the API routes: on a same-origin deployment the page itself
    // comes from the same host and must still load.
    if (blockApi) await context.route(`${API}/api/**`, (route) => route.abort('connectionrefused'));
    const page = await context.newPage();
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('request', (request) => {
        if (!ALLOW_HTTP && request.url().startsWith('http://')) insecureRequests.add(request.url());
    });
    page.on('response', async (response) => {
        const url = response.url();
        if (url.startsWith(APP) && url.endsWith('.js') && !scripts.has(url))
            scripts.set(url, await response.text().catch(() => ''));
    });
    return { context, page };
}
const sceneReady = (page, name) =>
    page.waitForFunction(
        (n) => performance.getEntriesByName(`physix:scene-ready:${n}`).length > 0,
        name,
        { timeout: 120_000 },
    );

await check('library-search', async () => {
    const { context, page } = await newPage();
    await page.goto(`${APP}/`);
    await page.getByRole('heading', { name: 'Choose your next discovery' }).waitFor();
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('pendulum');
    await page.locator('.experiment-card').first().waitFor();
    const count = await page.locator('.experiment-card').count();
    await context.close();
    return { pass: count === 1, detail: `"pendulum" → ${count} card(s)` };
});

for (const lab of [
    {
        id: 'simple-pendulum',
        search: 'pendulum',
        scene: 'pendulum',
        ready: (p) => p.getByRole('button', { name: 'Run', exact: true }),
    },
    {
        id: 'ohms-law',
        search: 'ohm',
        scene: 'ohms-law',
        ready: (p) => p.getByRole('button', { name: 'Auto-wire' }),
    },
]) {
    await check(`launch-guided:${lab.id}`, async () => {
        const { context, page } = await newPage();
        const started = Date.now();
        await page.goto(`${APP}/`);
        await page.getByRole('textbox', { name: 'Search experiments' }).fill(lab.search);
        await page.getByRole('link', { name: 'Explore experiment' }).first().click();
        await page.getByRole('button', { name: 'Start Guided', exact: true }).click();
        await sceneReady(page, lab.scene);
        await lab.ready(page).waitFor();
        const unavailable = await page.locator('.webgl-unavailable').count();
        const elapsed = Date.now() - started;
        let gating = '';
        if (lab.id === 'simple-pendulum') {
            // Guided gating: Run stays disabled until the trial settings match.
            gating = (await page.getByRole('button', { name: 'Run', exact: true }).isDisabled())
                ? 'Run gated'
                : 'Run NOT gated';
        } else {
            await page.getByRole('button', { name: 'Auto-wire' }).click();
            const next = page.getByRole('button', { name: /Next/ }).first();
            await next.waitFor();
            gating = (await next.isEnabled())
                ? 'Auto-wire passes the circuit check'
                : 'circuit check did not pass';
        }
        await page
            .screenshot({ path: `${os.tmpdir()}/physix-smoke-${lab.id}.png` })
            .catch(() => {});
        await context.close();
        return {
            pass: unavailable === 0 && !/NOT|did not/.test(gating),
            detail: `first 3D frame after ${elapsed} ms · ${gating}`,
        };
    });
    await check(`open-lab-guard:${lab.id}`, async () => {
        const { context, page } = await newPage();
        const route = lab.id === 'simple-pendulum' ? 'pendulum' : 'ohms-law';
        await page.goto(`${APP}/#/lab/${route}/open`);
        await page.waitForURL((url) => !url.hash.includes('/open'), { timeout: 30_000 });
        const hash = new URL(page.url()).hash;
        await context.close();
        return { pass: !hash.includes('/open'), detail: `locked Open Lab → ${hash}` };
    });
    await check(`open-lab-unlocked:${lab.id}`, async () => {
        const { context, page } = await newPage({ unlock: true });
        const route = lab.id === 'simple-pendulum' ? 'pendulum' : 'ohms-law';
        await page.goto(`${APP}/#/lab/${route}/open`);
        await sceneReady(page, lab.scene);
        let detail = 'scene ready';
        if (lab.id === 'simple-pendulum') {
            const length = page.getByRole('textbox', { name: 'Length in metres' });
            await length.fill('5');
            await length.press('Tab');
            await page.getByRole('alert').first().waitFor({ timeout: 5000 });
            detail += ' · out-of-range length refused with a message';
        }
        const stillOpen = new URL(page.url()).hash.includes('/open');
        await context.close();
        return { pass: stillOpen, detail };
    });
}

await check('lab-usable-without-ai-service', async () => {
    const { context, page } = await newPage({ blockApi: true });
    await page.goto(`${APP}/#/lab/pendulum/guided`);
    await sceneReady(page, 'pendulum');
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();
    await page.getByRole('dialog', { name: 'Lab assistant' }).waitFor();
    const guidance = await page.locator('.assistant-answer').innerText();
    await page.keyboard.press('Escape');
    const length = page.getByRole('textbox', { name: 'Length in metres' });
    await length.fill('0.50');
    await length.press('Tab');
    const value = await length.inputValue();
    await context.close();
    return {
        pass: guidance.length > 20 && value === '0.50',
        detail: 'API blocked → built-in guidance shown, controls respond',
    };
});

await check('bundle-no-secrets', async () => {
    if (!scripts.size) return { pass: false, detail: 'no JS bundles captured' };
    const leaks = [];
    for (const [url, body] of scripts)
        for (const p of SECRET_PATTERNS)
            if (p.re.test(body)) leaks.push(`${p.name} in ${url.split('/').pop()}`);
    return {
        pass: leaks.length === 0,
        detail: `${scripts.size} bundles scanned · ${leaks.length ? leaks.join('; ') : 'no credentials, key variable or direct provider endpoint'}`,
    };
});
await check('no-page-errors', async () => ({
    pass: pageErrors.length === 0,
    detail: pageErrors.slice(0, 3).join(' | ') || 'none',
}));
await check('https-only-requests', async () =>
    ALLOW_HTTP
        ? { skipped: true, detail: '--allow-http' }
        : {
              pass: insecureRequests.size === 0,
              detail: insecureRequests.size
                  ? [...insecureRequests].slice(0, 3).join(', ')
                  : 'no http:// requests',
          },
);
const browserVersion = browser.version();
await browser.close();

const failed = results.filter((r) => r.pass === false);
const summary = {
    date: new Date().toISOString(),
    app: APP,
    api: API,
    browser: `${BROWSER} ${browserVersion}`,
    apiRelease: health?.release ?? null,
    aiMode: health?.ai ?? null,
    passed: results.filter((r) => r.pass === true).length,
    failed: failed.length,
    skipped: results.filter((r) => r.pass === null).length,
    results,
};
if (args.out) fs.writeFileSync(args.out, JSON.stringify(summary, null, 2));
console.log(
    `\n${summary.passed} passed, ${summary.failed} failed, ${summary.skipped} skipped${args.out ? ` → ${args.out}` : ''}`,
);
process.exit(failed.length ? 1 : 0);
