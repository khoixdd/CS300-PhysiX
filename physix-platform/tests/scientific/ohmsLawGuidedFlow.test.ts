/**
 * Ohm's Law Guided workflow (UC03.2.2) and result assessment (UC03.2.4).
 *
 * Reference model: I = U / R for ohmic conductors X = 20 Ω and Y = 100 Ω.
 * Realistic meters add R_A = 0.05 Ω and 0.01 Ω per wire in series and
 * R_V = 10 MΩ across the conductor, so U/I read from the meters is the
 * conductor in parallel with the voltmeter (≈ R − 4·10⁻⁵ Ω for X).
 * Assessment tolerance: 5% on every U/I and on R_fit = ΣUI/ΣI².
 *
 * Recording follows Use-Case Specification v3.0 (UC03.2.2 point 5, AF8):
 * Record trial creates a provisional row, Confirm stores it, Measure again
 * discards only it, and the bench is locked while it is provisional. Confirmed
 * state survives a reload of the same tab (section 5, point 6).
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
    assessOhmsGuidedAttempt,
    type CircuitWire,
    evaluateSeries,
    fittedResistance,
    getStandardValidWires,
    missingOhmsConclusionAnswers,
    OHMS_CONCLUSION_GROUPS,
    OHMS_FORMULA_ANSWER_ID,
    OhmsLawSimulation,
    type OhmsLawTrialPoint,
    parseOhmsLawSession,
    resistanceRatio,
    TARGET_VOLTAGE_POINTS,
} from '@/experiments/ohms-law';
import {
    getOhmsLawSimulation,
    OHMS_SESSION_STORAGE_KEY,
    resetOhmsLawSession,
    useOhmsLawStore,
} from '@/store/useOhmsLawStore';
import { useWorksheetStore } from '@/store/useWorksheetStore';

const correctAnswers = (): Record<string, string> => {
    const answers: Record<string, string> = { [OHMS_FORMULA_ANSWER_ID]: 'ohm' };
    for (const group of OHMS_CONCLUSION_GROUPS)
        for (const s of group.statements) answers[s.id] = s.correct;
    return answers;
};

/** Record trial and Confirm: the confirmed row, or null when Record was refused. */
function measure(sim: OhmsLawSimulation): OhmsLawTrialPoint | null {
    if (!sim.recordCurrentPoint()) return null;
    return sim.confirmProvisional();
}

/** Drive a Guided simulation to the start of the given step (1–6). */
function toStep(sim: OhmsLawSimulation, step: number) {
    if (step >= 2) {
        sim.autoWire();
        expect(sim.advanceStep().ok).toBe(true);
    }
    if (step >= 3) {
        sim.setSwitch(true);
        expect(sim.advanceStep().ok).toBe(true);
    }
    if (step >= 4) {
        for (const v of TARGET_VOLTAGE_POINTS) {
            sim.setVoltageSupply(v);
            expect(measure(sim)).not.toBeNull();
        }
        expect(sim.advanceStep().ok).toBe(true);
    }
    if (step >= 5) {
        sim.setSwitch(false);
        sim.setVoltageSupply(0);
        expect(sim.setConductor('Y').ok).toBe(true);
        expect(sim.advanceStep().ok).toBe(true);
    }
    if (step >= 6) {
        sim.setSwitch(true);
        for (const v of TARGET_VOLTAGE_POINTS) {
            sim.setVoltageSupply(v);
            expect(measure(sim)).not.toBeNull();
        }
        expect(sim.advanceStep().ok).toBe(true);
        sim.setSwitch(false);
    }
    expect(sim.getSnapshot().guidedStep).toBe(step);
}

const point = (
    conductor: 'X' | 'Y',
    targetVoltageV: number,
    measuredVoltageV: number,
    measuredCurrentA: number,
    trialIndex = 1,
): OhmsLawTrialPoint => ({
    trialIndex,
    mode: 'guided',
    conductor,
    targetVoltageV,
    measuredVoltageV,
    measuredCurrentA,
    measuredCurrentMA: measuredCurrentA * 1000,
    calculatedResistanceOhm: measuredCurrentA > 0 ? measuredVoltageV / measuredCurrentA : null,
    realisticMeters: false,
    timestamp: 0,
});

