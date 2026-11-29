/**
 * Browser-session persistence for confirmed trials (Release 1, Decision K4).
 *
 * Layout follows the data design in the SAD, Section 4.5 (Tier 2):
 *  - `physix_active_session`       → WORKSHEET_SESSION: session id, start time and
 *                                    the per-experiment Open Lab unlocks;
 *  - `physix_trials_{experimentId}` → the confirmed TRIAL_RECORDs of one experiment,
 *                                    each with its settings and readings exactly as
 *                                    recorded (SI units, never recalculated).
 *
 * Only confirmed rows are written. Provisional readings, live meter values and
 * the running simulation are never stored, so a reload can only bring back
 * valid confirmed trials. sessionStorage is used on purpose: data survives F5
 * in the same tab and disappears when the tab is closed (no guest history).
 *
 * Every access is guarded: private browsing, a full quota or corrupted JSON
 * never break the lab; the app then simply keeps data in memory.
 */

export const SESSION_SCHEMA_VERSION = 1;
export const ACTIVE_SESSION_KEY = 'physix_active_session';
/** Pre-Task-3 key that only held the unlock map; still read for compatibility. */
export const LEGACY_UNLOCK_KEY = 'physix_unlocked_experiments';

export function trialsStorageKey(experimentId: string): string {
    return `physix_trials_${experimentId}`;
}

export type StoredLabMode = 'GUIDED' | 'OPEN_LAB';
export type StoredValue = number | string | boolean | null;

/** WORKSHEET_SESSION (SAD 4.5.3), the part kept in the browser. */
export interface StoredActiveSession {
    readonly schemaVersion: number;
    readonly sessionId: string;
    readonly startedAt: string;
    /** Open Lab unlock per experiment, valid for this browser session only. */
    readonly openLabUnlocked: Readonly<Record<string, boolean>>;
}

/** TRIAL_RECORD (SAD 4.5.3) with its MEASUREMENT_SAMPLEs grouped as `readings`. */
export interface StoredTrialRecord {
    readonly trialId: string;
    readonly sessionId: string;
    readonly trialNumber: number;
    readonly labMode: StoredLabMode;
    readonly recordedAt: string;
    /** Settings at the moment of confirmation (SI units; key suffix = unit). */
    readonly settings: Readonly<Record<string, StoredValue>>;
    /** Readings as displayed when confirmed (key suffix = unit). */
    readonly readings: Readonly<Record<string, StoredValue>>;
}

/** Content of `physix_trials_{experimentId}`. */
export interface StoredExperimentTrials<W = unknown> {
    readonly schemaVersion: number;
    readonly experimentId: string;
    readonly experimentVersion: string;
    readonly sessionId: string;
    readonly updatedAt: string;
    readonly trials: readonly StoredTrialRecord[];
    /** Experiment-specific worksheet state (answers, Guided step…). */
    readonly worksheet: W;
}

function storage(): Storage | null {
    try {
        if (typeof window === 'undefined' || !window.sessionStorage) return null;
        return window.sessionStorage;
    } catch {
        return null;
    }
}

function readJson(key: string): unknown {
    const store = storage();
    if (!store) return null;
    try {
        const raw = store.getItem(key);
        return raw === null ? null : (JSON.parse(raw) as unknown);
    } catch {
        // Corrupted entry: drop it so the next save starts clean.
        removeKey(key);
        return null;
    }
}

function writeJson(key: string, value: unknown): boolean {
    const store = storage();
    if (!store) return false;
    try {
        store.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        // Quota exceeded or storage denied: keep working in memory.
        return false;
    }
}

