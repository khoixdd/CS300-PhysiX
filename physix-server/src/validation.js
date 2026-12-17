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

/** SAD v2.7.1 Table AI-A: the only lab modes a live context may name. */
export const LAB_MODES = new Set(['guided', 'open-lab']);
export const LOCALES = new Set(['vi', 'en']);
/** Upper bound on confirmed rows forwarded to the provider (Pendulum 6 + Open Lab, Ohm 10 + Open Lab). */
export const MAX_CONFIRMED_TRIALS = 60;

const isPlainObject = (value) =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const utf8Bytes = (value) => new TextEncoder().encode(JSON.stringify(value)).length;

function validateQuestion(question) {
    return typeof question === 'string' &&
        question.trim().length > 0 &&
        question.length <= MAX_QUESTION_LENGTH
        ? null
        : `question must contain 1 to ${MAX_QUESTION_LENGTH} characters.`;
}

/**
 * Live experiment context of SAD v2.7.1 (Table AI-A, request contract):
 * { experimentId, experimentVersion?, labMode, guidedStep? (Guided only),
 *   settings, readings, pendingReading, confirmedTrials, interactionState,
 *   contextRevision, locale, question }.
 * The context is copied from the experiment store by the browser; the server
 * only checks its shape and size and never trusts it as physics state.
 */
function validateLiveContext(body) {
    const fail = (error) => ({ ok: false, error, code: 'INVALID_REQUEST' });
    const { experimentId, labMode, guidedStep, question, locale, contextRevision } = body;
    if (!EXPERIMENT_IDS.has(experimentId)) return fail('Unsupported experimentId.');
    if (!LAB_MODES.has(labMode)) return fail('labMode must be guided or open-lab.');
    // T-AI-08: an Open Lab request never carries an (invented) Guided step.
    if (labMode === 'open-lab' && guidedStep !== undefined && guidedStep !== null)
        return fail('guidedStep is not allowed in Open Lab.');
    if (labMode === 'guided') {
        if (
            !isPlainObject(guidedStep) ||
            !Number.isInteger(guidedStep.index) ||
            guidedStep.index < 1 ||
            guidedStep.index > 50 ||
            typeof guidedStep.title !== 'string' ||
            guidedStep.title.length > 200
        )
            return fail('guidedStep must name the current Guided step (index 1–50 and a title).');
    }
    const questionError = validateQuestion(question);
    if (questionError) return fail(questionError);
    if (locale !== undefined && !LOCALES.has(locale)) return fail('locale must be vi or en.');
    if (!Number.isInteger(contextRevision) || contextRevision < 0)
        return fail('contextRevision must be a non-negative integer.');
    if (body.experimentVersion !== undefined && (typeof body.experimentVersion !== 'string' || body.experimentVersion.length > 40))
        return fail('experimentVersion must be a short string.');
    for (const key of ['settings', 'readings', 'interactionState'])
        if (body[key] !== undefined && !isPlainObject(body[key]))
            return fail(`${key} must be an object.`);
    if (body.pendingReading !== undefined && body.pendingReading !== null && !isPlainObject(body.pendingReading))
        return fail('pendingReading must be an object or null.');
    const trials = body.confirmedTrials ?? [];
    if (!Array.isArray(trials) || trials.length > MAX_CONFIRMED_TRIALS || !trials.every(isPlainObject))
        return fail(`confirmedTrials must be a list of at most ${MAX_CONFIRMED_TRIALS} rows.`);
    const context = {
        experimentId,
        experimentVersion: body.experimentVersion ?? null,
        labMode,
        ...(labMode === 'guided'
            ? { guidedStep: { index: guidedStep.index, title: guidedStep.title, ...(typeof guidedStep.detail === 'string' ? { detail: guidedStep.detail.slice(0, 300) } : {}) } }
            : {}),
        settings: body.settings ?? {},
        readings: body.readings ?? {},
        pendingReading: body.pendingReading ?? null,
        confirmedTrials: trials,
        interactionState: body.interactionState ?? {},
    };
    if (utf8Bytes(context) > MAX_CONTEXT_BYTES) return fail('The live experiment context must be at most 16 KB.');
    return {
        ok: true,
        value: {
            contract: 'live',
            experimentId,
            // Kept for the built-in guidance and the legacy prompt (0-based).
            stepIndex: labMode === 'guided' ? guidedStep.index - 1 : 0,
            labMode,
            locale: locale ?? 'en',
            contextRevision,
            question: question.trim(),
            context,
        },
    };
}

export function validateAssistantBody(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body))
        return { ok: false, error: 'A JSON object is required.' };
    // SAD v2.7.1 contract; the Build 2 body below is still accepted.
    if ('labMode' in body) return validateLiveContext(body);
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