const idealSeries = (conductor: 'X' | 'Y', r: number, scale = 1) =>
    TARGET_VOLTAGE_POINTS.map((v, i) => point(conductor, v, v, (v / r) * scale, i + 1));

describe("Ohm's Law Guided gating (UC03.2.2)", () => {
    it('cannot skip a step: Next is refused until the step is complete', () => {
        const sim = new OhmsLawSimulation();
        const refused = sim.advanceStep();
        expect(refused.ok).toBe(false);
        expect(sim.getSnapshot().guidedStep).toBe(1);
        expect(sim.getSnapshot().notice?.code).toBe('STEP_INCOMPLETE');
        expect(sim.getSnapshot().stepRequirement).toBe('FIX_CIRCUIT');
    });

    it('step 1 also requires the source at 0 V', () => {
        const sim = new OhmsLawSimulation();
        sim.autoWire();
        sim.setVoltageSupply(4);
        expect(sim.getSnapshot().stepRequirement).toBe('SOURCE_TO_ZERO');
        expect(sim.advanceStep().ok).toBe(false);
        sim.setVoltageSupply(0);
        expect(sim.advanceStep().ok).toBe(true);
    });

    it('keeps switch K open in steps 1, 4 and 6 even for a valid circuit', () => {
        const sim = new OhmsLawSimulation();
        sim.autoWire();
        const res = sim.setSwitch(true);
        expect(res.ok).toBe(false);
        expect(sim.getSnapshot().notice?.code).toBe('SWITCH_NOT_IN_THIS_STEP');
        expect(sim.getSnapshot().switchClosed).toBe(false);

        const four = new OhmsLawSimulation();
        toStep(four, 4);
        four.setSwitch(false);
        expect(four.setSwitch(true).ok).toBe(false);
    });

    it.each<[string, CircuitWire[], string]>([
        [
            'voltmeter missing',
            getStandardValidWires().filter((w) => !w.from.startsWith('volt')),
            'VOLTMETER_NOT_PARALLEL',
        ],
        [
            'voltmeter reversed',
            getStandardValidWires().map((w) =>
                w.from === 'volt_pos'
                    ? { ...w, from: 'volt_neg' as const }
                    : w.from === 'volt_neg'
                      ? { ...w, from: 'volt_pos' as const }
                      : w,
            ),
            'VOLTMETER_REVERSED',
        ],
        [
            'jumper across the conductor',
            [...getStandardValidWires(), { id: 'j', from: 'res_in', to: 'res_out', color: 'blue' }],
            'BYPASS',
        ],
        [
            'ammeter left out of the loop',
            getStandardValidWires().filter((w) => w.id !== 'w3'),
            'INCOMPLETE',
        ],
    ])('refuses to close K with %s', (_name, wires, issue) => {
        const sim = new OhmsLawSimulation();
        for (const w of wires) sim.addWire(w.from, w.to, w.color);
        const snap = sim.getSnapshot();
        expect(snap.readiness.ready).toBe(false);
        expect(snap.readiness.issue).toBe(issue);
        expect(snap.stepCompleted).toBe(false);
        expect(sim.setSwitch(true).ok).toBe(false);
        expect(sim.getSnapshot().notice?.issue).toBe(issue);
    });

    it('records only the next planned setting, in order, five per conductor', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 3);
        sim.setVoltageSupply(3.4);
        expect(sim.recordCurrentPoint()).toBeNull();
        expect(sim.getSnapshot().notice).toMatchObject({
            code: 'WRONG_VOLTAGE',
            targetVoltageV: 2,
        });
        sim.setVoltageSupply(4);
        expect(sim.recordCurrentPoint()).toBeNull(); // 2 V comes first
        sim.setVoltageSupply(2);
        expect(measure(sim)).not.toBeNull();
        expect(sim.recordCurrentPoint()).toBeNull(); // duplicate 2 V does not count
        expect(sim.getSnapshot().nextTargetVoltageV).toBe(4);
        for (const v of TARGET_VOLTAGE_POINTS.slice(1)) {
            sim.setVoltageSupply(v);
            expect(measure(sim)).not.toBeNull();
        }
        sim.setVoltageSupply(10);
        expect(sim.recordCurrentPoint()).toBeNull();
        expect(sim.getSnapshot().recordBlock?.code).toBe('SERIES_COMPLETE');
        expect(sim.getSnapshot().guidedPoints).toHaveLength(5);
    });

    it('stores exactly the solver readings at the moment of recording', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 3);
        sim.setVoltageSupply(2);
        const live = sim.getSnapshot().analysis;
        const p = measure(sim)!;
        expect(p.measuredVoltageV).toBe(live.voltageV);
        expect(p.measuredCurrentA).toBe(live.currentA);
        expect(p.measuredCurrentMA).toBe(live.currentMA);
        expect(p.conductor).toBe('X');
        expect(p.mode).toBe('guided');
        expect(Object.isFrozen(p)).toBe(true);
    });

    it('refuses recording outside steps 3 and 5', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 2);
        sim.setSwitch(true);
        sim.setVoltageSupply(2);
        expect(sim.recordCurrentPoint()).toBeNull();
        expect(sim.getSnapshot().notice?.code).toBe('RECORD_NOT_IN_THIS_STEP');
    });

    it('changes conductor only with K open, 0 V and in step 4', () => {
        const sim = new OhmsLawSimulation();
        sim.autoWire();
        expect(sim.setConductor('Y').ok).toBe(false); // step 1 uses X
        expect(sim.getSnapshot().notice).toMatchObject({
            code: 'CONDUCTOR_LOCKED',
            conductor: 'X',
        });

        const four = new OhmsLawSimulation();
        toStep(four, 4);
        expect(four.setConductor('Y').ok).toBe(false);
        expect(four.getSnapshot().notice?.code).toBe('SWITCH_MUST_BE_OPEN');
        four.setSwitch(false);
        expect(four.setConductor('Y').ok).toBe(false);
        expect(four.getSnapshot().notice?.code).toBe('SOURCE_MUST_BE_ZERO');
        four.setVoltageSupply(0);
        expect(four.setConductor('Y').ok).toBe(true);
        expect(four.setConductor('X').ok).toBe(false); // cannot go back to X
    });

    it('refuses rewiring while K is closed', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 3);
        expect(sim.clearWires().ok).toBe(false);
        expect(sim.getSnapshot().wires).toHaveLength(6);
        expect(sim.removeWire('w1').ok).toBe(false);
    });

    it('Record creates a provisional row that counts only after Confirm', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 3);
        sim.setVoltageSupply(2);
        const provisional = sim.recordCurrentPoint()!;
        let snap = sim.getSnapshot();
        expect(snap.provisionalPoint).toBe(provisional);
        expect(snap.guidedPoints).toHaveLength(0); // not in the series, graph or assessment
        expect(snap.nextTargetVoltageV).toBe(2); // progress advances only after Confirm
        expect(snap.recordBlock?.code).toBe('PROVISIONAL_PENDING');

        const confirmed = sim.confirmProvisional()!;
        snap = sim.getSnapshot();
        expect(snap.provisionalPoint).toBeNull();
        expect(snap.guidedPoints).toEqual([confirmed]);
        expect(confirmed.measuredCurrentA).toBe(provisional.measuredCurrentA);
        expect(Object.isFrozen(confirmed)).toBe(true);
        expect(snap.nextTargetVoltageV).toBe(4);
        expect(sim.confirmProvisional()).toBeNull();
        expect(sim.getSnapshot().notice?.code).toBe('NO_PROVISIONAL');
    });

    it('Measure again discards only the provisional row and keeps confirmed rows', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 5);
        sim.setSwitch(true);
        expect(sim.measureAgain().ok).toBe(false); // nothing provisional yet
        sim.setVoltageSupply(2);
        const first = measure(sim)!;
        sim.setVoltageSupply(4);
        sim.recordCurrentPoint();
        expect(sim.measureAgain().ok).toBe(true);
        const snap = sim.getSnapshot();
        expect(snap.provisionalPoint).toBeNull();
        expect(snap.guidedPoints.filter((p) => p.conductor === 'X')).toHaveLength(5);
        expect(snap.guidedPoints.filter((p) => p.conductor === 'Y')).toEqual([first]);
        expect(snap.nextTargetVoltageV).toBe(4);
        expect(measure(sim)).not.toBeNull(); // the same setting can be measured again
    });

    it('locks the source, conductor, switch, wiring, meters and Next step while provisional (AF8)', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 3);
        sim.setVoltageSupply(2);
        sim.recordCurrentPoint();
        const before = sim.getSnapshot();
        const attempts = [
            () => sim.setVoltageSupply(4),
            () => sim.setSwitch(false),
            () => sim.toggleRealisticMeters(),
            () => sim.clearWires(),
            () => sim.autoWire(),
            () => sim.removeWire('w1'),
            () => sim.advanceStep(),
        ];
        for (const attempt of attempts) {
            expect(attempt().ok).toBe(false);
            expect(sim.getSnapshot().notice?.code).toBe('PROVISIONAL_PENDING');
        }
        expect(sim.addWire('res_in', 'res_out')).toBe(false);
        expect(sim.recordCurrentPoint()).toBeNull();
        const after = sim.getSnapshot();
        expect(after.voltageSupplyV).toBe(before.voltageSupplyV);
        expect(after.switchClosed).toBe(true);
        expect(after.realisticMeters).toBe(before.realisticMeters);
        expect(after.wires).toEqual(before.wires);
        expect(after.provisionalPoint).toBe(before.provisionalPoint);
        expect(after.guidedStep).toBe(3);
    });

    it('step 6 completes only after K is opened', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 6);
        expect(sim.getSnapshot().stepCompleted).toBe(true);
    });

    it('restart returns to step 1 with an unwired bench and no rows', () => {
        const sim = new OhmsLawSimulation();
        toStep(sim, 4);
        sim.resetExperiment();
        const snap = sim.getSnapshot();
        expect(snap.guidedStep).toBe(1);
        expect(snap.wires).toHaveLength(0);
        expect(snap.guidedPoints).toHaveLength(0);
        expect(snap.conductor).toBe('X');
    });
});

