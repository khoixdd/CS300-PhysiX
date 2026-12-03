/**
 * Browser adapter for the PhysiX custom backend (`physix-server/`).
 *
 * The laboratory never depends on this service: when `VITE_PHYSIX_API_URL` is
 * unset or the request fails, the caller receives deterministic built-in
 * guidance. No physics value or state mutation is ever taken from the response.
 */
export interface AssistantContext {
    experimentId: 'simple-pendulum' | 'ohms-law';
    stepIndex: number;
    question: string;
    verifiedStateSummary?: Record<string, unknown>;
}

export type AssistantSource = 'provider' | 'built-in' | 'unavailable';

export interface AssistantReply {
    answer: string;
    source: AssistantSource;
    degraded: boolean;
}

/**
 * Backend base URL from the public build variable `VITE_PHYSIX_API_URL`:
 * unset or empty → `null` (offline built-in guidance); `same-origin` → `''`
 * (the page's own host serves `/api/...`, as in the Cloudflare Worker
 * deployment built by `npm run build:cloudflare`); otherwise the backend base
 * URL, with a bare hostname treated as HTTPS.
 */
export function normalizeApiUrl(raw: unknown): string | null {
    const value = String(raw ?? '')
        .trim()
        .replace(/\/+$/, '');
    if (!value) return null;
    if (value.toLowerCase() === 'same-origin') return '';
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

const API_URL = normalizeApiUrl(import.meta.env.VITE_PHYSIX_API_URL);

function fallback(context: AssistantContext): AssistantReply {
    const answer =
        context.experimentId === 'ohms-law'
            ? 'Use the current guided step and your recorded U–I pairs. Conductor X is 20 Ω and conductor Y is 100 Ω; compare the graph slopes with those values.'
            : 'Follow the current guided step and your six timed trials. For small angles, T = 2π√(l/g); length changes the period, mass does not.';
    return { answer, source: 'unavailable', degraded: true };
}

/** SAD 5.4: an assistant question holds at most 500 characters (also enforced by the server). */
export const MAX_ASSISTANT_QUESTION_LENGTH = 500;

const CLIENT_ID_KEY = 'physix_ai_client';

/**
 * Anonymous id of this browser tab, sent as X-PhysiX-Client. It is a random
 * UUID with no personal data, kept in sessionStorage, and only lets the server
 * give each student behind a shared school IP an own rate-limit allowance.
 */
export function anonymousClientId(): string {
    try {
        const existing = window.sessionStorage.getItem(CLIENT_ID_KEY);
        if (existing && /^[A-Za-z0-9-]{8,64}$/.test(existing)) return existing;
        const id = crypto.randomUUID();
        window.sessionStorage.setItem(CLIENT_ID_KEY, id);
        return id;
    } catch {
        return 'unavailable'; // storage or crypto blocked: the server falls back to per-IP limits
    }
}

/** SAD 5.4: the live experiment context is at most 16 KB as UTF-8 JSON (also enforced by the server). */
export const MAX_ASSISTANT_CONTEXT_BYTES = 16 * 1024;

/** Size of the context as the server measures it. */
export function contextBytes(summary: AssistantContext['verifiedStateSummary']): number {
    return summary === undefined ? 0 : new TextEncoder().encode(JSON.stringify(summary)).length;
}

export async function askAssistant(context: AssistantContext): Promise<AssistantReply> {
    if (
        API_URL === null ||
        context.question.length > MAX_ASSISTANT_QUESTION_LENGTH ||
        contextBytes(context.verifiedStateSummary) > MAX_ASSISTANT_CONTEXT_BYTES
    )
        return fallback(context);
    try {
        const response = await fetch(`${API_URL}/api/ai/assist`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-physix-client': anonymousClientId() },
            body: JSON.stringify(context),
            signal: AbortSignal.timeout(15_000),
        });
        if (!response.ok) return fallback(context);
        const data = (await response.json()) as Partial<AssistantReply>;
        if (typeof data.answer !== 'string' || !data.answer) return fallback(context);
        const source: AssistantSource =
            data.source === 'provider' || data.source === 'built-in' ? data.source : 'built-in';
        return { answer: data.answer.slice(0, 2000), source, degraded: Boolean(data.degraded) };
    } catch {
        return fallback(context);
    }
}

export async function submitContentError(input: {
    experimentId: AssistantContext['experimentId'];
    message: string;
    page?: string;
}): Promise<{ id: string } | null> {
    if (API_URL === null) return null;
    try {
        const response = await fetch(`${API_URL}/api/feedback`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(input),
            signal: AbortSignal.timeout(15_000),
        });
        if (!response.ok) return null;
        return (await response.json()) as { id: string };
    } catch {
        return null;
    }
}
