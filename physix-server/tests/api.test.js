import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';

import { builtInAnswer } from '../src/ai.js';
import { loadConfig, normalizeOrigin } from '../src/config.js';
import { JsonStore } from '../src/jsonStore.js';
import { RateLimiter } from '../src/rateLimit.js';
import { scrubPii } from '../src/pii.js';
import { createServer } from '../src/index.js';

let directory;
let server;
let baseUrl;
let config;

before(async () => {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'physix-api-test-'));
    config = loadConfig({ PHYSIX_DATA_DIR: directory });
    server = createServer({ config });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await fs.rm(directory, { recursive: true, force: true });
});

async function post(route, body) {
    return fetch(`${baseUrl}${route}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
    });
}

test('health endpoint reports the custom backend and JSON storage', async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.deepEqual(await response.json(), {
        status: 'ok',
        service: 'physix-api',
        storage: 'json-files',
        ai: 'built-in',
    });
});

async function withServer(env, run) {
    const local = createServer({ config: loadConfig({ PHYSIX_DATA_DIR: directory, ...env }) });
    await new Promise((resolve) => local.listen(0, '127.0.0.1', resolve));
    try {
        await run(`http://127.0.0.1:${local.address().port}`);
    } finally {
        await new Promise((resolve) => local.close(resolve));
    }
}

test('health reports provider mode, model and release without exposing the key', async () => {
    const secret = 'sk-test-0123456789abcdef';
    await withServer(
        {
            PHYSIX_AI_PROVIDER_URL: 'https://api.openai.com/v1/chat/completions',
            PHYSIX_AI_API_KEY: secret,
            PHYSIX_AI_MODEL: 'gpt-4o-mini',
            PHYSIX_RELEASE: '0123456789abcdef0123456789abcdef01234567',
        },
        async (url) => {
            const response = await fetch(`${url}/api/health`);
            const text = await response.text();
            assert.equal(text.includes(secret), false);
            assert.deepEqual(JSON.parse(text), {
                status: 'ok',
                service: 'physix-api',
                storage: 'json-files',
                ai: 'provider',
                aiModel: 'gpt-4o-mini',
                release: '0123456789abcdef0123456789abcdef01234567',
            });
        },
    );
});

test('allowed origins accept bare hostnames as HTTPS origins', async () => {
    assert.equal(normalizeOrigin('physix.onrender.com'), 'https://physix.onrender.com');
    assert.equal(normalizeOrigin(' https://physix.onrender.com/ '), 'https://physix.onrender.com');
    assert.equal(normalizeOrigin('http://localhost:5173'), 'http://localhost:5173');
    await withServer({ PHYSIX_ALLOWED_ORIGINS: 'physix.onrender.com' }, async (url) => {
        const allowed = await fetch(`${url}/api/health`, {
            headers: { origin: 'https://physix.onrender.com' },
        });
        assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://physix.onrender.com');
        const other = await fetch(`${url}/api/health`, { headers: { origin: 'https://evil.example' } });
        assert.equal(other.headers.get('access-control-allow-origin'), null);
    });
});

test('behind a trusted proxy the rate limit is per forwarded client, not per proxy', async () => {
    const body = JSON.stringify({ experimentId: 'simple-pendulum', stepIndex: 0, question: 'Why?' });
    const ask = (url, client) =>
        fetch(`${url}/api/ai/assist`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-forwarded-for': `${client}, 10.0.0.1` },
            body,
        });
    await withServer({ PHYSIX_TRUST_PROXY: 'true', PHYSIX_AI_RATE_MAX: '1' }, async (url) => {
        assert.equal((await ask(url, '203.0.113.1')).status, 200);
        assert.equal((await ask(url, '203.0.113.1')).status, 429);
        // Another student behind the same proxy keeps their own allowance.
        assert.equal((await ask(url, '203.0.113.2')).status, 200);
    });
    // Without trust, a forged header cannot bypass the limit.
    await withServer({ PHYSIX_AI_RATE_MAX: '1' }, async (url) => {
        assert.equal((await ask(url, '203.0.113.1')).status, 200);
        assert.equal((await ask(url, '203.0.113.9')).status, 429);
    });
});

test('AI assist returns deterministic guidance with no state mutations', async () => {
    const response = await post('/api/ai/assist', {
        experimentId: 'ohms-law',
        stepIndex: 1,
        question: 'What is the resistance of conductor X?',
        verifiedStateSummary: { conductor: 'X', voltageV: 6 },
    });
    assert.equal(response.status, 200);
    const payload = await response.json();
    assert.equal(payload.source, 'built-in');
    assert.equal(payload.degraded, false);
    assert.deepEqual(payload.suggestedActions, []);
    assert.match(payload.answer, /20 Ω/);
});

