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

// ---------------------------------------------------------------------------
// Live contextual assistant (SCRUM-94, SAD v2.7.1 §4.4.5, Tables AI-A to AI-C)
// ---------------------------------------------------------------------------

export type AssistantExperimentId = AssistantContext['experimentId'];
export type AssistantLabMode = 'guided' | 'open-lab';
export type AssistantLocale = 'vi' | 'en';
export type SuggestionKey = 'lengthM' | 'massKg' | 'sourceVoltageV' | 'conductor';

type ContextValue = string | number | boolean | null;

/**
 * Live experiment context (Table AI-A). It is copied from the experiment store
 * of the open workspace, with values as displayed; nothing is computed or
 * estimated for the AI. `guidedStep` exists only in Guided mode.
 */
export interface LiveAssistantContext {
    readonly experimentId: AssistantExperimentId;
    readonly experimentVersion: string;
    readonly labMode: AssistantLabMode;
    readonly guidedStep?: {
        readonly index: number;
        readonly title: string;
        readonly detail?: string;
    };
    readonly settings: Readonly<Record<string, ContextValue>>;
    readonly readings: Readonly<Record<string, ContextValue>>;
    readonly pendingReading: Readonly<Record<string, ContextValue>> | null;
    readonly confirmedTrials: readonly Readonly<Record<string, ContextValue>>[];
    readonly interactionState: Readonly<Record<string, ContextValue>>;
    readonly locale: AssistantLocale;
    /** Fingerprint of everything above; changes whenever the experiment state changes. */
    readonly contextRevision: number;
}

/** A proposed setting change (SuggestedAction). It is never applied without confirmation and revalidation. */
export interface SuggestedAction {
    readonly actionType: 'SET_PARAMETER';
    readonly parameterKey: SuggestionKey;
    readonly value: number | 'X' | 'Y';
    readonly unit: string;
    readonly reason: string;
    readonly experimentId: AssistantExperimentId;
    readonly contextRevision: number;
}

/** Why no live answer is available (SAD error codes plus client-side states). */
export type AssistantErrorCode =
    | 'NOT_CONFIGURED'
    | 'OFFLINE'
    | 'TIMEOUT'
    | 'PROVIDER_ERROR'
    | 'RATE_LIMITED'
    | 'INVALID_REQUEST'
    | 'ABORTED';

export interface LiveAssistantReply {
    /** Provider answer, or the server's built-in guidance; null when nothing came back. */
    readonly answer: string | null;
    readonly source: AssistantSource;
    readonly degraded: boolean;
    readonly error: AssistantErrorCode | null;
    readonly suggestion: SuggestedAction | null;
    /** Revision of the context the answer was produced for. */
    readonly contextRevision: number;
}

/** UC05 / SAD: no answer within 15 s counts as TIMEOUT. */
export const ASSISTANT_TIMEOUT_MS = 15_000;

/** Whether this build has a backend for live answers (VITE_PHYSIX_API_URL is set). */
export function isLiveAssistantConfigured(apiUrl: string | null = API_URL): boolean {
    return apiUrl !== null;
}

function stableJson(value: unknown): string {
    if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
    if (value && typeof value === 'object')
        return `{${Object.keys(value)
            .sort()
            .map(
                (key) =>
                    `${JSON.stringify(key)}:${stableJson((value as Record<string, unknown>)[key])}`,
            )
            .join(',')}}`;
    return JSON.stringify(value) ?? 'null';
}

/** FNV-1a 32-bit fingerprint of a context (without its revision): equal state, equal revision. */
export function contextRevisionOf(context: Omit<LiveAssistantContext, 'contextRevision'>): number {
    let hash = 0x811c9dc5;
    const text = stableJson(context);
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
}

/** Adds the revision fingerprint to a context built from the store. */
export function withRevision(
    context: Omit<LiveAssistantContext, 'contextRevision'>,
): LiveAssistantContext {
    return { ...context, contextRevision: contextRevisionOf(context) };
}

const SUGGESTION_KEYS: Readonly<Record<AssistantExperimentId, readonly SuggestionKey[]>> = {
    'simple-pendulum': ['lengthM', 'massKg'],
    'ohms-law': ['sourceVoltageV', 'conductor'],
};

