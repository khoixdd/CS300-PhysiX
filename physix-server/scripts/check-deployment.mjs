import assert from 'node:assert/strict';
import test from 'node:test';

const base = 'https://physix.physix.workers.dev';
const get = (path, origin) => fetch(base + path, {
    signal: AbortSignal.timeout(30000),
    redirect: 'error',
    headers: origin ? { Origin: origin } : {},
});

console.log('Read-only deployment checks', base, new Date().toISOString());
test('D01 SPA shell and client-side route use the same entry script', async () => {
    const scripts = await Promise.all(['/', '/experiments/simple-pendulum'].map(async path => {
        const res = await get(path);
        assert.equal(res.status, 200);
        assert.match(res.headers.get('content-type'), /text\/html/);
        assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
        assert.equal(res.headers.get('x-frame-options'), 'SAMEORIGIN');
        const html = await res.text();
        assert.match(html, /id="root"/);
        const src = html.match(/src="(\/assets\/[^"]+\.js)"/)?.[1];
        assert.ok(src);
        return src;
    }));
    assert.equal(scripts[0], scripts[1]);
    const asset = await get(scripts[0]);
    assert.equal(asset.status, 200);
    assert.match(asset.headers.get('content-type'), /javascript/);
    assert.match(asset.headers.get('cache-control'), /immutable/);
    await asset.body.cancel();
    console.log('SPA asset', scripts[0]);
});

test('D02 public health exposes a release and uses non-cacheable JSON', async () => {
    const res = await get('/api/health');
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /application\/json/);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'physix-api');
    assert.match(body.release, /^[a-f0-9]{7,40}$/i);
    console.log('Public release', body.release, 'storage', body.storage);
});

test('D03 allowed local origin and unrelated origin have distinct CORS responses', async () => {
    for (const origin of ['http://localhost:5173', 'https://example.invalid']) {
        const res = await get('/api/health', origin);
        assert.equal(res.status, 200);
        assert.match(res.headers.get('vary'), /origin/i);
        assert.equal(res.headers.get('access-control-allow-origin'), origin.includes('localhost') ? origin : null);
        await res.body.cancel();
    }
});

test('D04 unknown API route returns JSON 404 rather than the app shell', async () => {
    const res = await get('/api/unknown');
    assert.equal(res.status, 404);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('referrer-policy'), 'no-referrer');
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await res.json(), {error:'Not found'});
});
