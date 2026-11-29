/**
 * Task 3 (Sprint 4): record, keep and review confirmed trials.
 *
 * Covers the lifecycle of one reading for both experiments: provisional →
 * confirmed snapshot, persistence in sessionStorage with the SAD 4.5 layout,
 * restoration after a reload (F5) in the same tab, rejection of corrupted or
 * tampered data, and table / graph / comparison reading the same rows.
 *
 * A reload is simulated with `vi.resetModules()` followed by a fresh import of
 * the stores: memory is gone, sessionStorage is kept, exactly as in a browser.
 */
import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
    degToRad,
    GUIDED_TRIAL_PLAN,
    measuredPeriod,
    type PendulumTrialRecord,
} from '../../src/experiments/simple-pendulum';

type WorksheetModule = typeof import('../../src/store/useWorksheetStore');
type OhmsStoreModule = typeof import('../../src/store/useOhmsLawStore');

async function loadStores(): Promise<{ ws: WorksheetModule; ohm: OhmsStoreModule }> {
    const ws = await import('../../src/store/useWorksheetStore');
    const ohm = await import('../../src/store/useOhmsLawStore');
    return { ws, ohm };
}

/** Drop every module (memory) but keep sessionStorage, like pressing F5. */
async function reload() {
    vi.resetModules();
    return loadStores();
}

const pendulumRecord = (i: number, scale = 1): PendulumTrialRecord => {
    const t = GUIDED_TRIAL_PLAN[i];
    return Object.freeze({
        trial: i + 1,
        lengthM: t.lengthM,
        massKg: t.massKg,
        releaseAngleRad: degToRad(t.releaseAngleDeg),
        oscillationCount: 10,
        elapsedS: 20 * Math.PI * Math.sqrt(t.lengthM / 9.8) * scale,
    });
};

/** Wire, close K and move the Ohm Guided simulation to step 3 (measure X). */
function toMeasuringX(sim: ReturnType<OhmsStoreModule['getOhmsLawSimulation']>) {
    sim.autoWire();
    expect(sim.advanceStep().ok).toBe(true);
    sim.setSwitch(true);
    expect(sim.advanceStep().ok).toBe(true);
}

function recordAndConfirm(sim: ReturnType<OhmsStoreModule['getOhmsLawSimulation']>, volts: number) {
    expect(sim.setVoltageSupply(volts).ok).toBe(true);
    const p = sim.recordCurrentPoint();
    expect(p).not.toBeNull();
    expect(sim.confirmPendingPoint().ok).toBe(true);
    return p!;
}

beforeEach(() => {
    window.sessionStorage.clear();
    vi.resetModules();
});

