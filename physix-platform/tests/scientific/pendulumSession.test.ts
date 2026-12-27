import { beforeEach, describe, expect, it } from 'vitest';

import {
    CONCLUSION_GROUPS,
    degToRad,
    exportPendulumSession,
    GUIDED_TRIAL_PLAN,
    measuredPeriod,
    parsePendulumSession,
    PendulumSimulation,
    type PendulumTrialRecord,
} from '../../src/experiments/simple-pendulum';
import {
    PENDULUM_SESSION_STORAGE_KEY,
    reloadPendulumSessionForTest,
    useWorksheetStore,
} from '../../src/store/useWorksheetStore';

/**
 * Browser-session persistence of the Simple Pendulum (Use-Case Specification
 * v3.0, section 5 point 6, applied to every experiment). Reference intervals
 * use T = 2π√(l/g) with g = 9.8 m/s² and 10 oscillations, as in the Guided plan.
 */
const plan: PendulumTrialRecord[] = GUIDED_TRIAL_PLAN.map((target) => ({
    trial: target.trial,
    lengthM: target.lengthM,
    massKg: target.massKg,
    releaseAngleRad: degToRad(target.releaseAngleDeg),
    oscillationCount: 10,
    elapsedS: 20 * Math.PI * Math.sqrt(target.lengthM / 9.8),
}));
const correctAnswers = Object.fromEntries([
    ...CONCLUSION_GROUPS.flatMap((group) =>
        group.statements.map((item) => [item.id, item.correct]),
    ),
    ['formula', 'pendulum'],
]);
const session = (overrides: Record<string, unknown> = {}) => ({
    ...exportPendulumSession({
        guidedRecords: plan.slice(0, 3),
        openRecords: [],
        answers: {},
        submitted: false,
    }),
    ...overrides,
});

describe('parsePendulumSession (stored data is untrusted)', () => {
    it('accepts confirmed Guided records that follow the plan', () => {
        const data = parsePendulumSession(session());
        expect(data?.guidedRecords).toHaveLength(3);
        expect(data?.guidedRecords[2].trial).toBe(3);
        expect(Object.isFrozen(data?.guidedRecords[0])).toBe(true);
    });

    it.each([
        ['an unknown version', { version: 99 }],
        ['a record off the Guided plan', { guidedRecords: [{ ...plan[0], lengthM: 1.2 }] }],
        ['records out of order', { guidedRecords: [plan[1], plan[0]] }],
        ['a length outside 0.20–1.50 m', { openRecords: [{ ...plan[0], lengthM: 2 }] }],
        [
            'a release angle above 10°',
            { openRecords: [{ ...plan[0], releaseAngleRad: degToRad(25) }] },
        ],
        ['a zero stopwatch interval', { guidedRecords: [{ ...plan[0], elapsedS: 0 }] }],
        ['a Guided count other than ten', { guidedRecords: [{ ...plan[0], oscillationCount: 5 }] }],
        ['a non-numeric field', { guidedRecords: [{ ...plan[0], elapsedS: '14.2' }] }],
        ['more than six Guided records', { guidedRecords: [...plan, { ...plan[0], trial: 7 }] }],
        ['submitted with fewer than six trials', { submitted: true }],
        ['an oversized answer', { answers: { formula: 'x'.repeat(65) } }],
    ])('rejects %s as a whole', (_label, overrides) => {
        expect(parsePendulumSession(session(overrides))).toBeNull();
    });

    it('accepts a release on either side of the vertical (|θ₀| within 1°–10°)', () => {
        const left = { ...plan[0], releaseAngleRad: -degToRad(10) };
        expect(parsePendulumSession(session({ guidedRecords: [left] }))).not.toBeNull();
    });
});

