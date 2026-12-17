// Runtime-agnostic PhysiX API (Fetch API Request -> Response). The same
// handler runs in Node (src/index.js: local, Docker, CI) and in the
// Cloudflare Worker that serves production (src/worker.js). It uses only web
// standards, so it never touches the file system, sockets or process state
// directly; storage and rate limiting are injected.
import { requestAi } from './ai.js';
import { scrubPii } from './pii.js';
import { validateAssistantBody, validateFeedbackBody } from './validation.js';

export const MAX_BODY_BYTES = 64 * 1024;

const SECURITY_HEADERS = {
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    vary: 'Origin',
};

/**
 * Anonymous per-tab id sent by the browser adapter (a random UUID kept in
 * sessionStorage). It carries no personal data. It only splits the rate limit
 * between students who share one public IP; the per-IP ceiling still applies.
 */
export const CLIENT_HEADER = 'x-physix-client';
const CLIENT_ID = /^[A-Za-z0-9-]{8,64}$/;

/** Rate-limit key: the IP plus the anonymous tab id when one is supplied. */
export function rateLimitKey(clientIp, request) {
    const id = request.headers.get(CLIENT_HEADER);
    return CLIENT_ID.test(id ?? '') ? `${clientIp}|${id}` : `${clientIp}|anonymous`;
}

function httpError(status, message) {
    return Object.assign(new Error(message), { status });
}

function json(status, payload, extraHeaders = {}) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'no-store',
            ...SECURITY_HEADERS,
            ...extraHeaders,
        },
    });
}

/** Whether the AI proxy will call the provider (no secret is revealed). */
export function aiMode(config) {
    return config.ai.providerUrl && config.ai.apiKey ? 'provider' : 'built-in';
}

function corsHeaders(config, origin) {
    return origin && config.allowedOrigins.includes(origin)
        ? { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true' }
        : {};
}

async function readJson(request) {
    const declared = Number(request.headers.get('content-length') ?? 0);
    if (declared > MAX_BODY_BYTES) throw httpError(413, 'Payload too large');
    const text = await request.text();
    if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) throw httpError(413, 'Payload too large');
    if (!text) return {};
    try {
        return JSON.parse(text);
    } catch {
        throw httpError(400, 'Invalid JSON body');
    }
}

/**
 * @param {object} deps
 * @param {ReturnType<import('./config.js').loadConfig>} deps.config
 * @param {{ read, append, find } | null} deps.store  content-error storage, or null when the deployment has none
 * @param {{ allows(key: string): boolean | Promise<boolean> }} deps.limiter  per browser tab within one IP
 * @param {{ allows(key: string): boolean | Promise<boolean> }} [deps.ipLimiter]  ceiling per IP address
 * @param {typeof fetch} [deps.fetchImpl]  outbound fetch to the AI provider (replaced by a stub in tests)
 * @returns {(request: Request, context?: { clientIp?: string }) => Promise<Response>}
 */
export function createApiHandler({ config, store, limiter, ipLimiter, fetchImpl = (...args) => fetch(...args) }) {
    return async function handle(request, { clientIp = 'unknown' } = {}) {
        const url = new URL(request.url);
        const cors = corsHeaders(config, request.headers.get('origin'));
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                status: 204,
                headers: {
                    ...SECURITY_HEADERS,
                    ...cors,
                    'access-control-allow-methods': 'GET, POST, OPTIONS',
                    'access-control-allow-headers': `content-type, ${CLIENT_HEADER}`,
                },
            });
        }
        try {
            if (request.method === 'GET' && url.pathname === '/api/health') {
                const mode = aiMode(config);
                return json(
                    200,
                    {
                        status: 'ok',
                        service: 'physix-api',
                        storage: store ? store.kind ?? 'json-files' : 'none',
                        ai: mode,
                        ...(mode === 'provider' ? { aiModel: config.ai.model } : {}),
                        ...(config.release ? { release: config.release } : {}),
                    },
                    cors,
                );
            }

            if (request.method === 'POST' && url.pathname === '/api/ai/assist') {
                if (
                    (ipLimiter && !(await ipLimiter.allows(clientIp))) ||
                    !(await limiter.allows(rateLimitKey(clientIp, request)))
                )
                    return json(
                        429,
                        { error: 'Too many assistant requests. Try again shortly.', code: 'RATE_LIMITED' },
                        cors,
                    );
                const parsed = validateAssistantBody(await readJson(request));
                if (!parsed.ok) return json(400, { error: parsed.error, code: 'INVALID_REQUEST' }, cors);
                const context = { ...parsed.value, question: scrubPii(parsed.value.question) };
                const result = await requestAi(context, config, fetchImpl);
                // suggestedActions (list) is the Build 2 field; suggestedAction is the SAD v2.7.1 one.
                return json(
                    200,
                    { ...result, suggestedActions: result.suggestedAction ? [result.suggestedAction] : [] },
                    cors,
                );
            }

            if (request.method === 'POST' && url.pathname === '/api/feedback') {
                if (!store)
                    return json(503, { error: 'Content-error storage is not configured on this deployment.' }, cors);
                const parsed = validateFeedbackBody(await readJson(request));
                if (!parsed.ok) return json(400, { error: parsed.error }, cors);
                const year = new Date().getUTCFullYear();
                const reports = await store.read('content-error-reports');
                const id = `R-${year}-${String(reports.length + 1).padStart(4, '0')}`;
                const record = {
                    id,
                    ...parsed.value,
                    message: scrubPii(parsed.value.message),
                    createdAt: new Date().toISOString(),
                    reference: globalThis.crypto.randomUUID(),
                };
                await store.append('content-error-reports', record);
                return json(201, { id, status: 'received' }, cors);
            }

            const feedbackMatch = /^\/api\/feedback\/([A-Za-z0-9-]+)$/.exec(url.pathname);
            if (request.method === 'GET' && feedbackMatch) {
                if (!store)
                    return json(503, { error: 'Content-error storage is not configured on this deployment.' }, cors);
                const record = await store.find('content-error-reports', feedbackMatch[1]);
                return json(record ? 200 : 404, record ?? { error: 'Not found' }, cors);
            }

            return json(404, { error: 'Not found' }, cors);
        } catch (error) {
            return json(
                error.status ?? 500,
                { error: error.status ? error.message : 'Internal server error' },
                cors,
            );
        }
    };
}
