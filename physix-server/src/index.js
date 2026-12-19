// PhysiX custom backend — Node.js entry (built-in http, no framework or BaaS).
// Used for local development, the Docker image and CI. Production runs the
// same handler (src/app.js) in a Cloudflare Worker (src/worker.js). Routes:
// health, contextual AI proxy, and content-error reports stored in atomic JSON
// files. Physics stays in the browser's pure TypeScript core.
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { aiMode, createApiHandler, MAX_BODY_BYTES } from './app.js';
import { loadConfig } from './config.js';
import { JsonStore } from './jsonStore.js';
import { RateLimiter } from './rateLimit.js';

/** Rate-limit key: the socket address, or the first forwarded hop behind a trusted proxy. */
export function clientAddress(request, trustProxy) {
    if (trustProxy) {
        const forwarded = request.headers['x-forwarded-for'];
        const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim();
        if (first) return first;
    }
    return request.socket.remoteAddress ?? 'unknown';
}

function readBody(request) {
    return new Promise((resolve, reject) => {
        let size = 0;
        const chunks = [];
        request.on('data', (chunk) => {
            size += chunk.length;
            if (size > MAX_BODY_BYTES) {
                reject(Object.assign(new Error('Payload too large'), { status: 413 }));
                request.destroy();
                return;
            }
            chunks.push(chunk);
        });
        request.on('end', () => resolve(Buffer.concat(chunks)));
        request.on('error', reject);
    });
}

function toFetchRequest(request, body) {
    const headers = new Headers();
    for (const [name, value] of Object.entries(request.headers)) {
        if (Array.isArray(value)) for (const item of value) headers.append(name, item);
        else if (value !== undefined) headers.set(name, value);
    }
    const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const hasBody = !['GET', 'HEAD'].includes(request.method ?? 'GET') && body.length > 0;
    return new Request(url, { method: request.method, headers, body: hasBody ? body : undefined });
}

export function createServer({
    config = loadConfig(),
    store = new JsonStore(path.resolve(config.dataDir)),
    limiter = new RateLimiter(config.rateLimit.maxRequests, config.rateLimit.windowMs),
    ipLimiter = new RateLimiter(config.rateLimit.ipMaxRequests, config.rateLimit.windowMs),
} = {}) {
    const handle = createApiHandler({ config, store, limiter, ipLimiter });
    return http.createServer(async (request, response) => {
        try {
            const body = await readBody(request);
            const result = await handle(toFetchRequest(request, body), {
                clientIp: clientAddress(request, config.trustProxy),
            });
            const payload = Buffer.from(await result.arrayBuffer());
            response.writeHead(result.status, {
                ...Object.fromEntries(result.headers),
                ...(payload.length || result.status !== 204 ? { 'content-length': payload.length } : {}),
            });
            response.end(payload);
        } catch (error) {
            const status = error.status ?? 500;
            const text = JSON.stringify({ error: error.status ? error.message : 'Internal server error' });
            response.writeHead(status, {
                'content-type': 'application/json; charset=utf-8',
                'cache-control': 'no-store',
                'x-content-type-options': 'nosniff',
            });
            response.end(text);
        }
    });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const config = loadConfig();
    const server = createServer({ config });
    server.listen(config.port, process.env.PHYSIX_HOST || undefined, () => {
        console.log(
            `PhysiX API listening on port ${config.port} (AI: ${aiMode(config)}, origins: ${config.allowedOrigins.join(' ')})`,
        );
    });
    // Hosts stop containers with SIGTERM on redeploy: finish open requests first.
    for (const signal of ['SIGTERM', 'SIGINT'])
        process.once(signal, () => {
            server.close(() => process.exit(0));
            setTimeout(() => process.exit(0), 5000).unref();
        });
}
