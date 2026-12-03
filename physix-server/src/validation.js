// Input contracts for the custom backend. All values are bounded; the server
// never accepts arbitrary physics state from a client.
export const EXPERIMENT_IDS = new Set(['simple-pendulum', 'ohms-law']);
/** SAD 5.4: an assistant question holds at most 500 characters. */
export const MAX_QUESTION_LENGTH = 500;
/**
 * SAD 5.4: the live experiment context (verifiedStateSummary) is at most 16 KB,
 * measured as UTF-8 JSON. It bounds what is forwarded to the provider (tokens
 * and cost); the 64 KB body limit stays as the transport ceiling.
 */
export const MAX_CONTEXT_BYTES = 16 * 1024;

export function validateAssistantBody(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body))
        return { ok: false, error: 'A JSON object is required.' };
    const { experimentId, stepIndex, question, verifiedStateSummary } = body;
    if (!EXPERIMENT_IDS.has(experimentId))
        return { ok: false, error: 'Unsupported experimentId.' };
    if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex > 50)
        return { ok: false, error: 'stepIndex must be an integer from 0 to 50.' };
    if (
        typeof question !== 'string' ||
        question.trim().length === 0 ||
        question.length > MAX_QUESTION_LENGTH
    )
        return { ok: false, error: `question must contain 1 to ${MAX_QUESTION_LENGTH} characters.` };
    if (
        verifiedStateSummary !== undefined &&
        (typeof verifiedStateSummary !== 'object' ||
            verifiedStateSummary === null ||
            Array.isArray(verifiedStateSummary))
    )
        return { ok: false, error: 'verifiedStateSummary must be an object.' };
    if (
        verifiedStateSummary !== undefined &&
        new TextEncoder().encode(JSON.stringify(verifiedStateSummary)).length > MAX_CONTEXT_BYTES
    )
        return { ok: false, error: 'verifiedStateSummary must be at most 16 KB.' };
    return {
        ok: true,
        value: { experimentId, stepIndex, question: question.trim(), verifiedStateSummary },
    };
}

export function validateFeedbackBody(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body))
        return { ok: false, error: 'A JSON object is required.' };
    const { experimentId, message, page } = body;
    if (experimentId !== undefined && !EXPERIMENT_IDS.has(experimentId))
        return { ok: false, error: 'Unsupported experimentId.' };
    if (typeof message !== 'string' || message.trim().length === 0 || message.length > 2000)
        return { ok: false, error: 'message must contain 1 to 2000 characters.' };
    if (page !== undefined && (typeof page !== 'string' || page.length > 200))
        return { ok: false, error: 'page must be a short string.' };
    return { ok: true, value: { experimentId: experimentId ?? null, message: message.trim(), page: page ?? null } };
}