describe('useWorksheetStore session persistence', () => {
    beforeEach(() => {
        window.sessionStorage.clear();
        useWorksheetStore.getState().restart('guided');
        useWorksheetStore.getState().restart('open');
        window.sessionStorage.clear();
        reloadPendulumSessionForTest();
    });

    it('restores confirmed trials after a reload but never a provisional reading', () => {
        const sim = new PendulumSimulation(GUIDED_TRIAL_PLAN[0]);
        sim.arm();
        sim.setDragAngle(degToRad(10));
        sim.release();
        sim.startTimer();
        sim.advance(1.5);
        sim.stopTimer();
        expect(sim.getSnapshot().status).toBe('frozen');
        useWorksheetStore.getState().confirmReading(sim.getSnapshot(), 'guided');

        // A second reading stays provisional: it is never confirmed.
        const stored = JSON.parse(window.sessionStorage.getItem(PENDULUM_SESSION_STORAGE_KEY)!);
        expect(stored.guidedRecords).toHaveLength(1);

        useWorksheetStore.setState({ guidedRecords: [] }); // simulate losing memory
        window.sessionStorage.setItem(PENDULUM_SESSION_STORAGE_KEY, JSON.stringify(stored));
        expect(reloadPendulumSessionForTest()).toBe(true);
        const restored = useWorksheetStore.getState().guidedRecords;
        expect(restored).toHaveLength(1);
        expect(restored[0].elapsedS).toBeCloseTo(sim.getSnapshot().stopwatch.readingS, 9);
        expect(useWorksheetStore.getState().pendingReading).toBe(false);
    });

    it('restart clears the stored attempt', () => {
        window.sessionStorage.setItem(PENDULUM_SESSION_STORAGE_KEY, JSON.stringify(session()));
        reloadPendulumSessionForTest();
        expect(useWorksheetStore.getState().guidedRecords).toHaveLength(3);
        useWorksheetStore.getState().restart('guided');
        expect(
            JSON.parse(window.sessionStorage.getItem(PENDULUM_SESSION_STORAGE_KEY)!).guidedRecords,
        ).toEqual([]);
        reloadPendulumSessionForTest();
        expect(useWorksheetStore.getState().guidedRecords).toHaveLength(0);
    });

    it('preserves each selected Open Lab count and reading across reloads', () => {
        useWorksheetStore.getState().unlockExperiment('simple-pendulum');
        const sim = new PendulumSimulation(GUIDED_TRIAL_PLAN[0]);
        sim.arm();
        sim.setDragAngle(degToRad(10));
        sim.release();
        sim.startTimer();
        sim.advance(1.5);
        sim.stopTimer();
        const frozen = sim.getSnapshot();
        for (const count of [5, 20]) {
            useWorksheetStore.getState().confirmReading(frozen, 'open', count);
        }
        for (const invalidCount of [0, -1, 2.5, NaN, Infinity]) {
            expect(() =>
                useWorksheetStore.getState().confirmReading(frozen, 'open', invalidCount),
            ).toThrow('positive whole number');
        }
        const stored = window.sessionStorage.getItem(PENDULUM_SESSION_STORAGE_KEY)!;
        useWorksheetStore.setState({ openRecords: [] });
        window.sessionStorage.setItem(PENDULUM_SESSION_STORAGE_KEY, stored);
        expect(reloadPendulumSessionForTest()).toBe(true);
        const records = useWorksheetStore.getState().openRecords;
        expect(records.map((record) => record.oscillationCount)).toEqual([5, 20]);
        expect(records.map((record) => record.elapsedS)).toEqual([
            frozen.stopwatch.readingS,
            frozen.stopwatch.readingS,
        ]);
        expect(measuredPeriod(records[0].elapsedS, records[0].oscillationCount)).toBeCloseTo(
            4 * measuredPeriod(records[1].elapsedS, records[1].oscillationCount),
        );
    });

    it.each([false, true])('P24 rejects repeated 10° after reload, prior unlock: %s', (earned) => {
        if (earned) {
            useWorksheetStore.setState({ guidedRecords: plan, answers: correctAnswers });
            useWorksheetStore.getState().submit();
            expect(useWorksheetStore.getState().assessment?.passed).toBe(true);
            useWorksheetStore.getState().restart('guided');
        }
        const repeated = plan.map((row) =>
            row.trial === 6 ? { ...row, releaseAngleRad: degToRad(10) } : row,
        );
        useWorksheetStore.setState({ guidedRecords: repeated, answers: correctAnswers });
        useWorksheetStore.getState().submit();
        expect(useWorksheetStore.getState().assessment?.passed).toBe(false);
        expect(useWorksheetStore.getState().openLabUnlocked).toBe(earned);
        expect(reloadPendulumSessionForTest()).toBe(true);
        const restored = useWorksheetStore.getState();
        expect(restored.assessment?.passed).toBe(false);
        expect(restored.guidedRecords).toEqual(repeated);
        expect(restored.isExperimentUnlocked('simple-pendulum')).toBe(earned);
    });

    it('recomputes a submitted assessment instead of trusting it', () => {
        window.sessionStorage.setItem(
            'physix_unlocked_experiments',
            JSON.stringify({ 'simple-pendulum': true }),
        );
        window.sessionStorage.setItem(
            PENDULUM_SESSION_STORAGE_KEY,
            JSON.stringify(
                session({ guidedRecords: plan, answers: correctAnswers, submitted: true }),
            ),
        );
        expect(reloadPendulumSessionForTest()).toBe(true);
        expect(useWorksheetStore.getState().assessment?.passed).toBe(true);
    });

    it('discards a passing session whose Open Lab unlock is missing, and Open Lab rows without an unlock', () => {
        window.sessionStorage.setItem(
            PENDULUM_SESSION_STORAGE_KEY,
            JSON.stringify(
                session({ guidedRecords: plan, answers: correctAnswers, submitted: true }),
            ),
        );
        expect(reloadPendulumSessionForTest()).toBe(false);
        expect(useWorksheetStore.getState().guidedRecords).toHaveLength(0);
        expect(useWorksheetStore.getState().assessment).toBeNull();

        window.sessionStorage.setItem(
            PENDULUM_SESSION_STORAGE_KEY,
            JSON.stringify(session({ openRecords: [plan[0]] })),
        );
        expect(reloadPendulumSessionForTest()).toBe(true);
        expect(useWorksheetStore.getState().openRecords).toHaveLength(0);
    });

    it('ignores a malformed stored value', () => {
        window.sessionStorage.setItem(PENDULUM_SESSION_STORAGE_KEY, '{not json');
        expect(reloadPendulumSessionForTest()).toBe(false);
        expect(useWorksheetStore.getState().guidedRecords).toHaveLength(0);
    });
});
