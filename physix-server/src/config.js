// Server-side configuration. AI provider secrets are read from the process
// environment only and are never exposed to the browser bundle.
import path from 'node:path';

function splitList(value, fallback) {
    const list = (value || fallback)
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean);
    return list.length ? list : fallback.split(',');
}

export function loadConfig(env = process.env) {
    const port = Number(env.PORT ?? 8787);
    return {
        port: Number.isInteger(port) && port > 0 ? port : 8787,
        allowedOrigins: splitList(
            env.PHYSIX_ALLOWED_ORIGINS,
            'http://localhost:5173,http://127.0.0.1:5173',
        ),
        dataDir: env.PHYSIX_DATA_DIR ?? path.resolve(process.cwd(), 'data'),
        ai: {
            providerUrl: env.PHYSIX_AI_PROVIDER_URL ?? '',
            apiKey: env.PHYSIX_AI_API_KEY ?? '',
            model: env.PHYSIX_AI_MODEL ?? 'gpt-4o-mini',
            timeoutMs: Number(env.PHYSIX_AI_TIMEOUT_MS ?? 15000),
        },
        rateLimit: {
            maxRequests: Number(env.PHYSIX_AI_RATE_MAX ?? 20),
            windowMs: Number(env.PHYSIX_AI_RATE_WINDOW_MS ?? 60000),
        },
    };
}
