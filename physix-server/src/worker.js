// Cloudflare Worker entry for the production deployment (wrangler.jsonc at the
// repository root). One Worker serves both:
//   - the static SPA (physix-platform/dist) from Workers Static Assets, served
//     at the edge without running this script, and
//   - /api/* through the shared handler in app.js (run_worker_first).
// Same origin for page and API: no CORS is needed in production.
//
// Bindings (all optional except ASSETS):
//   ASSETS              static assets of physix-platform/dist
//   AI_RATE_LIMITER     Workers Rate Limiting binding: 20 requests / 60 s per browser tab and IP
//   AI_IP_RATE_LIMITER  Workers Rate Limiting binding: 120 requests / 60 s per IP (ceiling)
//   FEEDBACK_KV         Workers KV namespace for content-error reports
// Secrets: PHYSIX_AI_API_KEY (wrangler secret put), never in wrangler.jsonc.
import { createApiHandler } from './app.js';
import { loadConfig } from './config.js';
import { KvStore } from './kvStore.js';
import { RateLimiter } from './rateLimit.js';

let cached = null;

function handlerFor(env) {
    if (cached?.env === env) return cached.handle;
    const config = loadConfig(env);
    // The binding counts per Cloudflare location (approximate); without it the
    // limit falls back to this isolate's memory, which is best-effort only.
    const binding = (name, max) =>
        env[name]
            ? { allows: async (key) => (await env[name].limit({ key })).success }
            : new RateLimiter(max, config.rateLimit.windowMs);
    const limiter = binding('AI_RATE_LIMITER', config.rateLimit.maxRequests);
    const ipLimiter = binding('AI_IP_RATE_LIMITER', config.rateLimit.ipMaxRequests);
    const store = env.FEEDBACK_KV ? new KvStore(env.FEEDBACK_KV) : null;
    const handle = createApiHandler({ config, store, limiter, ipLimiter });
    cached = { env, handle };
    return handle;
}

export function isApiPath(pathname) {
    return pathname === '/api' || pathname.startsWith('/api/');
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (isApiPath(url.pathname)) {
            // Set by Cloudflare's edge for every request; clients cannot forge it.
            const clientIp = request.headers.get('cf-connecting-ip') ?? 'unknown';
            return handlerFor(env)(request, { clientIp });
        }
        return env.ASSETS.fetch(request);
    },
};
