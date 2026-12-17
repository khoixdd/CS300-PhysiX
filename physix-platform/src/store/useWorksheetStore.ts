import { create } from 'zustand';

import {
    assessGuidedAttempt,
    type ConclusionAnswers,
    confirmFrozenTrial,
    exportPendulumSession,
    type FinalAssessment,
    type LabMode,
    parsePendulumSession,
    type PendulumSnapshot,
    type PendulumTrialRecord,
} from '@/experiments/simple-pendulum';

const SESSION_STORAGE_KEY = 'physix_unlocked_experiments';

/**
 * Simple Pendulum browser-session persistence (Use-Case Specification v3.0,
 * section 5 point 6, applied to every experiment): confirmed Guided and Open
 * Lab records and the conclusion answers survive a reload of the same tab and
 * are cleared when it closes. A provisional reading is never stored, and the
 * assessment is recomputed on restore instead of trusted.
 */
export const PENDULUM_SESSION_STORAGE_KEY = 'physix_pendulum_session';

function sessionStore(): Storage | null {
    try {
        return typeof window !== 'undefined' ? window.sessionStorage : null;
    } catch {
        return null; // Storage blocked (privacy mode): the lab still works in memory.
    }
}

interface RestoredPendulum {
    guidedRecords: readonly PendulumTrialRecord[];
    openRecords: readonly PendulumTrialRecord[];
    answers: ConclusionAnswers;
    assessment: FinalAssessment | null;
}

/**
 * Read and validate the stored pendulum session. Open Lab records without the
 * pendulum unlock, or a passed assessment without it, make the session
 * inconsistent; it is then discarded as a whole.
 */
/** The stored JSON value, null when absent, undefined when unreadable. */
function readStoredPendulum(): unknown {
    try {
        const text = sessionStore()?.getItem(PENDULUM_SESSION_STORAGE_KEY);
        return text ? JSON.parse(text) : null;
    } catch {
        return undefined;
    }
}

function recomputeAssessment(
    records: readonly PendulumTrialRecord[],
    answers: ConclusionAnswers,
): FinalAssessment | null {
    try {
        return assessGuidedAttempt(records, answers);
    } catch {
        return null;
    }
}

function loadPendulumSession(unlocked: Record<string, boolean>): RestoredPendulum | null {
    const raw = readStoredPendulum();
    const data = raw === null || raw === undefined ? null : parsePendulumSession(raw);
    if (!data) {
        if (raw !== null) sessionStore()?.removeItem(PENDULUM_SESSION_STORAGE_KEY);
        return null;
    }
    const assessment = data.submitted
        ? recomputeAssessment(data.guidedRecords, data.answers)
        : null;
    const pendulumUnlocked = !!unlocked['simple-pendulum'];
    if ((data.submitted && !assessment) || (assessment?.passed && !pendulumUnlocked)) {
        sessionStore()?.removeItem(PENDULUM_SESSION_STORAGE_KEY);
        return null;
    }
    return {
        guidedRecords: data.guidedRecords,
        // Open Lab records only exist while the experiment is unlocked.
        openRecords: pendulumUnlocked ? data.openRecords : [],
        answers: data.answers,
        assessment,
    };
}

function loadSessionUnlocked(): Record<string, boolean> {
    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
            if (raw) {
                return JSON.parse(raw);
            }
        }
    } catch {
        // Fallback for private browsing or restricted environments
    }
    return {};
}

function saveSessionUnlocked(unlockedMap: Record<string, boolean>): void {
    try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(unlockedMap));
        }
    } catch {
        // Fallback
    }
}

interface WorksheetState {
    guidedRecords: readonly PendulumTrialRecord[];
    openRecords: readonly PendulumTrialRecord[];
    answers: ConclusionAnswers;
    assessment: FinalAssessment | null;
    openLabUnlocked: boolean;
    unlockedExperiments: Record<string, boolean>;
    interactionLocked: boolean;
    pendingReading: boolean;
    isExperimentUnlocked: (experimentId: string) => boolean;
    unlockExperiment: (experimentId: string) => void;
    confirmReading: (snapshot: PendulumSnapshot, mode: LabMode, oscillationCount?: number) => void;
    answer: (id: string, value: string) => void;
    submit: () => void;
    restart: (mode: LabMode) => void;
    setInteraction: (locked: boolean, pending?: boolean) => void;
}

