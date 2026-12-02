// PhysiX custom backend (Node.js built-in http, no framework or BaaS).
// Routes: health, contextual AI proxy, and content-error reports stored in
// atomic JSON files. Physics stays in the browser's pure TypeScript core.
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';

import { loadConfig } from './config.js';
import { JsonStore } from './jsonStore.js';
import { RateLimiter } from './rateLimit.js';
import { scrubPii } from './pii.js';
import { requestAi } from './ai.js';
import { validateAssistantBody, validateFeedbackBody } from './validation.js';

const MAX_BODY_BYTES = 64 * 1024;

const SECURITY_HEADERS = {
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    vary: 'Origin',
};

function send(response, status, payload, originHeaders = {}) {
    const body = JSON.stringify(payload);
    response.writeHead(status, {
        'content-type': 'application/json; charset=utf-8',
        'content-length': Buffer.byteLength(body),
        'cache-control': 'no-store',
        ...SECURITY_HEADERS,
        ...originHeaders,
    });
    response.end(body);
}

/** Rate-limit key: the socket address, or the first forwarded hop behind a trusted proxy. */
export function clientAddress(request, trustProxy) {
    if (trustProxy) {
        const forwarded = request.headers['x-forwarded-for'];
        const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim();
        if (first) return first;
    }
    return request.socket.remoteAddress ?? 'unknown';
}

/** Whether the AI proxy will call the provider (no secret is revealed). */
function aiMode(config) {
    return config.ai.providerUrl && config.ai.apiKey ? 'provider' : 'built-in';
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
        request.on('end', () => {
            if (!chunks.length) return resolve({});
            try {
                resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
            } catch {
                reject(Object.assign(new Error('Invalid JSON body'), { status: 400 }));
            }
        });
        request.on('error', reject);
    });
}

export function createServer({
    config = loadConfig(),
    store = new JsonStore(config.dataDir),
    limiter = new RateLimiter(config.rateLimit.maxRequests, config.rateLimit.windowMs),
} = {}) {
    return http.createServer(async (request, response) => {
        const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
        const origin = request.headers.origin;
        const cors = config.allowedOrigins.includes(origin)
            ? {
                  'access-control-allow-origin': origin,
                  'access-control-allow-credentials': 'true',
              }
            : {};
        if (request.method === 'OPTIONS') {
            response.writeHead(204, {
                ...SECURITY_HEADERS,
                ...cors,
                'access-control-allow-methods': 'GET, POST, OPTIONS',
                'access-control-allow-headers': 'content-type',
            });
            response.end();
            return;
        }
        try {
            if (request.method === 'GET' && url.pathname === '/api/health') {
                const mode = aiMode(config);
                send(
                    response,
                    200,
                    {
                        status: 'ok',
                        service: 'physix-api',
                        storage: 'json-files',
                        ai: mode,
                        ...(mode === 'provider' ? { aiModel: config.ai.model } : {}),
                        ...(config.release ? { release: config.release } : {}),
                    },
                    cors,
                );
                return;
            }

            if (request.method === 'POST' && url.pathname === '/api/ai/assist') {
                const ip = clientAddress(request, config.trustProxy);
                if (!limiter.allows(ip)) {
                    send(response, 429, { error: 'Too many assistant requests. Try again shortly.' }, cors);
                    return;
                }
                const parsed = validateAssistantBody(await readBody(request));
                if (!parsed.ok) {
                    send(response, 400, { error: parsed.error }, cors);
                    return;
                }
                const context = {
                    ...parsed.value,
                    question: scrubPii(parsed.value.question),
                };
                const result = await requestAi(context, config);
                send(response, 200, { ...result, suggestedActions: [] }, cors);
                return;
            }

            if (request.method === 'POST' && url.pathname === '/api/feedback') {
                const parsed = validateFeedbackBody(await readBody(request));
                if (!parsed.ok) {
                    send(response, 400, { error: parsed.error }, cors);
                    return;
                }
                const year = new Date().getUTCFullYear();
                const reports = await store.read('content-error-reports');
                const id = `R-${year}-${String(reports.length + 1).padStart(4, '0')}`;
                const record = {
                    id,
                    ...parsed.value,
                    message: scrubPii(parsed.value.message),
                    createdAt: new Date().toISOString(),
                    reference: randomUUID(),
                };
                await store.append('content-error-reports', record);
                send(response, 201, { id, status: 'received' }, cors);
                return;
            }

            const feedbackMatch = /^\/api\/feedback\/([A-Za-z0-9-]+)$/.exec(url.pathname);
            if (request.method === 'GET' && feedbackMatch) {
                const record = await store.find('content-error-reports', feedbackMatch[1]);
                send(response, record ? 200 : 404, record ?? { error: 'Not found' }, cors);
                return;
            }

            send(response, 404, { error: 'Not found' }, cors);
        } catch (error) {
            send(
                response,
                error.status ?? 500,
                { error: error.status ? error.message : 'Internal server error' },
                cors,
            );
        }
    });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const config = loadConfig();
    const server = createServer({ config });
    server.listen(config.port, () => {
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
