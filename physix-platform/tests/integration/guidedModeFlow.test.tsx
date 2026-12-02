import { beforeEach, describe, expect, it } from 'vitest';

import { CATALOG } from '../../src/content/labContent';
import {
    OhmsLawSimulation,
    type OhmsLawSnapshot,
    TARGET_VOLTAGE_POINTS,
} from '../../src/experiments/ohms-law';
import { EXPERIMENT_REGISTRY } from '../../src/experiments/registry';
import {
    assessGuidedAttempt,
    CONCLUSION_GROUPS,
    degToRad,
    GUIDED_TRIAL_PLAN,
    PendulumSimulation,
    type PendulumTrialRecord,
} from '../../src/experiments/simple-pendulum';
import { createPendulumReport } from '../../src/services/pdfReportService';
import { useWorksheetStore } from '../../src/store/useWorksheetStore';

describe('Guided Mode Cross-Experiment Integration Suite', () => {
    beforeEach(() => {
        useWorksheetStore.setState({
            guidedRecords: [],
            openRecords: [],
            answers: {},
            assessment: null,
            openLabUnlocked: false,
            interactionLocked: false,
            pendingReading: false,
        });
    });

    describe('1. Experiment Catalog and Registry Integration', () => {
        it('registers and exposes both Simple Pendulum and Ohms Law as available', () => {
            const availableExperiments = CATALOG.filter((exp) => exp.available);
            expect(availableExperiments.length).toBeGreaterThanOrEqual(2);

            const pendulumMeta = CATALOG.find((e) => e.id === 'simple-pendulum');
            const ohmsLawMeta = CATALOG.find((e) => e.id === 'ohms-law');

            expect(pendulumMeta).toBeDefined();
            expect(pendulumMeta?.available).toBe(true);
            expect(ohmsLawMeta).toBeDefined();
            expect(ohmsLawMeta?.available).toBe(true);

            // Verify registry lookups
            const allInRegistry = Object.keys(EXPERIMENT_REGISTRY);
            expect(allInRegistry.length).toBeGreaterThanOrEqual(2);
            expect(EXPERIMENT_REGISTRY['simple-pendulum']).toBeDefined();
            expect(EXPERIMENT_REGISTRY['ohms-law']).toBeDefined();
        });
    });

    describe('2. Simple Pendulum End-to-End Guided Workflow Integration', () => {
        it('executes the full 6-trial scientific protocol, validates conclusions, and unlocks Open Lab', () => {
            const sim = new PendulumSimulation({
                lengthM: 0.5,
                massKg: 0.1,
                gravityMPerS2: 9.80665,
                airResistance: false,
            });

            // Simulate the 6-trial guided plan
            const generatedRecords: PendulumTrialRecord[] = [];
            for (const target of GUIDED_TRIAL_PLAN) {
                sim.resetTrial();
                sim.setParameters({
                    lengthM: target.lengthM,
                    massKg: target.massKg,
                });
                sim.arm();
                sim.setDragAngle(degToRad(target.releaseAngleDeg));
                sim.release();

                // 10 oscillations, theoretical T = 2*pi*sqrt(L/g)
                const expectedPeriod = 2 * Math.PI * Math.sqrt(target.lengthM / 9.80665);
                const elapsed10T = 10 * expectedPeriod;

                const record: PendulumTrialRecord = {
                    trial: target.trial,
                    lengthM: target.lengthM,
                    massKg: target.massKg,
                    releaseAngleRad: degToRad(target.releaseAngleDeg),
                    oscillationCount: 10,
                    elapsedS: elapsed10T,
                };
                generatedRecords.push(record);
            }

            expect(generatedRecords).toHaveLength(6);

            // Build correct answers for conclusion assessment
            const answers = Object.fromEntries([
                ...CONCLUSION_GROUPS.flatMap((group) =>
                    group.statements.map((item) => [item.id, item.correct]),
                ),
                ['formula', 'pendulum'],
            ]);

            const assessment = assessGuidedAttempt(generatedRecords, answers);
            expect(assessment.passed).toBe(true);
            expect(assessment.measurements.measurementsPassed).toBe(true);

            // Commit to worksheet store and unlock open lab
            useWorksheetStore.setState({
                guidedRecords: generatedRecords,
                answers,
                assessment,
                openLabUnlocked: true,
            });

            const state = useWorksheetStore.getState();
            expect(state.openLabUnlocked).toBe(true);
            expect(state.guidedRecords).toHaveLength(6);

            // Verify PDF report generation succeeds without errors
            const reportBlob = createPendulumReport(
                state.guidedRecords,
                'guided',
                state.assessment,
            );
            expect(reportBlob).toBeDefined();
            expect(reportBlob.size).toBeGreaterThan(100);
        });
    });

    describe('3. Ohms Law End-to-End Guided Workflow Integration', () => {
        it('walks the six gated Guided steps, records both five-point series and recovers from faults', () => {
            const sim = new OhmsLawSimulation();
            let latest: OhmsLawSnapshot = sim.getSnapshot();
            const unsubscribe = sim.subscribe((s) => {
                latest = s;
            });

            // Guided starts unwired: 0 V, switch open, conductor X, step 1.
            expect(latest.voltageSupplyV).toBe(0);
            expect(latest.switchClosed).toBe(false);
            expect(latest.conductor).toBe('X');
            expect(latest.wires).toHaveLength(0);
            expect(latest.guidedStep).toBe(1);
            expect(latest.stepCompleted).toBe(false);

            // Step 1: wiring. The switch cannot close on an unwired bench.
            expect(sim.setSwitch(true).ok).toBe(false);
            sim.autoWire();
            expect(latest.readiness.ready).toBe(true);
            expect(latest.stepCompleted).toBe(true);
            expect(sim.advanceStep().ok).toBe(true);

            // Step 2: close K.
            expect(latest.guidedStep).toBe(2);
            expect(sim.setSwitch(true).ok).toBe(true);
            expect(sim.advanceStep().ok).toBe(true);

            // Step 3: X at 2, 4, 6, 8, 10 V (realistic loop ~20.11 Ω).
            expect(latest.guidedStep).toBe(3);
            for (const v of TARGET_VOLTAGE_POINTS) {
                expect(latest.nextTargetVoltageV).toBe(v);
                sim.setVoltageSupply(v);
                expect(latest.analysis.faultCode).toBe('NONE');
                expect(latest.analysis.currentMA).toBeCloseTo((v / 20.11) * 1000, 0);
                // Record trial creates a provisional row; Confirm stores it (UC03.2.2 point 5).
                expect(sim.recordCurrentPoint()).not.toBeNull();
                expect(latest.provisionalPoint).not.toBeNull();
                expect(sim.confirmProvisional()).not.toBeNull();
            }
            expect(latest.recordedPoints).toHaveLength(5);
            expect(sim.advanceStep().ok).toBe(true);

            // Step 4: open K, 0 V, then Y.
            expect(sim.setConductor('Y').ok).toBe(false); // K still closed
            sim.setSwitch(false);
            expect(sim.setConductor('Y').ok).toBe(false); // source not at 0 V
            sim.setVoltageSupply(0);
            expect(sim.setConductor('Y').ok).toBe(true);
            expect(sim.advanceStep().ok).toBe(true);

            // Step 5: Y at 2, 4, 6, 8, 10 V (realistic loop ~100.11 Ω).
            sim.setSwitch(true);
            for (const v of TARGET_VOLTAGE_POINTS) {
                sim.setVoltageSupply(v);
                expect(latest.analysis.currentMA).toBeCloseTo((v / 100.11) * 1000, 0);
                // Record trial creates a provisional row; Confirm stores it (UC03.2.2 point 5).
                expect(sim.recordCurrentPoint()).not.toBeNull();
                expect(latest.provisionalPoint).not.toBeNull();
                expect(sim.confirmProvisional()).not.toBeNull();
            }
            expect(latest.recordedPoints).toHaveLength(10);
            expect(sim.advanceStep().ok).toBe(true);

            // Step 6: open K to finish.
            expect(latest.guidedStep).toBe(6);
            expect(latest.stepCompleted).toBe(false);
            sim.setSwitch(false);
            expect(latest.stepCompleted).toBe(true);

            // Fault recovery: a short circuit blocks closing; removing it restores the circuit.
            sim.addWire('ps_pos', 'ps_neg', 'red');
            expect(latest.analysis.faultCode).toBe('SHORT_CIRCUIT');
            expect(latest.readiness.issue).toBe('SHORT_CIRCUIT');
            const faultWire = latest.wires.find(
                (w) =>
                    (w.from === 'ps_pos' && w.to === 'ps_neg') ||
                    (w.from === 'ps_neg' && w.to === 'ps_pos'),
            );
            expect(faultWire).toBeDefined();
            sim.removeWire(faultWire!.id);
            expect(latest.readiness.ready).toBe(true);
            expect(latest.analysis.faultCode).toBe('SWITCH_OPEN');

            unsubscribe();
        });
    });
});