const initialUnlocked = loadSessionUnlocked();
const restoredPendulum = loadPendulumSession(initialUnlocked);

/** Pendulum session memory and the per-experiment Open Lab unlocks, kept per browser tab. */
export const useWorksheetStore = create<WorksheetState>((set, get) => ({
    guidedRecords: restoredPendulum?.guidedRecords ?? [],
    openRecords: restoredPendulum?.openRecords ?? [],
    answers: restoredPendulum?.answers ?? {},
    assessment: restoredPendulum?.assessment ?? null,
    unlockedExperiments: initialUnlocked,
    openLabUnlocked: !!initialUnlocked['simple-pendulum'],
    interactionLocked: false,
    pendingReading: false,

    isExperimentUnlocked: (experimentId: string) => {
        return !!get().unlockedExperiments[experimentId];
    },

    unlockExperiment: (experimentId: string) => {
        const next = { ...get().unlockedExperiments, [experimentId]: true };
        saveSessionUnlocked(next);
        set({
            unlockedExperiments: next,
            openLabUnlocked: !!next['simple-pendulum'],
        });
    },

    confirmReading: (snapshot, mode, oscillationCount) => {
        if (mode === 'guided' && get().assessment)
            throw new Error('This attempt has already been assessed. Restart to begin another.');
        if (mode === 'open' && !get().isExperimentUnlocked('simple-pendulum'))
            throw new Error('Complete Guided successfully to unlock Open Lab.');
        const key = mode === 'guided' ? 'guidedRecords' : 'openRecords';
        set({
            [key]: confirmFrozenTrial(get()[key], snapshot, mode, oscillationCount),
            pendingReading: false,
        });
    },

    answer: (id, value) => {
        if (!get().assessment) set((state) => ({ answers: { ...state.answers, [id]: value } }));
    },

    submit: () => {
        if (get().assessment) return;
        const assessment = assessGuidedAttempt(get().guidedRecords, get().answers);
        if (assessment.passed) {
            get().unlockExperiment('simple-pendulum');
        }
        set({
            assessment,
            openLabUnlocked: get().isExperimentUnlocked('simple-pendulum'),
        });
    },

    restart: (mode) =>
        set(
            mode === 'guided'
                ? {
                      guidedRecords: [],
                      answers: {},
                      assessment: null,
                      pendingReading: false,
                      interactionLocked: false,
                  }
                : { openRecords: [], pendingReading: false, interactionLocked: false },
        ),

    setInteraction: (locked, pending = false) => {
        if (get().interactionLocked !== locked || get().pendingReading !== pending) {
            set({ interactionLocked: locked, pendingReading: pending });
        }
    },
}));

let lastWrittenPendulum: string | null = null;

/** Write the confirmed pendulum data whenever it changes (never a provisional reading). */
function persistPendulum(state: WorksheetState): void {
    const payload = JSON.stringify(
        exportPendulumSession({
            guidedRecords: state.guidedRecords,
            openRecords: state.openRecords,
            answers: state.answers,
            submitted: state.assessment !== null,
        }),
    );
    if (payload === lastWrittenPendulum) return;
    try {
        sessionStore()?.setItem(PENDULUM_SESSION_STORAGE_KEY, payload);
        lastWrittenPendulum = payload;
    } catch {
        // Quota or blocked storage: keep working in memory.
    }
}

useWorksheetStore.subscribe((state, previous) => {
    if (
        state.guidedRecords !== previous.guidedRecords ||
        state.openRecords !== previous.openRecords ||
        state.answers !== previous.answers ||
        state.assessment !== previous.assessment
    )
        persistPendulum(state);
});

/**
 * Test helper: re-read the stored pendulum session into the store, as a page
 * reload would. Returns whether a valid session was restored.
 */
export function reloadPendulumSessionForTest(): boolean {
    lastWrittenPendulum = null;
    const unlocked = loadSessionUnlocked();
    const restored = loadPendulumSession(unlocked);
    useWorksheetStore.setState({
        unlockedExperiments: unlocked,
        openLabUnlocked: !!unlocked['simple-pendulum'],
        guidedRecords: restored?.guidedRecords ?? [],
        openRecords: restored?.openRecords ?? [],
        answers: restored?.answers ?? {},
        assessment: restored?.assessment ?? null,
        pendingReading: false,
        interactionLocked: false,
    });
    return restored !== null;
}