describe('Session storage layout (SAD 4.5, Tier 2)', () => {
    it('writes WORKSHEET_SESSION and TRIAL_RECORDs with settings and readings in SI units', async () => {
        const { ws } = await loadStores();
        ws.useWorksheetStore.setState({ guidedRecords: [pendulumRecord(0)] });

        const session = JSON.parse(window.sessionStorage.getItem('physix_active_session')!);
        expect(session).toMatchObject({ schemaVersion: 1, openLabUnlocked: {} });
        expect(session.sessionId).toMatch(/^sess_/);

        const stored = JSON.parse(window.sessionStorage.getItem('physix_trials_simple-pendulum')!);
        expect(stored).toMatchObject({
            schemaVersion: 1,
            experimentId: 'simple-pendulum',
            sessionId: session.sessionId,
        });
        expect(stored.trials).toHaveLength(1);
        expect(stored.trials[0]).toMatchObject({
            trialNumber: 1,
            labMode: 'GUIDED',
            sessionId: session.sessionId,
            settings: { lengthM: 0.5, massKg: 0.1 },
            readings: { oscillationCount: 10 },
        });
        expect(stored.trials[0].readings.elapsedTimeS).toBe(pendulumRecord(0).elapsedS);
        expect(Number.isNaN(Date.parse(stored.trials[0].recordedAt))).toBe(false);
    });

    it('keeps the Open Lab unlock in the active session and reads the old key', async () => {
        window.sessionStorage.setItem(
            'physix_unlocked_experiments',
            JSON.stringify({ 'ohms-law': true }),
        );
        const { ws } = await loadStores();
        expect(ws.useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(true);
        ws.useWorksheetStore.getState().unlockExperiment('simple-pendulum');
        const { ws: after } = await reload();
        expect(after.useWorksheetStore.getState().openLabUnlocked).toBe(true);
        expect(after.useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(true);
    });
});

describe('Simple Pendulum: confirmed trials survive a reload', () => {
    it('restores two confirmed trials unchanged, with their settings at confirmation time', async () => {
        const { ws } = await loadStores();
        const two = [pendulumRecord(0), pendulumRecord(1, 1.01)];
        ws.useWorksheetStore.setState({ guidedRecords: two, answers: { formula: 'pendulum' } });

        const { ws: after } = await reload();
        const state = after.useWorksheetStore.getState();
        expect(state.guidedRecords).toEqual(two);
        expect(Object.isFrozen(state.guidedRecords[0])).toBe(true);
        expect(state.answers).toEqual({ formula: 'pendulum' });
        expect(state.assessment).toBeNull();
        expect(state.pendingReading).toBe(false);
    });

    it('restores a submitted attempt with the same assessment', async () => {
        const { ws } = await loadStores();
        const { CONCLUSION_GROUPS } = await import('../../src/experiments/simple-pendulum');
        const answers = Object.fromEntries([
            ...CONCLUSION_GROUPS.flatMap((g) => g.statements.map((s) => [s.id, s.correct])),
            ['formula', 'pendulum'],
        ]);
        ws.useWorksheetStore.setState({
            guidedRecords: GUIDED_TRIAL_PLAN.map((_, i) => pendulumRecord(i)),
            answers,
        });
        ws.useWorksheetStore.getState().submit();
        const before = ws.useWorksheetStore.getState().assessment;
        expect(before?.passed).toBe(true);

        const { ws: after } = await reload();
        expect(after.useWorksheetStore.getState().assessment).toEqual(before);
        expect(after.useWorksheetStore.getState().openLabUnlocked).toBe(true);
    });

    it('Restart clears the stored trials of that mode only', async () => {
        const { ws } = await loadStores();
        ws.useWorksheetStore.setState({
            guidedRecords: [pendulumRecord(0)],
            openRecords: [pendulumRecord(0)],
        });
        ws.useWorksheetStore.getState().restart('guided');
        const { ws: after } = await reload();
        expect(after.useWorksheetStore.getState().guidedRecords).toHaveLength(0);
        expect(after.useWorksheetStore.getState().openRecords).toHaveLength(1);
    });

    it('drops a tampered row and every row after it, keeping the valid ones', async () => {
        const { ws } = await loadStores();
        ws.useWorksheetStore.setState({
            guidedRecords: [pendulumRecord(0), pendulumRecord(1), pendulumRecord(2)],
        });
        const key = 'physix_trials_simple-pendulum';
        const stored = JSON.parse(window.sessionStorage.getItem(key)!);
        stored.trials[1].readings.elapsedTimeS = -3; // impossible stopwatch reading
        window.sessionStorage.setItem(key, JSON.stringify(stored));

        const { ws: after } = await reload();
        expect(after.useWorksheetStore.getState().guidedRecords).toEqual([pendulumRecord(0)]);
    });

    it('ignores corrupted JSON and another schema version without breaking the lab', async () => {
        window.sessionStorage.setItem('physix_trials_simple-pendulum', '{not json');
        window.sessionStorage.setItem(
            'physix_trials_ohms-law',
            JSON.stringify({ schemaVersion: 99, experimentId: 'ohms-law', trials: [] }),
        );
        const { ws, ohm } = await loadStores();
        expect(ws.useWorksheetStore.getState().guidedRecords).toEqual([]);
        expect(ohm.getOhmsLawSimulation().getSnapshot().guidedPoints).toEqual([]);
    });

    it('keeps working in memory when the storage quota is exceeded', async () => {
        const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
            throw new DOMException('full', 'QuotaExceededError');
        });
        try {
            const { ws } = await loadStores();
            expect(() =>
                ws.useWorksheetStore.setState({ guidedRecords: [pendulumRecord(0)] }),
            ).not.toThrow();
            expect(ws.useWorksheetStore.getState().guidedRecords).toHaveLength(1);
        } finally {
            spy.mockRestore();
        }
    });
});

