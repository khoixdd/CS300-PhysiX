import { create } from 'zustand';

import {
    assessOhmsGuidedAttempt,
    type OhmsConclusionAnswers,
    type OhmsGuidedAssessment,
    OhmsLawSimulation,
} from '@/experiments/ohms-law';

import { useWorksheetStore } from './useWorksheetStore';

/**
 * Ohm's Law session memory (browser memory, cleared on reload — same rule as
 * the Pendulum). One simulation instance keeps the bench, the Guided series
 * and the Open Lab series while the user moves between the workspace and the
 * results page.
 */
let simulation: OhmsLawSimulation | null = null;

export function getOhmsLawSimulation(): OhmsLawSimulation {
    if (!simulation) simulation = new OhmsLawSimulation('X', 'guided');
    return simulation;
}

interface OhmsLawSessionState {
    answers: OhmsConclusionAnswers;
    assessment: OhmsGuidedAssessment | null;
    /** Number of submitted assessments in this attempt (resubmission is allowed). */
    submissions: number;
    answer: (id: string, value: string) => void;
    submit: () => OhmsGuidedAssessment;
    restartGuided: () => void;
}

export const useOhmsLawStore = create<OhmsLawSessionState>((set, get) => ({
    answers: {},
    assessment: null,
    submissions: 0,

    answer: (id, value) => {
        // A passed attempt is final; a failed one may be reviewed and resubmitted (UC03.2.2 AF5).
        if (get().assessment?.passed) return;
        set((state) => ({ answers: { ...state.answers, [id]: value }, assessment: null }));
    },

    submit: () => {
        const current = get().assessment;
        if (current?.passed) return current;
        const sim = getOhmsLawSimulation();
        const assessment = assessOhmsGuidedAttempt(sim.getSnapshot().guidedPoints, get().answers);
        if (assessment.passed) {
            sim.lockGuided();
            useWorksheetStore.getState().unlockExperiment('ohms-law');
        }
        set((state) => ({ assessment, submissions: state.submissions + 1 }));
        return assessment;
    },

    restartGuided: () => {
        const sim = getOhmsLawSimulation();
        sim.setMode('guided');
        sim.resetExperiment();
        set({ answers: {}, assessment: null, submissions: 0 });
    },
}));

/** Test helper: drop the session simulation and answers. */
export function resetOhmsLawSession(): void {
    simulation = null;
    useOhmsLawStore.setState({ answers: {}, assessment: null, submissions: 0 });
}