describe("Ohm's Law results (UC03.2.4)", () => {
    it('U/I is undefined at I = 0 and never 0 Ω', () => {
        expect(resistanceRatio(point('X', 0, 0, 0))).toBeNull();
        expect(resistanceRatio(point('X', 2, 2, 0.1))).toBeCloseTo(20, 12);
    });

    it('fits R through the origin as ΣUI/ΣI²', () => {
        const pts = [point('X', 2, 2, 0.1), point('X', 4, 4, 0.19), point('X', 6, 6, 0.31)];
        const expected = (2 * 0.1 + 4 * 0.19 + 6 * 0.31) / (0.1 ** 2 + 0.19 ** 2 + 0.31 ** 2);
        expect(fittedResistance(pts)).toBeCloseTo(expected, 12);
        expect(fittedResistance([point('X', 0, 0, 0)])).toBeNull();
    });

    it('passes ideal series and the realistic-meter readings within 5%', () => {
        const ideal = evaluateSeries([...idealSeries('X', 20), ...idealSeries('Y', 100)], 'X');
        expect(ideal.complete).toBe(true);
        expect(ideal.fitOhm).toBeCloseTo(20, 9);
        expect(ideal.passed).toBe(true);

        const sim = new OhmsLawSimulation();
        toStep(sim, 6);
        const pts = sim.getSnapshot().guidedPoints;
        const x = evaluateSeries(pts, 'X');
        const y = evaluateSeries(pts, 'Y');
        expect(x.passed && y.passed).toBe(true);
        expect(x.fitDeviationPercent!).toBeLessThan(0.1);
        expect(y.fitDeviationPercent!).toBeLessThan(0.1);
    });

    it('fails a series 6% away from the nominal resistance and an incomplete series', () => {
        const off = evaluateSeries(idealSeries('X', 20, 1 / 1.06), 'X');
        expect(off.fitDeviationPercent!).toBeCloseTo(6, 6);
        expect(off.passed).toBe(false);
        const short = evaluateSeries(idealSeries('X', 20).slice(0, 4), 'X');
        expect(short.complete).toBe(false);
        expect(short.passed).toBe(false);
    });

    it('requires every conclusion and the correct key', () => {
        expect(missingOhmsConclusionAnswers({})).toBe(
            OHMS_CONCLUSION_GROUPS.flatMap((g) => g.statements).length + 1,
        );
        const pts = [...idealSeries('X', 20), ...idealSeries('Y', 100)];
        expect(assessOhmsGuidedAttempt(pts, correctAnswers()).passed).toBe(true);

        const wrong = { ...correctAnswers(), 'slope.steeper-larger': 'true' };
        const result = assessOhmsGuidedAttempt(pts, wrong);
        expect(result.passed).toBe(false);
        expect(result.measurementsPassed).toBe(true);
        expect(result.conclusions.find((c) => c.id === 'slope')?.passed).toBe(false);
        expect(result.conclusions.find((c) => c.id === 'limits')?.passed).toBe(true);
    });

    it('never invents a pass for missing work', () => {
        expect(() => assessOhmsGuidedAttempt(idealSeries('X', 20), correctAnswers())).toThrow();
        const pts = [...idealSeries('X', 20), ...idealSeries('Y', 100)];
        expect(() => assessOhmsGuidedAttempt(pts, {})).toThrow();
    });
});

