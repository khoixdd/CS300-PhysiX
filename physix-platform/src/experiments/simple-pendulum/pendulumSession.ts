/**
 * Simple Pendulum browser-session persistence: validation of stored data.
 *
 * Use-Case Specification v3.0, section 5 point 6 applies to every experiment:
 * reloading the tab restores the confirmed readings, Guided progress and the
 * conclusion answers, and closing the tab clears them. Only confirmed trial
 * records are stored; a provisional (frozen, unconfirmed) reading never is.
 *
 * Stored data is untrusted (it can be edited in the browser), so it is
 * validated as a whole: a malformed or inconsistent session is rejected
 * entirely instead of being partially restored. The assessment is never
 * stored; the caller recomputes it from the restored records and answers.
 */
import { isValidOscillationCount, type PendulumTrialRecord } from './pendulumAnalysis';
import type { ConclusionAnswers } from './pendulumGuidedSteps';
import {
    GUIDED_OSCILLATION_COUNT,
    GUIDED_TRIAL_PLAN,
    LENGTH_BOUND,
    MASS_BOUND,
    matchesGuidedSetting,
    RELEASE_ANGLE_BOUND,
} from './pendulumModel';

export const PENDULUM_SESSION_VERSION = 1;
/** Open Lab trials kept per session; a bound on stored data, not a teaching rule. */
export const MAX_OPEN_LAB_RECORDS = 50;
/** Longest accepted stopwatch interval (s): ten periods of the longest pendulum are ≈ 25 s. */
const MAX_ELAPSED_S = 600;
/** Tolerance for floating-point drift at the parameter bounds. */
const BOUND_EPSILON = 1e-9;

export interface PendulumSessionData {
    readonly guidedRecords: readonly PendulumTrialRecord[];
    readonly openRecords: readonly PendulumTrialRecord[];
    readonly answers: ConclusionAnswers;
    /** Whether the learner submitted the Guided conclusions (the assessment is recomputed). */
    readonly submitted: boolean;
}

/** The JSON object written to sessionStorage. */
export interface StoredPendulumSession extends PendulumSessionData {
    readonly version: number;
}

export function exportPendulumSession(data: PendulumSessionData): StoredPendulumSession {
    return { version: PENDULUM_SESSION_VERSION, ...data };
}

const within = (value: number, min: number, max: number) =>
    value >= min - BOUND_EPSILON && value <= max + BOUND_EPSILON;

function parseRecord(raw: unknown, index: number): PendulumTrialRecord | null {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
    const r = raw as Record<string, unknown>;
    const fields = [
        'trial',
        'lengthM',
        'massKg',
        'releaseAngleRad',
        'oscillationCount',
        'elapsedS',
    ];
    if (!fields.every((key) => typeof r[key] === 'number' && Number.isFinite(r[key]))) return null;
    const record = {
        trial: r.trial as number,
        lengthM: r.lengthM as number,
        massKg: r.massKg as number,
        releaseAngleRad: r.releaseAngleRad as number,
        oscillationCount: r.oscillationCount as number,
        elapsedS: r.elapsedS as number,
    };
    const valid =
        record.trial === index + 1 &&
        within(record.lengthM, LENGTH_BOUND.min, LENGTH_BOUND.max) &&
        within(record.massKg, MASS_BOUND.min, MASS_BOUND.max) &&
        within(
            Math.abs(record.releaseAngleRad),
            RELEASE_ANGLE_BOUND.min,
            RELEASE_ANGLE_BOUND.max,
        ) &&
        isValidOscillationCount(record.oscillationCount) &&
        record.elapsedS > 0 &&
        record.elapsedS <= MAX_ELAPSED_S;
    return valid ? Object.freeze(record) : null;
}

function parseRecords(raw: unknown, max: number): readonly PendulumTrialRecord[] | null {
    if (!Array.isArray(raw) || raw.length > max) return null;
    const records: PendulumTrialRecord[] = [];
    for (let i = 0; i < raw.length; i++) {
        const record = parseRecord(raw[i], i);
        if (!record) return null;
        records.push(record);
    }
    return Object.freeze(records);
}

function parseAnswers(raw: unknown): ConclusionAnswers | null {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
    const answers: Record<string, string> = {};
    for (const [key, value] of Object.entries(raw)) {
        if (typeof value !== 'string' || key.length > 64 || value.length > 64) return null;
        answers[key] = value;
    }
    return Object.freeze(answers);
}

/**
 * Validate a stored session. Returns null when anything is malformed or
 * inconsistent:
 * - an unknown version;
 * - a record out of the parameter bounds, out of order, or with an impossible interval;
 * - a Guided record that does not match its planned trial;
 * - a submitted flag without all six Guided trials.
 */
export function parsePendulumSession(raw: unknown): PendulumSessionData | null {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
    const stored = raw as Record<string, unknown>;
    if (stored.version !== PENDULUM_SESSION_VERSION) return null;
    const guidedRecords = parseRecords(stored.guidedRecords, GUIDED_TRIAL_PLAN.length);
    const openRecords = parseRecords(stored.openRecords, MAX_OPEN_LAB_RECORDS);
    const answers = parseAnswers(stored.answers);
    if (!guidedRecords || !openRecords || !answers || typeof stored.submitted !== 'boolean')
        return null;
    const followsPlan = guidedRecords.every((record, i) => {
        const match = matchesGuidedSetting(record, GUIDED_TRIAL_PLAN[i]);
        return (
            match.lengthOk && match.massOk && record.oscillationCount === GUIDED_OSCILLATION_COUNT
        );
    });
    if (!followsPlan) return null;
    if (stored.submitted && guidedRecords.length !== GUIDED_TRIAL_PLAN.length) return null;
    return { guidedRecords, openRecords, answers, submitted: stored.submitted };
}
