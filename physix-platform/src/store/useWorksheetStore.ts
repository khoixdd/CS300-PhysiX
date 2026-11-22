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

interface WorksheetState {
    guidedRecords: readonly PendulumTrialRecord[];
    openRecords: readonly PendulumTrialRecord[];
    answers: ConclusionAnswers;
    assessment: FinalAssessment | null;
    openLabUnlocked: boolean;
    interactionLocked: boolean;
    pendingReading: boolean;
    confirmReading: (snapshot: PendulumSnapshot, mode: LabMode) => void;
    answer: (id: string, value: string) => void;
    submit: () => void;
    restart: (mode: LabMode) => void;
    setInteraction: (locked: boolean, pending?: boolean) => void;
}

/** Build 1 session memory. No account or cross-device persistence is claimed. */
export const useWorksheetStore = create<WorksheetState>((set, get) => ({
    guidedRecords: [],
    openRecords: [],
    answers: {},
    assessment: null,
    openLabUnlocked: false,
    interactionLocked: false,
    pendingReading: false,
    confirmReading: (snapshot, mode) => {
        if (mode === 'guided' && get().assessment)
            throw new Error('This attempt has already been assessed. Restart to begin another.');
        if (mode === 'open' && !get().openLabUnlocked)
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
        set({ assessment, openLabUnlocked: get().openLabUnlocked || assessment.passed });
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