function removeKey(key: string): void {
    try {
        storage()?.removeItem(key);
    } catch {
        // ignore
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function newSessionId(): string {
    const random =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    return `sess_${random}`;
}

function readUnlockMap(value: unknown): Record<string, boolean> {
    const out: Record<string, boolean> = {};
    if (!isRecord(value)) return out;
    for (const [key, flag] of Object.entries(value)) if (flag === true) out[key] = true;
    return out;
}

let cachedSession: StoredActiveSession | null = null;

/** The current browser-session record, created on first use. */
export function getActiveSession(): StoredActiveSession {
    if (cachedSession) return cachedSession;
    const raw = readJson(ACTIVE_SESSION_KEY);
    if (
        isRecord(raw) &&
        raw.schemaVersion === SESSION_SCHEMA_VERSION &&
        typeof raw.sessionId === 'string' &&
        typeof raw.startedAt === 'string'
    ) {
        cachedSession = {
            schemaVersion: SESSION_SCHEMA_VERSION,
            sessionId: raw.sessionId,
            startedAt: raw.startedAt,
            openLabUnlocked: readUnlockMap(raw.openLabUnlocked),
        };
        return cachedSession;
    }
    cachedSession = {
        schemaVersion: SESSION_SCHEMA_VERSION,
        sessionId: newSessionId(),
        startedAt: new Date().toISOString(),
        openLabUnlocked: readUnlockMap(readJson(LEGACY_UNLOCK_KEY)),
    };
    writeJson(ACTIVE_SESSION_KEY, cachedSession);
    return cachedSession;
}

export function loadOpenLabUnlocks(): Record<string, boolean> {
    return { ...getActiveSession().openLabUnlocked };
}

export function saveOpenLabUnlocks(unlocked: Readonly<Record<string, boolean>>): void {
    cachedSession = { ...getActiveSession(), openLabUnlocked: readUnlockMap(unlocked) };
    writeJson(ACTIVE_SESSION_KEY, cachedSession);
    // Keep the legacy key in step for code that still reads it.
    writeJson(LEGACY_UNLOCK_KEY, cachedSession.openLabUnlocked);
}

function isStoredValue(value: unknown): value is StoredValue {
    return (
        value === null ||
        typeof value === 'string' ||
        typeof value === 'boolean' ||
        (typeof value === 'number' && Number.isFinite(value))
    );
}

function isValueMap(value: unknown): value is Record<string, StoredValue> {
    return isRecord(value) && Object.values(value).every(isStoredValue);
}

function isStoredTrial(value: unknown): value is StoredTrialRecord {
    return (
        isRecord(value) &&
        typeof value.trialId === 'string' &&
        typeof value.sessionId === 'string' &&
        typeof value.trialNumber === 'number' &&
        Number.isInteger(value.trialNumber) &&
        value.trialNumber > 0 &&
        (value.labMode === 'GUIDED' || value.labMode === 'OPEN_LAB') &&
        typeof value.recordedAt === 'string' &&
        isValueMap(value.settings) &&
        isValueMap(value.readings)
    );
}

/**
 * Confirmed trials of one experiment saved in this session, or null when none
 * (or the entry is from another schema version). Malformed trial entries are
 * left out; the caller still validates each record against its own rules.
 */
export function loadExperimentTrials<W>(
    experimentId: string,
): StoredExperimentTrials<W | undefined> | null {
    const key = trialsStorageKey(experimentId);
    const raw = readJson(key);
    if (!isRecord(raw)) return null;
    if (raw.schemaVersion !== SESSION_SCHEMA_VERSION || raw.experimentId !== experimentId) {
        removeKey(key);
        return null;
    }
    const trials = Array.isArray(raw.trials) ? raw.trials.filter(isStoredTrial) : [];
    return {
        schemaVersion: SESSION_SCHEMA_VERSION,
        experimentId,
        experimentVersion: typeof raw.experimentVersion === 'string' ? raw.experimentVersion : '',
        sessionId: typeof raw.sessionId === 'string' ? raw.sessionId : '',
        updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : '',
        trials,
        worksheet: raw.worksheet as W | undefined,
    };
}

export function saveExperimentTrials<W>(
    experimentId: string,
    experimentVersion: string,
    trials: readonly StoredTrialRecord[],
    worksheet: W,
): boolean {
    const payload: StoredExperimentTrials<W> = {
        schemaVersion: SESSION_SCHEMA_VERSION,
        experimentId,
        experimentVersion,
        sessionId: getActiveSession().sessionId,
        updatedAt: new Date().toISOString(),
        trials,
        worksheet,
    };
    return writeJson(trialsStorageKey(experimentId), payload);
}

export function clearExperimentTrials(experimentId: string): void {
    removeKey(trialsStorageKey(experimentId));
}

/** Build one stored trial; `trialId` is stable for the same session, mode and number. */
export function makeStoredTrial(
    trialNumber: number,
    labMode: StoredLabMode,
    recordedAt: string,
    settings: Record<string, StoredValue>,
    readings: Record<string, StoredValue>,
): StoredTrialRecord {
    const sessionId = getActiveSession().sessionId;
    return {
        trialId: `${labMode === 'GUIDED' ? 'g' : 'o'}${String(trialNumber).padStart(2, '0')}_${sessionId}`,
        sessionId,
        trialNumber,
        labMode,
        recordedAt,
        settings,
        readings,
    };
}

export function num(map: Readonly<Record<string, StoredValue>>, key: string): number | null {
    const value = map[key];
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/** Test helper: forget the cached session so the next read comes from storage. */
export function resetSessionCacheForTests(): void {
    cachedSession = null;
}
