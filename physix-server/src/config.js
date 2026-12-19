// Server-side configuration, shared by the Node entry (process.env) and the
// Cloudflare Worker (its env bindings). AI provider secrets are read from the
// server environment only and are never exposed to the browser bundle. No
// Node-only modules here: the Worker imports this file too.

function splitList(value, fallback) {
    const list = (value || fallback)
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean);
    return list.length ? list : fallback.split(',');
}

/**
 * Browser origins are scheme + host (+ port) without a path. Hosting
 * dashboards often provide a bare hostname, so a value without a scheme is
 * treated as an HTTPS origin.
 */
export function normalizeOrigin(entry) {
    const value = entry.trim().replace(/\/+$/, '');
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function isEnabled(value) {
    return /^(1|true|yes)$/i.test(String(value ?? '').trim());
}

export function loadConfig(env = process.env) {
    const port = Number(env.PORT ?? 8787);
    const provider = env.PHYSIX_AI_PROVIDER === 'gemini' ? 'gemini' : 'chat-completions';
    const model = env.PHYSIX_AI_MODEL || (provider === 'gemini' ? 'gemini-helium' : 'gpt-4o-mini');
    return {
        port: Number.isInteger(port) && port > 0 ? port : 8787,
        allowedOrigins: splitList(
            env.PHYSIX_ALLOWED_ORIGINS,
            'http://localhost:5173,http://127.0.0.1:5173',
        ).map(normalizeOrigin),
        // Node entry only: behind a reverse proxy (NGINX, a load balancer) every
        // request arrives from the proxy's address. Only then is the first
        // X-Forwarded-For entry the client, so it is trusted only when explicitly
        // enabled. The Worker uses Cloudflare's CF-Connecting-IP instead.
        trustProxy: isEnabled(env.PHYSIX_TRUST_PROXY),
        // Identifies the deployed build on /api/health (never a secret). The
        // Cloudflare deploy passes the git commit with --var PHYSIX_RELEASE:<sha>.
        release: String(env.PHYSIX_RELEASE ?? '').slice(0, 48),
        // Node only: resolved against the working directory by src/index.js.
        dataDir: env.PHYSIX_DATA_DIR ?? 'data',
        ai: {
            provider,
            providerUrl:
                provider === 'gemini'
                    ? `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
                    : (env.PHYSIX_AI_PROVIDER_URL ?? ''),
            apiKey: env.PHYSIX_AI_API_KEY ?? '',
            model,
            timeoutMs: Number(env.PHYSIX_AI_TIMEOUT_MS ?? 15000),
        },
        rateLimit: {
            // Per browser tab (anonymous X-PhysiX-Client id) within one IP address.
            maxRequests: Number(env.PHYSIX_AI_RATE_MAX ?? 20),
            // Ceiling for one IP address: a school room shares one public IP,
            // and the client id can be forged, so this bounds the total.
            ipMaxRequests: Number(env.PHYSIX_AI_IP_RATE_MAX ?? 120),
            windowMs: Number(env.PHYSIX_AI_RATE_WINDOW_MS ?? 60000),
        },
    };
}
