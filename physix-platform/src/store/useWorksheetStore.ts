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

const SESSION_STORAGE_KEY = 'physix_unlocked_experiments';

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
    confirmReading: (snapshot: PendulumSnapshot, mode: LabMode) => void;
    answer: (id: string, value: string) => void;
    submit: () => void;
    restart: (mode: LabMode) => void;
    setInteraction: (locked: boolean, pending?: boolean) => void;
}

const initialUnlocked = loadSessionUnlocked();

/** Build 1 & Build 2 session memory. Supports guest users with browser sessionStorage. */
export const useWorksheetStore = create<WorksheetState>((set, get) => ({
    guidedRecords: [],
    openRecords: [],
    answers: {},
    assessment: null,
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
