import { beforeEach, describe, expect, it } from 'vitest';

import {
    assessGuidedAttempt,
    CONCLUSION_GROUPS,
    confirmFrozenTrial,
    degToRad,
    GUIDED_TRIAL_PLAN,
    missingConclusionAnswers,
    PendulumSimulation,
    type PendulumTrialRecord,
} from '../../src/experiments/simple-pendulum';
import { createPendulumReport } from '../../src/services/pdfReportService';
import { useWorksheetStore } from '../../src/store/useWorksheetStore';

// Independent reference equation, g = 9.8 m/s²; all manual intervals are 10T.
const records: readonly PendulumTrialRecord[] = GUIDED_TRIAL_PLAN.map((target) => ({
    trial: target.trial,
    lengthM: target.lengthM,
    massKg: target.massKg,
    releaseAngleRad: degToRad(target.releaseAngleDeg),
    oscillationCount: 10,
    elapsedS: 20 * Math.PI * Math.sqrt(target.lengthM / 9.8),
}));
const answers = Object.fromEntries([
    ...CONCLUSION_GROUPS.flatMap((group) =>
        group.statements.map((item) => [item.id, item.correct]),
    ),
    ['formula', 'pendulum'],
]);
beforeEach(() =>
    useWorksheetStore.setState({
        guidedRecords: [],
        openRecords: [],
        answers: {},
        assessment: null,
        openLabUnlocked: false,
        interactionLocked: false,
        pendingReading: false,
    }),
);

describe('Pendulum Guided attempt and immutable worksheet', () => {
    it('requires complete observations and explicit conclusion answers', () => {
        expect(missingConclusionAnswers({})).toBe(7);
        expect(() => assessGuidedAttempt(records.slice(0, 5), answers)).toThrow('six');
        expect(() => assessGuidedAttempt(records, {})).toThrow('conclusion');
        expect(assessGuidedAttempt(records, answers).passed).toBe(true);
    });
    it.each([
        [1, 5, false],
        [5, 5, false],
        [6, 10, false],
        [6, -10, false],
        [6, -5, true],
        [6, 4.75, true],
        [6, 5.25, true],
        [6, 5.26, false],
        [6, 4.74, false],
    ] as const)(
        'checks trial %i at %f degrees independently of period accuracy',
        (trial, angle, ok) => {
            const attempt = records.map((row) =>
                row.trial === trial ? { ...row, releaseAngleRad: degToRad(angle) } : row,
            );
            const result = assessGuidedAttempt(attempt, answers);
            expect(result.measurements.pairs.every((pair) => pair.passed)).toBe(true);
            expect(result.measurements.trials[trial - 1].angleOk).toBe(ok);
            expect(result.passed).toBe(ok);
        },
    );
    it('checks each pair independently even when every individual deviation passes', () => {
        const inconsistent = records.map((record, i) => ({
            ...record,
            elapsedS: record.elapsedS * (i === 2 ? 0.96 : i === 3 ? 1.04 : 1),
        }));
        const result = assessGuidedAttempt(inconsistent, answers);
        expect(result.measurements.trials.every((trial) => trial.passed)).toBe(true);
        expect(result.measurements.pairs[1].passed).toBe(false);
        expect(result.passed).toBe(false);
    });
    it.each(['length.sqrt', 'mass.independent', 'angle.small', 'formula'])(
        'fails if conclusion %s is wrong',
        (id) => {
            expect(
                assessGuidedAttempt(records, {
                    ...answers,
                    [id]: id === 'formula' ? 'inverse' : 'false',
                }).passed,
            ).toBe(false);
        },
    );
    it('does not start the clock on release; confirms only the manually timed interval', () => {
        const sim = new PendulumSimulation({ lengthM: 0.5, massKg: 0.1 });
        expect(() => confirmFrozenTrial([], sim.getSnapshot(), 'guided')).toThrow('Stop');
        sim.arm();
        sim.setDragAngle(degToRad(10));
        sim.release();
        for (let i = 0; i < 30; i++) sim.advance(1 / 60);
        expect(sim.getSnapshot().stopwatch.readingS).toBe(0);
        sim.startTimer();
        for (let i = 0; i < 120; i++) sim.advance(1 / 60);
        sim.stopTimer();
        const confirmed = confirmFrozenTrial([], sim.getSnapshot(), 'guided');
        expect(confirmed[0].elapsedS).toBeCloseTo(2, 3);
        expect(Object.isFrozen(confirmed[0])).toBe(true);
        sim.resetTrial();
        expect(confirmed).toHaveLength(1);
        expect(confirmed[0].elapsedS).toBeCloseTo(2, 3);
    });
    it('only unlocks after success; restart keeps unlock and separate Open records', () => {
        const store = useWorksheetStore;
        store.setState({ guidedRecords: records, answers: { ...answers, formula: 'inverse' } });
        store.getState().submit();
        expect(store.getState().openLabUnlocked).toBe(false);
        store.getState().answer('formula', 'pendulum');
        expect(store.getState().answers.formula).toBe('inverse');
        store.getState().restart('guided');
        store.setState({ guidedRecords: records, answers });
        store.getState().submit();
        expect(store.getState().openLabUnlocked).toBe(true);
        store.setState({ openRecords: records.slice(0, 1) });
        store.getState().restart('guided');
        expect(store.getState().openLabUnlocked).toBe(true);
        expect(store.getState().openRecords).toHaveLength(1);
        expect(store.getState().guidedRecords).toHaveLength(0);
    });
    it('rejects unsupported or incomplete trial plans', () => {
        expect(() =>
            assessGuidedAttempt(
                records.map((record, i) => (i === 0 ? { ...record, lengthM: 0.7 } : record)),
                answers,
            ),
        ).toThrow('plan');
        expect(() =>
            assessGuidedAttempt(
                records.map((record, i) => (i === 0 ? { ...record, oscillationCount: 1 } : record)),
                answers,
            ),
        ).toThrow('plan');
    });
    it('writes a complete PDF with selected measurements and attempt-level assessment', async () => {
        const blob = createPendulumReport(records, 'guided', assessGuidedAttempt(records, answers));
        const pdf = await blob.text();
        expect(blob.type).toBe('application/pdf');
        expect(pdf.startsWith('%PDF-1.4')).toBe(true);
        expect(pdf).toContain('Attempt: PASSED');
        expect(pdf).toContain('Trials 5-6');
        expect(pdf.endsWith('%%EOF')).toBe(true);
    });
});
