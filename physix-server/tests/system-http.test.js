import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { loadConfig } from '../src/config.js';
import { createServer } from '../src/index.js';

// Use the real HTTP entry and isolated JSON storage. Never inherit provider credentials.
async function start(t, { storage = true } = {}) {
    const dir = await mkdtemp(join(tmpdir(), 'physix-http-'));
    const config = loadConfig({
        PHYSIX_DATA_DIR: dir,
        PHYSIX_RELEASE: 'system-test',
        PHYSIX_AI_RATE_MAX: '2',
    });
    const server = createServer(storage ? { config } : { config, store: null });
    t.after(async () => {
        await new Promise((resolve) => server.close(resolve));
        await rm(dir, { recursive: true, force: true });
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const url = 'http://127.0.0.1:' + server.address().port + '/api/';
    return (route, data) => fetch(url + route, data === undefined ? {} : {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    });
}

const report = { experimentId: 'ohms-law', page: 'Guided', message: 'Check the meter units' };

test('B01 create and retrieve the submitted feedback', async t => {
    const call = await start(t);
    const result = await call('feedback', report);
    assert.equal(result.status, 201);
    const { id, status } = await result.json();
    assert.match(id, /^R-\d{4}-\d{4}$/);
    assert.equal(status, 'received');
    const saved = await call('feedback/' + id);
    assert.equal(saved.status, 200);
    const { experimentId, page, message } = await saved.json();
    assert.deepEqual({ experimentId, page, message }, report);
});

test('B02 redact private contact details before retrieval', async t => {
    const call = await start(t);
    const { id } = await (await call('feedback', { message: 'Contact demo@example.org' })).json();
    assert.equal((await (await call('feedback/' + id)).json()).message, 'Contact [email]');
});

test('B03 invalid reports consume no IDs and valid boundary recovers', async t => {
    const call = await start(t);
    for (const invalid of [{ message: ' ' }, { message: 'a'.repeat(2001) }, { page: 'p'.repeat(201) }, { experimentId: 'unknown' }]) {
        assert.equal((await call('feedback', { ...report, ...invalid })).status, 400);
    }
    const valid = await call('feedback', { message: 'a'.repeat(2000), page: 'p'.repeat(200) });
    assert.equal(valid.status, 201);
    assert.match((await valid.json()).id, /-0001$/);
});

test('B04 unknown record returns an explicit missing result', async t => {
    const call = await start(t);
    const r = await call('feedback/R-2026-9999');
    assert.equal(r.status, 404);
    assert.equal((await r.json()).error, 'Not found');
});

test('B05 unavailable storage rejects both reads and writes', async t => {
    const call = await start(t, { storage: false });
    assert.equal((await (await call('health')).json()).storage, 'none');
    for (const result of [await call('feedback', report), await call('feedback/R-2026-0001')]) {
        assert.equal(result.status, 503);
        assert.match((await result.json()).error, /not configured/);
    }
});

test('B06 health identifies the local build and API errors are non-cacheable', async t => {
    const call = await start(t);
    const health = await call('health');
    assert.deepEqual(await health.json(), { status: 'ok', service: 'physix-api', ai: 'built-in', release: 'system-test', storage: 'json-files' });
    const unknown = await call('unknown');
    assert.equal(unknown.status, 404);
    assert.equal(unknown.headers.get('cache-control'), 'no-store');
});

test('B07 AI rejects blank questions, returns local guidance and enforces its quota', async t => {
    const call = await start(t);
    const data = { experimentId: 'simple-pendulum', stepIndex: 0, question: 'How do I start?' };
    assert.equal((await call('ai/assist', { ...data, question: ' ' })).status, 400);
    const result = await call('ai/assist', data);
    assert.equal(result.status, 200);
    const body = await result.json();
    assert.equal(body.source, 'built-in');
    assert.deepEqual(body.suggestedActions, []);
    assert.equal((await call('ai/assist', data)).status, 429);
});
