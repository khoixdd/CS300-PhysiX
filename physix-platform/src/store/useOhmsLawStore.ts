import { create } from 'zustand';

import {
    assessOhmsGuidedAttempt,
    type ConductorId,
    type OhmsConclusionAnswers,
    type OhmsGuidedAssessment,
    OhmsLawSimulation,
} from '@/experiments/ohms-law';
import {
    clearExperimentTrials,
    loadExperimentTrials,
    saveExperimentTrials,
} from '@/services/sessionStorageAdapter';
import { ohmsFromStored, ohmsToStored, wiresFromStored } from '@/services/trialRecordMapping';

import { useWorksheetStore } from './useWorksheetStore';

/**
 * Ohm's Law session memory. One simulation instance keeps the bench, the
 * Guided series and the Open Lab series while the user moves between the
 * workspace and the results page. Confirmed rows, the Guided step, the wiring
 * and the answers are also written to sessionStorage (SAD 4.5, Tier 2), so a
 * reload (F5) in the same tab restores them; a provisional reading is not.
 */
const EXPERIMENT_ID = 'ohms-law';
const EXPERIMENT_VERSION = '1.0';

interface OhmsWorksheetPersisted {
    readonly conductor: ConductorId;
    readonly wires: unknown;
    readonly realisticMeters: boolean;
    readonly guidedStep: number;
    readonly guidedLocked: boolean;
    readonly answers: OhmsConclusionAnswers;
    readonly submissions: number;
    /** Whether the last answers were submitted; the assessment is recomputed on load. */
    readonly submitted: boolean;
}

let simulation: OhmsLawSimulation | null = null;
let persistenceEnabled = true;

function readAnswers(value: unknown): OhmsConclusionAnswers {
    if (typeof value !== 'object' || value === null) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(value)) if (typeof v === 'string') out[k] = v;
    return out;
}

function persist(): void {
    if (!persistenceEnabled || !simulation) return;
    const bench = simulation.toPersisted();
    const { answers, submissions, assessment } = useOhmsLawStore.getState();
    saveExperimentTrials<OhmsWorksheetPersisted>(
        EXPERIMENT_ID,
        EXPERIMENT_VERSION,
        [...bench.guidedPoints, ...bench.openPoints].map(ohmsToStored),
        {
            conductor: bench.conductor,
            wires: bench.wires,
            realisticMeters: bench.realisticMeters,
            guidedStep: bench.guidedStep,
            guidedLocked: bench.guidedLocked,
            answers,
            submissions,
            submitted: assessment !== null,
        },
    );
}

/** Rebuild the bench and the worksheet from this session's stored trials. */
function restoreFromSession(sim: OhmsLawSimulation): void {
    const stored = loadExperimentTrials<OhmsWorksheetPersisted>(EXPERIMENT_ID);
    if (!stored) return;
    const w = stored.worksheet;
    const guidedPoints = ohmsFromStored(stored.trials, 'guided');
    sim.restore({
        conductor: w?.conductor === 'Y' ? 'Y' : 'X',
        wires: wiresFromStored(w?.wires),
        realisticMeters: w?.realisticMeters !== false,
        guidedPoints,
        openPoints: ohmsFromStored(stored.trials, 'open'),
        guidedStep: typeof w?.guidedStep === 'number' ? w.guidedStep : 1,
        guidedLocked: w?.guidedLocked === true,
    });
    const answers = readAnswers(w?.answers);
    let assessment: OhmsGuidedAssessment | null = null;
    if (w?.submitted === true) {
        try {
            assessment = assessOhmsGuidedAttempt(guidedPoints, answers);
        } catch {
            assessment = null;
        }
    }
    useOhmsLawStore.setState({
        answers,
        assessment,
        submissions:
            typeof w?.submissions === 'number' && w.submissions >= 0
                ? Math.trunc(w.submissions)
                : 0,
    });
}

export function getOhmsLawSimulation(): OhmsLawSimulation {
    if (!simulation) {
        const sim = new OhmsLawSimulation('X', 'guided');
        simulation = sim;
        persistenceEnabled = false;
        restoreFromSession(sim);
        persistenceEnabled = true;
        sim.subscribe(() => persist());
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

useOhmsLawStore.subscribe(() => persist());

/** Test helper: drop the session simulation, answers and stored trials. */
export function resetOhmsLawSession(): void {
    simulation = null;
    persistenceEnabled = false;
    useOhmsLawStore.setState({ answers: {}, assessment: null, submissions: 0 });
    clearExperimentTrials(EXPERIMENT_ID);
    persistenceEnabled = true;
}

/** Test helper: simulate a page reload (memory dropped, sessionStorage kept). */
export function reloadOhmsLawSessionForTests(): void {
    simulation = null;
    persistenceEnabled = false;
    useOhmsLawStore.setState({ answers: {}, assessment: null, submissions: 0 });
    persistenceEnabled = true;
}

// Restore at load time (not during a component render) so a reload shows the
// stored rows on the first frame.
if (typeof window !== 'undefined') getOhmsLawSimulation();
