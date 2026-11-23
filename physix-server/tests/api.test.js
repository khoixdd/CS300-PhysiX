import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';

import { builtInAnswer } from '../src/ai.js';
import { loadConfig } from '../src/config.js';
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
    assert.deepEqual(await response.json(), {
        status: 'ok',
        service: 'physix-api',
        storage: 'json-files',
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