describe("Ohm's Law session store", () => {
    beforeEach(() => {
        window.sessionStorage.clear();
        useWorksheetStore.setState({ unlockedExperiments: {}, openLabUnlocked: false });
        resetOhmsLawSession();
    });

    it('unlocks only Ohm Open Lab after a passing assessment and freezes the readings', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 6);
        const store = useOhmsLawStore.getState();
        for (const [id, value] of Object.entries(correctAnswers())) store.answer(id, value);
        const result = useOhmsLawStore.getState().submit();
        expect(result.passed).toBe(true);
        expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(true);
        expect(useWorksheetStore.getState().isExperimentUnlocked('simple-pendulum')).toBe(false);
        expect(sim.getSnapshot().guidedLocked).toBe(true);
        sim.setSwitch(true);
        expect(sim.recordCurrentPoint()).toBeNull();
        expect(sim.getSnapshot().recordBlock?.code).toBe('ALREADY_ASSESSED');

        // A passed attempt is final: answers cannot change it.
        useOhmsLawStore.getState().answer('limits.lamp', 'true');
        expect(useOhmsLawStore.getState().assessment?.passed).toBe(true);
    });

    it('lets incorrect conclusions be reviewed and resubmitted without unlocking', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 6);
        const store = useOhmsLawStore.getState();
        for (const [id, value] of Object.entries({ ...correctAnswers(), 'limits.lamp': 'true' }))
            store.answer(id, value);
        expect(useOhmsLawStore.getState().submit().passed).toBe(false);
        expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(false);

        useOhmsLawStore.getState().answer('limits.lamp', 'false');
        expect(useOhmsLawStore.getState().assessment).toBeNull();
        expect(useOhmsLawStore.getState().submit().passed).toBe(true);
        expect(useOhmsLawStore.getState().submissions).toBe(2);
        expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(true);
    });
});

