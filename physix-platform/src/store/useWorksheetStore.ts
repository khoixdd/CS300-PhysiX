import { create } from 'zustand';

import {
    assessGuidedAttempt,
    type ConclusionAnswers,
    confirmFrozenTrial,
    type FinalAssessment,
    type LabMode,
    type PendulumSnapshot,
    type PendulumTrialRecord,
} from '@/experiments/simple-pendulum';
import {
    loadExperimentTrials,
    loadOpenLabUnlocks,
    saveExperimentTrials,
    saveOpenLabUnlocks,
} from '@/services/sessionStorageAdapter';
import { pendulumFromStored, pendulumToStored } from '@/services/trialRecordMapping';

const EXPERIMENT_ID = 'simple-pendulum';
const EXPERIMENT_VERSION = '1.0';

interface PendulumWorksheetPersisted {
    readonly answers: ConclusionAnswers;
    /** Whether the Guided attempt was submitted; the assessment is recomputed on load. */
    readonly submitted: boolean;
}

/** recordedAt of each stored trial, so a later save keeps the original time. */
const recordedAtById = new Map<string, string>();

function readAnswers(value: unknown): ConclusionAnswers {
    if (typeof value !== 'object' || value === null) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(value)) if (typeof v === 'string') out[k] = v;
    return out;
}

function loadPersistedPendulum() {
    const stored = loadExperimentTrials<PendulumWorksheetPersisted>(EXPERIMENT_ID);
    if (!stored) return { guidedRecords: [], openRecords: [], answers: {}, assessment: null };
    for (const t of stored.trials) recordedAtById.set(t.trialId, t.recordedAt);
    const guidedRecords = Object.freeze(pendulumFromStored(stored.trials, 'guided'));
    const openRecords = Object.freeze(pendulumFromStored(stored.trials, 'open'));
    const answers = readAnswers(stored.worksheet?.answers);
    let assessment: FinalAssessment | null = null;
    if (stored.worksheet?.submitted === true) {
        try {
            assessment = assessGuidedAttempt(guidedRecords, answers);
        } catch {
            assessment = null;
        }
    }
    return { guidedRecords, openRecords, answers, assessment };
}

function savePersistedPendulum(state: {
    guidedRecords: readonly PendulumTrialRecord[];
    openRecords: readonly PendulumTrialRecord[];
    answers: ConclusionAnswers;
    assessment: FinalAssessment | null;
}): void {
    const now = new Date().toISOString();
    const rows = [
        ...state.guidedRecords.map((r) => ({ r, mode: 'guided' as const })),
        ...state.openRecords.map((r) => ({ r, mode: 'open' as const })),
    ].map(({ r, mode }) => {
        const draft = pendulumToStored(r, mode, now);
        const recordedAt = recordedAtById.get(draft.trialId) ?? now;
        recordedAtById.set(draft.trialId, recordedAt);
        return { ...draft, recordedAt };
    });
    saveExperimentTrials<PendulumWorksheetPersisted>(EXPERIMENT_ID, EXPERIMENT_VERSION, rows, {
        answers: state.answers,
        submitted: state.assessment !== null,
    });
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
    confirmReading: (snapshot: PendulumSnapshot, mode: LabMode) => void;
    answer: (id: string, value: string) => void;
    submit: () => void;
    restart: (mode: LabMode) => void;
    setInteraction: (locked: boolean, pending?: boolean) => void;
}

const initialUnlocked = loadOpenLabUnlocks();
const initialPendulum = loadPersistedPendulum();

/**
 * Pendulum worksheet and per-experiment Open Lab unlocks for the browser
 * session. Confirmed trials, answers and the submitted flag are written to
 * sessionStorage (SAD 4.5, Tier 2) so a reload (F5) in the same tab shows the
 * same confirmed rows; a provisional reading is never stored.
 */
export const useWorksheetStore = create<WorksheetState>((set, get) => ({
    ...initialPendulum,
    unlockedExperiments: initialUnlocked,
    openLabUnlocked: !!initialUnlocked['simple-pendulum'],
    interactionLocked: false,
    pendingReading: false,

    isExperimentUnlocked: (experimentId: string) => {
        return !!get().unlockedExperiments[experimentId];
    },

    unlockExperiment: (experimentId: string) => {
        const next = { ...get().unlockedExperiments, [experimentId]: true };
        saveOpenLabUnlocks(next);
        set({
            unlockedExperiments: next,
            openLabUnlocked: !!next['simple-pendulum'],
        });
    },

    confirmReading: (snapshot, mode) => {
        if (mode === 'guided' && get().assessment)
            throw new Error('This attempt has already been assessed. Restart to begin another.');
        if (mode === 'open' && !get().isExperimentUnlocked('simple-pendulum'))
            throw new Error('Complete Guided successfully to unlock Open Lab.');
        const key = mode === 'guided' ? 'guidedRecords' : 'openRecords';
        set({ [key]: confirmFrozenTrial(get()[key], snapshot, mode), pendingReading: false });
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

let lastSaved: unknown[] = [];
useWorksheetStore.subscribe((state) => {
    const watched = [state.guidedRecords, state.openRecords, state.answers, state.assessment];
    if (watched.every((v, i) => v === lastSaved[i])) return;
    lastSaved = watched;
    savePersistedPendulum(state);
});