test('AI assist validates its contract and rate-limits per client', async () => {
    const invalid = await post('/api/ai/assist', { experimentId: 'unknown', stepIndex: -1, question: '' });
    assert.equal(invalid.status, 400);

    // SAD 5.4: questions are limited to 500 characters.
    const ask = (question) => post('/api/ai/assist', { experimentId: 'ohms-law', stepIndex: 0, question });
    assert.equal((await ask('x'.repeat(500))).status, 200);
    // SAD 5.4: the live experiment context is limited to 16 KB (UTF-8 JSON).
    const withContext = (size) =>
        post('/api/ai/assist', {
            experimentId: 'simple-pendulum',
            stepIndex: 0,
            question: 'Why?',
            verifiedStateSummary: { note: 'x'.repeat(size) },
        });
    assert.equal((await withContext(16 * 1024 - 20)).status, 200);
    const bigContext = await withContext(16 * 1024);
    assert.equal(bigContext.status, 400);
    assert.match((await bigContext.json()).error, /16 KB/);

    const tooLong = await ask('x'.repeat(501));
    assert.equal(tooLong.status, 400);
    assert.match((await tooLong.json()).error, /500/);

    const limiter = new RateLimiter(1, 60_000);
    assert.equal(limiter.allows('ip', 0), true);
    assert.equal(limiter.allows('ip', 1), false);
    assert.equal(limiter.allows('ip', 60_000), true);
});

test('PII scrubbing removes emails and phone numbers', () => {
    assert.equal(scrubPii('Contact me at a.b@example.edu or 0912 345 678'), 'Contact me at [email] or [phone]');
    assert.match(builtInAnswer({ experimentId: 'simple-pendulum', stepIndex: 0, question: 'How does the period work?' }), /2π/);
});

test('content error reports persist atomically with an R-2026 id', async () => {
    const response = await post('/api/feedback', {
        experimentId: 'simple-pendulum',
        message: 'The printed formula looks different from the app.',
        page: 'Section 3.3',
    });
    assert.equal(response.status, 201);
    const { id } = await response.json();
    assert.match(id, /^R-\d{4}-\d{4}$/);

    const stored = await fetch(`${baseUrl}/api/feedback/${id}`);
    assert.equal(stored.status, 200);
    assert.equal((await stored.json()).id, id);

    const missing = await fetch(`${baseUrl}/api/feedback/R-2026-9999`);
    assert.equal(missing.status, 404);
});

test('JsonStore returns an empty list for a missing collection', async () => {
    const store = new JsonStore(path.join(directory, 'another-dir'));
    assert.deepEqual(await store.read('missing'), []);
});

test('students behind one IP get separate allowances, bounded by a per-IP ceiling', async () => {
    const body = JSON.stringify({ experimentId: 'ohms-law', stepIndex: 1, question: 'Why?' });
    const ask = (url, client) =>
        fetch(`${url}/api/ai/assist`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', ...(client ? { 'x-physix-client': client } : {}) },
            body,
        });
    await withServer({ PHYSIX_AI_RATE_MAX: '1', PHYSIX_AI_IP_RATE_MAX: '3' }, async (url) => {
        const tabA = '6f1c2b8e-0d4a-4c1e-9a77-1b2c3d4e5f60';
        const tabB = '0a9b8c7d-6e5f-4a3b-8c2d-1e0f9a8b7c6d';
        assert.equal((await ask(url, tabA)).status, 200);
        assert.equal((await ask(url, tabA)).status, 429); // same tab: per-tab limit
        assert.equal((await ask(url, tabB)).status, 200); // another student on the same IP
        // Fourth request from this IP: the ceiling applies even with a fresh id.
        assert.equal((await ask(url, 'ffffffff-ffff-4fff-8fff-ffffffffffff')).status, 429);
    });
    await withServer({ PHYSIX_AI_RATE_MAX: '1' }, async (url) => {
        // Without a (valid) id, requests share one allowance per IP as before.
        assert.equal((await ask(url, null)).status, 200);
        assert.equal((await ask(url, 'bad id!')).status, 429);
    });
});

test('CORS preflight allows the anonymous client header', async () => {
    await withServer({ PHYSIX_ALLOWED_ORIGINS: 'http://localhost:5173' }, async (url) => {
        const response = await fetch(`${url}/api/ai/assist`, {
            method: 'OPTIONS',
            headers: { origin: 'http://localhost:5173' },
        });
        assert.equal(response.status, 204);
        assert.match(response.headers.get('access-control-allow-headers'), /x-physix-client/);
    });
});