/** Simulate F5 in the same tab: drop the in-memory session, keep sessionStorage. */
function reload(): OhmsLawSimulation {
    resetOhmsLawSession({ keepStorage: true });
    return getOhmsLawSimulation();
}

describe("Ohm's Law session persistence (section 5, point 6)", () => {
    beforeEach(() => {
        window.sessionStorage.clear();
        useWorksheetStore.setState({ unlockedExperiments: {}, openLabUnlocked: false });
        resetOhmsLawSession();
    });

    it('restores confirmed rows and progress after a reload, but not a provisional reading', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 4);
        sim.setSwitch(false);
        sim.setVoltageSupply(0);
        sim.setConductor('Y');
        sim.advanceStep();
        sim.setSwitch(true);
        sim.setVoltageSupply(2);
        const confirmedY = measure(sim)!;
        sim.setVoltageSupply(4);
        sim.recordCurrentPoint(); // provisional, must not survive the reload
        const confirmed = sim.getSnapshot().guidedPoints;

        const restored = reload().getSnapshot();
        expect(restored.guidedStep).toBe(5);
        expect(restored.guidedPoints).toEqual(confirmed);
        expect(restored.guidedPoints.at(-1)).toEqual(confirmedY);
        expect(restored.provisionalPoint).toBeNull();
        expect(restored.nextTargetVoltageV).toBe(4);
        // The bench restarts safe.
        expect(restored.switchClosed).toBe(false);
        expect(restored.voltageSupplyV).toBe(0);
        expect(restored.conductor).toBe('Y');
        expect(restored.wires).toHaveLength(6);
    });

    it('restores the conclusion answers and a failed submission for resubmission', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 6);
        const store = useOhmsLawStore.getState();
        for (const [id, value] of Object.entries({ ...correctAnswers(), 'limits.lamp': 'true' }))
            store.answer(id, value);
        expect(useOhmsLawStore.getState().submit().passed).toBe(false);

        reload();
        const after = useOhmsLawStore.getState();
        expect(after.answers['limits.lamp']).toBe('true');
        expect(after.assessment?.passed).toBe(false);
        expect(after.submissions).toBe(1);
        expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(false);
    });

    it('keeps a passed attempt frozen after a reload', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 6);
        const store = useOhmsLawStore.getState();
        for (const [id, value] of Object.entries(correctAnswers())) store.answer(id, value);
        expect(useOhmsLawStore.getState().submit().passed).toBe(true);

        const restored = reload();
        expect(restored.getSnapshot().guidedLocked).toBe(true);
        expect(useOhmsLawStore.getState().assessment?.passed).toBe(true);
    });

    it('restart clears only the Guided attempt; Open Lab rows and the unlock stay', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 6);
        const store = useOhmsLawStore.getState();
        for (const [id, value] of Object.entries(correctAnswers())) store.answer(id, value);
        store.submit();
        sim.setMode('open');
        sim.setSwitch(true);
        sim.setVoltageSupply(3);
        expect(measure(sim)).not.toBeNull();

        useOhmsLawStore.getState().restartGuided();
        const restored = reload().getSnapshot();
        expect(restored.guidedPoints).toHaveLength(0);
        expect(restored.guidedStep).toBe(1);
        expect(restored.guidedLocked).toBe(false);
        expect(restored.openPoints).toHaveLength(1);
        expect(useOhmsLawStore.getState().answers).toEqual({});
        expect(useOhmsLawStore.getState().assessment).toBeNull();
        expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(true);
    });

    it('closing the tab (cleared storage) starts a fresh attempt', () => {
        toStep(getOhmsLawSimulation(), 4);
        window.sessionStorage.clear();
        const snap = reload().getSnapshot();
        expect(snap.guidedStep).toBe(1);
        expect(snap.guidedPoints).toHaveLength(0);
    });

    it('rejects tampered or inconsistent stored data instead of inventing progress', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 4);
        const valid = sim.exportSession();
        expect(parseOhmsLawSession(JSON.parse(JSON.stringify(valid)))).not.toBeNull();

        const xRows = valid.guidedPoints;
        const tampered: unknown[] = [
            { ...valid, version: 2 },
            { ...valid, guidedStep: 6 }, // step ahead of the confirmed rows
            { ...valid, guidedLocked: true }, // lock without both series
            { ...valid, guidedPoints: [...xRows, xRows[0]] }, // sixth X row
            { ...valid, guidedPoints: [xRows[1], xRows[0], ...xRows.slice(2)] }, // out of order
            { ...valid, guidedPoints: [{ ...xRows[0], targetVoltageV: 2.2 }, ...xRows.slice(1)] }, // off plan
            { ...valid, guidedPoints: [{ ...xRows[0], measuredCurrentA: 0 }, ...xRows.slice(1)] }, // zero current
            { ...valid, wires: [{ id: 'w', from: 'nowhere', to: 'sw_in', color: 'red' }] },
            'not an object',
        ];
        for (const data of tampered) expect(parseOhmsLawSession(data)).toBeNull();

        // A tampered stored session is discarded as a whole on reload.
        window.sessionStorage.setItem(
            OHMS_SESSION_STORAGE_KEY,
            JSON.stringify({ sim: { ...valid, guidedStep: 6 }, answers: {}, submitted: false }),
        );
        const snap = reload().getSnapshot();
        expect(snap.guidedStep).toBe(1);
        expect(snap.guidedPoints).toHaveLength(0);
        expect(window.sessionStorage.getItem(OHMS_SESSION_STORAGE_KEY)).not.toContain(
            '"guidedStep":6',
        );
    });

    it('rejects a stored pass that the recomputed assessment does not support', () => {
        const sim = getOhmsLawSimulation();
        toStep(sim, 6);
        sim.lockGuided(); // locked without a passing submission
        const snap = reload().getSnapshot();
        expect(snap.guidedLocked).toBe(false);
        expect(snap.guidedPoints).toHaveLength(0);
    });
});
