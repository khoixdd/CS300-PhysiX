// The production Cloudflare Worker (src/worker.js), exercised with fake
// bindings: static assets, the Rate Limiting binding and Workers KV.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import worker, { isApiPath } from '../src/worker.js';

const ORIGIN = 'https://physix.example.workers.dev';

function fakeEnv(overrides = {}) {
    const counts = new Map();
    const kv = new Map();
    return {
        ASSETS: { fetch: async (request) => new Response(`asset ${new URL(request.url).pathname}`) },
        AI_RATE_LIMITER: {
            limit: async ({ key }) => {
                counts.set(key, (counts.get(key) ?? 0) + 1);
                return { success: counts.get(key) <= 1 };
            },
        },
        FEEDBACK_KV: {
            get: async (key, type) => (kv.has(key) ? (type === 'json' ? JSON.parse(kv.get(key)) : kv.get(key)) : null),
            put: async (key, value) => void kv.set(key, value),
        },
        PHYSIX_AI_MODEL: 'gpt-4o-mini',
        ...overrides,
    };
}

const call = (env, path, init = {}) => worker.fetch(new Request(`${ORIGIN}${path}`, init), env);
const ask = (env, ip) =>
    call(env, '/api/ai/assist', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip, origin: ORIGIN },
        body: JSON.stringify({ experimentId: 'ohms-law', stepIndex: 2, question: 'Which conductor has more resistance?' }),
    });

test('only /api paths reach the handler; everything else is a static asset', async () => {
    assert.equal(isApiPath('/api/health'), true);
    assert.equal(isApiPath('/api'), true);
    assert.equal(isApiPath('/apical.png'), false);
    const response = await call(fakeEnv(), '/assets/index.js');
    assert.equal(await response.text(), 'asset /assets/index.js');
});

test('health reports provider mode, KV storage and release without the key', async () => {
    const secret = 'sk-proj-worker-test-0123456789abcdef';
    const env = fakeEnv({
        PHYSIX_AI_PROVIDER_URL: 'https://api.openai.com/v1/chat/completions',
        PHYSIX_AI_API_KEY: secret,
        PHYSIX_RELEASE: 'abc1234',
    });
    const response = await call(env, '/api/health');
    const text = await response.text();
    assert.equal(response.status, 200);
    assert.equal(text.includes(secret), false);
    assert.deepEqual(JSON.parse(text), {
        status: 'ok',
        service: 'physix-api',
        storage: 'workers-kv',
        ai: 'provider',
        aiModel: 'gpt-4o-mini',
        release: 'abc1234',
    });
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
});

test('assistant answers with built-in guidance and rate-limits per CF-Connecting-IP', async () => {
    const env = fakeEnv();
    const first = await ask(env, '203.0.113.10');
    assert.equal(first.status, 200);
    const payload = await first.json();
    assert.equal(payload.source, 'built-in');
    assert.deepEqual(payload.suggestedActions, []);
    assert.equal((await ask(env, '203.0.113.10')).status, 429);
    assert.equal((await ask(env, '203.0.113.11')).status, 200);
});

test('content-error reports use KV when bound and report 503 when not', async () => {
    const report = {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ experimentId: 'simple-pendulum', message: 'Formula typo on step 2.' }),
    };
    const unbound = await call(fakeEnv({ FEEDBACK_KV: undefined }), '/api/feedback', report);
    assert.equal(unbound.status, 503);

    const env = fakeEnv();
    const created = await call(env, '/api/feedback', report);
    assert.equal(created.status, 201);
    const { id } = await created.json();
    assert.match(id, /^R-\d{4}-0001$/);
    const stored = await call(env, `/api/feedback/${id}`);
    assert.equal((await stored.json()).message, 'Formula typo on step 2.');
});

test('oversized and malformed bodies are rejected', async () => {
    const env = fakeEnv();
    const huge = await call(env, '/api/ai/assist', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'cf-connecting-ip': '198.51.100.1' },
        body: 'x'.repeat(70 * 1024),
    });
    assert.equal(huge.status, 413);
    const broken = await call(env, '/api/ai/assist', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'cf-connecting-ip': '198.51.100.2' },
        body: '{not json',
    });
    assert.equal(broken.status, 400);
});