/** Keeps a server suggestion only if it is well formed for this experiment (defence in depth). */
export function readSuggestion(
    raw: unknown,
    experimentId: AssistantExperimentId,
    contextRevision: number,
): SuggestedAction | null {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const action = raw as Record<string, unknown>;
    const key = action.parameterKey as SuggestionKey;
    if (action.actionType !== 'SET_PARAMETER' || !SUGGESTION_KEYS[experimentId].includes(key))
        return null;
    const value = action.value;
    if (
        key === 'conductor'
            ? value !== 'X' && value !== 'Y'
            : typeof value !== 'number' || !Number.isFinite(value)
    )
        return null;
    return {
        actionType: 'SET_PARAMETER',
        parameterKey: key,
        value: value as SuggestedAction['value'],
        unit: typeof action.unit === 'string' ? action.unit.slice(0, 8) : '',
        reason: typeof action.reason === 'string' ? action.reason.slice(0, 300) : '',
        experimentId,
        contextRevision,
    };
}

function isOffline(): boolean {
    return typeof navigator !== 'undefined' && navigator.onLine === false;
}

/**
 * Sends one question with the live context to POST /api/ai/assist.
 * Never throws: every failure becomes an error code, and the caller keeps the
 * experiment running with built-in guidance. The request is cancelled by
 * `signal` (leaving the workspace) or after `timeoutMs` (TIMEOUT).
 */
export async function askLiveAssistant(
    context: LiveAssistantContext,
    question: string,
    {
        signal,
        timeoutMs = ASSISTANT_TIMEOUT_MS,
        apiUrl = API_URL,
        fetchImpl = (...args: Parameters<typeof fetch>) => fetch(...args),
    }: {
        signal?: AbortSignal;
        timeoutMs?: number;
        apiUrl?: string | null;
        fetchImpl?: typeof fetch;
    } = {},
): Promise<LiveAssistantReply> {
    const base = { contextRevision: context.contextRevision, suggestion: null, answer: null };
    const failure = (error: AssistantErrorCode): LiveAssistantReply => ({
        ...base,
        source: 'unavailable',
        degraded: true,
        error,
    });
    const trimmed = question.trim();
    if (apiUrl === null) return failure('NOT_CONFIGURED');
    if (!trimmed || trimmed.length > MAX_ASSISTANT_QUESTION_LENGTH)
        return failure('INVALID_REQUEST');
    const { contextRevision, ...rest } = context;
    if (contextBytes(rest as unknown as Record<string, unknown>) > MAX_ASSISTANT_CONTEXT_BYTES)
        return failure('INVALID_REQUEST');
    if (isOffline()) return failure('OFFLINE');

    // AbortSignal.any is missing in Safari 17.0–17.3, so combine by hand.
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
    }, timeoutMs);
    const onAbort = () => controller.abort();
    if (signal?.aborted) controller.abort();
    else signal?.addEventListener('abort', onAbort, { once: true });
    try {
        const response = await fetchImpl(`${apiUrl}/api/ai/assist`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-physix-client': anonymousClientId() },
            body: JSON.stringify({ ...rest, contextRevision, question: trimmed }),
            signal: controller.signal,
        });
        if (response.status === 429) return failure('RATE_LIMITED');
        if (response.status === 400) return failure('INVALID_REQUEST');
        if (!response.ok) return failure('PROVIDER_ERROR');
        const data = (await response.json()) as Record<string, unknown>;
        const answer = typeof data.answer === 'string' ? data.answer.slice(0, 2000) : '';
        if (!answer) return failure('PROVIDER_ERROR');
        const replyRevision = Number.isInteger(data.contextRevision)
            ? (data.contextRevision as number)
            : contextRevision;
        const source: AssistantSource = data.source === 'provider' ? 'provider' : 'built-in';
        const serverError =
            data.error === 'TIMEOUT' || data.error === 'PROVIDER_ERROR' ? data.error : null;
        return {
            answer,
            source,
            degraded: Boolean(data.degraded),
            error: serverError,
            // Only a provider answer may carry a suggestion; a degraded one never does.
            suggestion:
                source === 'provider' && !data.degraded
                    ? readSuggestion(data.suggestedAction, context.experimentId, replyRevision)
                    : null,
            contextRevision: replyRevision,
        };
    } catch {
        if (signal?.aborted) return failure('ABORTED');
        if (timedOut) return failure('TIMEOUT');
        return failure(isOffline() ? 'OFFLINE' : 'PROVIDER_ERROR');
    } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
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