describe("Ohm's law: provisional readings and reload", () => {
    it('demo script: two confirmed rows, change the source, reload, rows still show 2 V and 4 V', async () => {
        const { ohm } = await loadStores();
        const sim = ohm.getOhmsLawSimulation();
        toMeasuringX(sim);
        const p2 = recordAndConfirm(sim, 2);
        const p4 = recordAndConfirm(sim, 4);
        // A third reading is taken but not confirmed: it must not survive F5.
        sim.setVoltageSupply(6);
        expect(sim.recordCurrentPoint()).not.toBeNull();
        expect(sim.getSnapshot().pendingPoint).not.toBeNull();

        const { ohm: after } = await reload();
        const snap = after.getOhmsLawSimulation().getSnapshot();
        expect(snap.guidedPoints).toEqual([p2, p4]);
        expect(snap.guidedPoints.map((p) => p.targetVoltageV)).toEqual([2, 4]);
        expect(snap.pendingPoint).toBeNull();
        expect(snap.guidedStep).toBe(3);
        expect(snap.switchClosed).toBe(false);
        expect(snap.voltageSupplyV).toBe(0);
        expect(snap.readiness.ready).toBe(true);
        expect(snap.nextTargetVoltageV).toBe(6);
    });

    it('continues the Guided series after a reload', async () => {
        const { ohm } = await loadStores();
        const sim = ohm.getOhmsLawSimulation();
        toMeasuringX(sim);
        recordAndConfirm(sim, 2);

        const { ohm: after } = await reload();
        const again = after.getOhmsLawSimulation();
        expect(again.setSwitch(true).ok).toBe(true);
        recordAndConfirm(again, 4);
        expect(again.getSnapshot().guidedPoints.map((p) => p.trialIndex)).toEqual([1, 2]);
    });

    it('never restores a Guided step ahead of the recorded series', async () => {
        const { ohm } = await loadStores();
        const sim = ohm.getOhmsLawSimulation();
        toMeasuringX(sim);
        recordAndConfirm(sim, 2);
        const key = 'physix_trials_ohms-law';
        const stored = JSON.parse(window.sessionStorage.getItem(key)!);
        stored.worksheet.guidedStep = 6;
        window.sessionStorage.setItem(key, JSON.stringify(stored));

        const { ohm: after } = await reload();
        expect(after.getOhmsLawSimulation().getSnapshot().guidedStep).toBe(3);
    });

    it('restores the conclusion answers and the Open Lab rows', async () => {
        const { ohm, ws } = await loadStores();
        ws.useWorksheetStore.getState().unlockExperiment('ohms-law');
        const sim = ohm.getOhmsLawSimulation();
        ohm.useOhmsLawStore.getState().answer('formula', 'ohm');
        sim.setMode('open');
        sim.setSwitch(true);
        recordAndConfirm(sim, 3);

        const { ohm: after } = await reload();
        expect(after.useOhmsLawStore.getState().answers).toEqual({ formula: 'ohm' });
        const snap = after.getOhmsLawSimulation().getSnapshot();
        expect(snap.openPoints).toHaveLength(1);
        expect(snap.openPoints[0].targetVoltageV).toBe(3);
        expect(snap.guidedPoints).toHaveLength(0);
    });

    it('Restart empties the stored Guided rows', async () => {
        const { ohm } = await loadStores();
        const sim = ohm.getOhmsLawSimulation();
        toMeasuringX(sim);
        recordAndConfirm(sim, 2);
        ohm.useOhmsLawStore.getState().restartGuided();

        const { ohm: after } = await reload();
        const snap = after.getOhmsLawSimulation().getSnapshot();
        expect(snap.guidedPoints).toHaveLength(0);
        expect(snap.guidedStep).toBe(1);
    });
});

describe('Table, graph and comparison read the same confirmed rows', () => {
    it("Ohm's law: the table shows every confirmed value and marks a provisional row", async () => {
        const { ohm } = await loadStores();
        const { default: OhmsSeriesTable } =
            await import('../../src/features/ohms-law-workspace/OhmsSeriesTable');
        const sim = ohm.getOhmsLawSimulation();
        toMeasuringX(sim);
        const p2 = recordAndConfirm(sim, 2);
        sim.setVoltageSupply(4);
        const pending = sim.recordCurrentPoint()!;
        const snap = sim.getSnapshot();

        render(
            <OhmsSeriesTable
                points={snap.guidedPoints}
                pending={snap.pendingPoint}
                conductor="X"
                guided
                isVi
            />,
        );
        const table = screen.getByRole('table');
        expect(within(table).getAllByText(/đo/).length).toBeGreaterThanOrEqual(3);
        expect(within(table).getByText(/tính/)).toBeTruthy();
        const rows = within(table).getAllByRole('row');
        expect(within(rows[1]).getByText(p2.measuredVoltageV.toFixed(2))).toBeTruthy();
        expect(rows[2].getAttribute('data-provisional')).toBe('true');
        expect(within(rows[2]).getByText(pending.measuredVoltageV.toFixed(2))).toBeTruthy();
        expect(rows[1].getAttribute('data-provisional')).toBeNull();
    });

    it('Pendulum: periods in the plot and the assessment come from the stored rows', async () => {
        const { ws } = await loadStores();
        const rows = [pendulumRecord(0), pendulumRecord(1, 1.01)];
        ws.useWorksheetStore.setState({ guidedRecords: rows });
        const { ws: after } = await reload();
        const restored = after.useWorksheetStore.getState().guidedRecords;
        const { plotPoints } = await import('../../src/utils/plotPoints');
        const { evaluateTrial } = await import('../../src/experiments/simple-pendulum');
        const plotted = plotPoints(restored).map((p) => p.periodS);
        const compared = restored.map((r) => evaluateTrial(r).measuredPeriodS);
        const original = rows.map((r) => measuredPeriod(r.elapsedS, r.oscillationCount));
        expect(plotted).toEqual(original);
        expect(compared).toEqual(original);
    });
});
