import { create } from 'zustand';

import {
    assessOhmsGuidedAttempt,
    type OhmsConclusionAnswers,
    type OhmsGuidedAssessment,
    OhmsLawSimulation,
    ohmsSubmitBlock,
    parseOhmsLawSession,
} from '@/experiments/ohms-law';

import { useWorksheetStore } from './useWorksheetStore';

/**
 * Ohm's Law session memory. One simulation instance keeps the bench, the
 * Guided series and the Open Lab series while the user moves between the
 * workspace and the results page.
 *
 * Browser-session persistence (Use-Case Specification v3.0, section 5 point
 * 6): confirmed rows, Guided progress, the bench wiring, the conclusion answers
 * and whether they were submitted are kept in sessionStorage, so reloading the
 * same tab restores them; closing the tab clears them. A provisional reading is
 * never stored. The Open Lab unlock is kept by useWorksheetStore.
 */
export const OHMS_SESSION_STORAGE_KEY = 'physix_ohms_law_session';

interface StoredSession {
    readonly sim: unknown;
    readonly answers: unknown;
    readonly submitted: unknown;
    readonly submissions: unknown;
}

let simulation: OhmsLawSimulation | null = null;
let lastWritten: string | null = null;

function storage(): Storage | null {
    try {
        return typeof window !== 'undefined' ? window.sessionStorage : null;
    } catch {
        return null; // Storage blocked (privacy mode); the lab still works in memory.
    }
}

function readStored(): StoredSession | null {
    try {
        const raw = storage()?.getItem(OHMS_SESSION_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as StoredSession) : null;
    } catch {
        return null;
    }
}

function parseAnswers(raw: unknown): OhmsConclusionAnswers {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
    const answers: Record<string, string> = {};
    for (const [key, value] of Object.entries(raw)) {
        if (typeof value === 'string' && key.length <= 64 && value.length <= 64)
            answers[key] = value;
    }
    return answers;
}

function persist(): void {
    if (!simulation) return;
    const { answers, assessment, submissions } = useOhmsLawStore.getState();
    const payload = JSON.stringify({
        sim: simulation.exportSession(),
        answers,
        submitted: assessment !== null,
        submissions,
    });
    if (payload === lastWritten) return;
    try {
        storage()?.setItem(OHMS_SESSION_STORAGE_KEY, payload);
        lastWritten = payload;
    } catch {
        // Quota or blocked storage: keep working in memory.
    }
}

interface RestoredSession {
    answers: OhmsConclusionAnswers;
    assessment: OhmsGuidedAssessment | null;
    submissions: number;
}

/**
 * Restore the stored session into `sim`. The assessment is recomputed from the
 * restored rows and answers rather than trusted; a session whose lock does not
 * match a passing recomputed assessment is discarded as inconsistent.
 */
function restoreInto(sim: OhmsLawSimulation): RestoredSession | null {
    const stored = readStored();
    if (!stored) return null;
    const data = parseOhmsLawSession(stored.sim);
    if (!data) return null;
    const answers = parseAnswers(stored.answers);
    let assessment: OhmsGuidedAssessment | null = null;
    const blocked = ohmsSubmitBlock(data.guidedPoints, answers);
    if (
        stored.submitted === true &&
        blocked !== 'SERIES_X_INCOMPLETE' &&
        blocked !== 'SERIES_Y_INCOMPLETE'
    )
        assessment = assessOhmsGuidedAttempt(data.guidedPoints, answers);
    if (data.guidedLocked !== (assessment?.passed === true)) return null;
    sim.restoreSession(data);
    const submissions = Number.isInteger(stored.submissions) ? (stored.submissions as number) : 0;
    return { answers, assessment, submissions: Math.max(submissions, assessment ? 1 : 0) };
}

export function getOhmsLawSimulation(): OhmsLawSimulation {
    if (!simulation) {
        const sim = new OhmsLawSimulation('X', 'guided');
        const restored = restoreInto(sim);
        simulation = sim;
        if (restored) useOhmsLawStore.setState(restored);
        else storage()?.removeItem(OHMS_SESSION_STORAGE_KEY);
        lastWritten = null;
        sim.subscribe(persist);
    }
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
        set((state) => ({ assessment, submissions: state.submissions + 1 }));
        if (assessment.passed) {
            sim.lockGuided();
            useWorksheetStore.getState().unlockExperiment('ohms-law');
        }
        return assessment;
    },

    restartGuided: () => {
        const sim = getOhmsLawSimulation();
        set({ answers: {}, assessment: null, submissions: 0 });
        sim.setMode('guided');
        sim.resetExperiment();
    },
}));

// Answers and submissions live in this store; persist them alongside the bench.
useOhmsLawStore.subscribe(() => persist());

/** Test helper: drop the in-memory session (and, unless kept, the stored one). */
export function resetOhmsLawSession({ keepStorage = false } = {}): void {
    simulation = null;
    lastWritten = null;
    if (!keepStorage) storage()?.removeItem(OHMS_SESSION_STORAGE_KEY);
    useOhmsLawStore.setState({ answers: {}, assessment: null, submissions: 0 });
}
