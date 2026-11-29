import { beforeEach, describe, expect, it } from 'vitest';

import {
    OhmsLawSimulation,
} from '../../src/experiments/ohms-law';
import {
    PendulumSimulation,
    type PendulumTrialRecord,
} from '../../src/experiments/simple-pendulum';
import { useWorksheetStore } from '../../src/store/useWorksheetStore';

/** Record a reading and confirm it (Record → provisional row → Confirm). */
function recordAndConfirm(sim: { recordCurrentPoint(): unknown; confirmPendingPoint(): unknown }) {
    const p = sim.recordCurrentPoint();
    if (p) sim.confirmPendingPoint();
    return p;
}

describe('Experiment-Specific Open Lab Mode Integration Suite (SCRUM-92)', () => {
    beforeEach(() => {
        // Clear session storage and reset store
        if (typeof window !== 'undefined' && window.sessionStorage) {
            window.sessionStorage.clear();
        }
        useWorksheetStore.setState({
            guidedRecords: [],
            openRecords: [],
            answers: {},
            assessment: null,
            openLabUnlocked: false,
            unlockedExperiments: {},
            interactionLocked: false,
            pendingReading: false,
        });
    });

    describe('1. Access Control & Locking Invariant', () => {
        it('starts with both Open Labs locked for guest users', () => {
            const store = useWorksheetStore.getState();
            expect(store.isExperimentUnlocked('simple-pendulum')).toBe(false);
            expect(store.isExperimentUnlocked('ohms-law')).toBe(false);
            expect(store.openLabUnlocked).toBe(false);
        });

        it('rejects Open Lab confirmation when corresponding experiment is locked', () => {
            const store = useWorksheetStore.getState();
            const sim = new PendulumSimulation({ lengthM: 0.8, massKg: 0.1 });
            sim.arm();
            sim.setDragAngle(0.1);
            sim.release();
            sim.startTimer();
            sim.advance(1.5);
            sim.stopTimer();

            expect(() => {
                store.confirmReading(sim.getSnapshot(), 'open');
            }).toThrow('Complete Guided successfully to unlock Open Lab.');
        });
    });

    describe('2. Selective Experiment-Specific Unlocking', () => {
        it('completing Pendulum Guided unlocks ONLY Pendulum Open Lab', () => {
            const store = useWorksheetStore.getState();

            // Unlock Pendulum
            store.unlockExperiment('simple-pendulum');

            expect(useWorksheetStore.getState().isExperimentUnlocked('simple-pendulum')).toBe(true);
            expect(useWorksheetStore.getState().openLabUnlocked).toBe(true);

            // Crucial: Ohm's Law Open Lab must remain locked!
            expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(false);
        });

        it('completing Ohm Guided unlocks ONLY Ohm Open Lab', () => {
            const store = useWorksheetStore.getState();

            // Unlock Ohm's Law
            store.unlockExperiment('ohms-law');

            expect(useWorksheetStore.getState().isExperimentUnlocked('ohms-law')).toBe(true);

            // Crucial: Pendulum Open Lab must remain locked!
            expect(useWorksheetStore.getState().isExperimentUnlocked('simple-pendulum')).toBe(false);
            expect(useWorksheetStore.getState().openLabUnlocked).toBe(false);
        });
    });

    describe('3. Session Storage Persistence for Guest Users', () => {
        it('persists unlocked status to browser sessionStorage without requiring accounts', () => {
            const store = useWorksheetStore.getState();
            store.unlockExperiment('ohms-law');

            // Verify stored in window.sessionStorage
            const storedRaw = window.sessionStorage.getItem('physix_unlocked_experiments');
            expect(storedRaw).toBeDefined();
            const parsed = JSON.parse(storedRaw!);
            expect(parsed['ohms-law']).toBe(true);
            expect(parsed['simple-pendulum']).toBeUndefined();
        });
    });

    describe('4. Data Isolation Invariant (Guided vs Open Lab)', () => {
        it('separates Pendulum Open Lab measurements and preserves Guided records', () => {
            const store = useWorksheetStore.getState();
            store.unlockExperiment('simple-pendulum');

            // Seed Guided records
            const mockGuidedRecord: PendulumTrialRecord = {
                trial: 1,
                lengthM: 0.5,
                massKg: 0.1,
                releaseAngleRad: 0.1,
                oscillationCount: 10,
                elapsedS: 14.2,
            };
            useWorksheetStore.setState({ guidedRecords: [mockGuidedRecord] });

            // Record in Open Lab
            const sim = new PendulumSimulation({ lengthM: 1.2, massKg: 0.2 });
            sim.arm();
            sim.setDragAngle(0.15);
            sim.release();
            sim.startTimer();
            sim.advance(2.0);
            sim.stopTimer();

            store.confirmReading(sim.getSnapshot(), 'open');

            const state = useWorksheetStore.getState();
            expect(state.guidedRecords).toHaveLength(1);
            expect(state.guidedRecords[0].lengthM).toBe(0.5); // Untouched!
            expect(state.openRecords).toHaveLength(1);
            expect(state.openRecords[0].lengthM).toBe(1.2);
        });

        it('separates Ohm Law Open Lab points and preserves Guided progress', () => {
            const sim = new OhmsLawSimulation('X', 'guided');
            sim.autoWire();
            sim.advanceStep();
            sim.setSwitch(true);
            sim.advanceStep();

            // Record 2 points in Guided mode (planned settings 2 V and 4 V)
            sim.setVoltageSupply(2.0);
            recordAndConfirm(sim);
            sim.setVoltageSupply(4.0);
            recordAndConfirm(sim);

            let snap = sim.getSnapshot();
            expect(snap.guidedPoints).toHaveLength(2);
            expect(snap.openPoints).toHaveLength(0);

            // Switch to Open Lab mode: the switch opens, any conductor/setting is allowed
            sim.setMode('open');
            expect(sim.getSnapshot().switchClosed).toBe(false);
            expect(sim.setConductor('Y').ok).toBe(true);
            sim.setSwitch(true);
            sim.setVoltageSupply(6.0);
            recordAndConfirm(sim);

            snap = sim.getSnapshot();
            expect(snap.mode).toBe('open');
            expect(snap.guidedPoints).toHaveLength(2); // Guided points untouched!
            expect(snap.openPoints).toHaveLength(1);
            expect(snap.recordedPoints).toHaveLength(1); // Returns active mode points
            expect(snap.recordedPoints[0].conductor).toBe('Y');
            expect(snap.recordedPoints[0].mode).toBe('open');

            // Resetting in Open Lab clears only open points
            sim.clearRecordedPoints();
            snap = sim.getSnapshot();
            expect(snap.openPoints).toHaveLength(0);
            expect(snap.guidedPoints).toHaveLength(2); // Still preserved!
        });
    });

    describe('5. Parameter Freedom & Shared Solvers in Open Lab', () => {
        it('allows valid parameter adjustments and enforces physical bounds in Open Lab', () => {
            const sim = new PendulumSimulation({ lengthM: 0.8, massKg: 0.1 });

            // Valid within bounds: 0.20 to 1.50 m
            const okAction = sim.setParameters({ lengthM: 1.45, massKg: 0.18 });
            expect(okAction.accepted).toBe(true);
            expect(sim.getSnapshot().parameters.lengthM).toBe(1.45);

            // Outside bounds rejected
            const badLength = sim.setParameters({ lengthM: 2.5, massKg: 0.1 });
            expect(badLength.accepted).toBe(false);

            // Angle clamped to +/-10 degrees
            sim.arm();
            const clampedAngle = sim.setDragAngle(0.35); // ~20 deg
            expect(clampedAngle).toBeLessThanOrEqual(0.175); // ~10 deg
        });

        it('detects and protects against circuit faults in Ohm Law Open Lab', () => {
            const sim = new OhmsLawSimulation('X', 'open');
            sim.setSwitch(true);
            sim.setVoltageSupply(8.0);

            // Valid closed circuit
            let snap = sim.getSnapshot();
            expect(snap.analysis.isValid).toBe(true);
            expect(snap.analysis.faultCode).toBe('NONE');

            // Rewiring a live circuit is refused (open K first, UC03.2.3)
            expect(sim.addWire('ps_pos', 'ps_neg', 'red')).toBe(false);
            expect(sim.getSnapshot().notice?.code).toBe('SWITCH_MUST_BE_OPEN');

            // User makes an invalid connection in Open Lab: direct short circuit
            sim.setSwitch(false);
            expect(sim.addWire('ps_pos', 'ps_neg', 'red')).toBe(true);
            snap = sim.getSnapshot();
            expect(snap.analysis.isShortCircuit).toBe(true);
            expect(snap.analysis.isBreakerTripped).toBe(true);
            expect(snap.analysis.faultCode).toBe('SHORT_CIRCUIT');

            // The switch cannot close on a short circuit, and nothing is recorded
            expect(sim.setSwitch(true).ok).toBe(false);
            const pt = recordAndConfirm(sim);
            expect(pt).toBeNull();
        });
    });
});
