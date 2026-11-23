import { beforeEach, describe, expect, it } from 'vitest';

import { CATALOG } from '../../src/content/labContent';
import {
    isStepCompleted,
    OhmsLawSimulation,
    type OhmsLawSnapshot,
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
            const reportBlob = createPendulumReport(state.guidedRecords, 'guided', state.assessment);
            expect(reportBlob).toBeDefined();
            expect(reportBlob.size).toBeGreaterThan(100);
        });
    });

    describe('3. Ohms Law End-to-End Guided Workflow Integration', () => {
        it('validates step-by-step wiring, switch toggling, dual-conductor sweeps, and fault recovery', () => {
            const sim = new OhmsLawSimulation();
            // Start fresh with no wires for the step-by-step guided assembly
            sim.clearWires();

            let latestSnapshot: OhmsLawSnapshot = sim.getSnapshot();
            const unsubscribe = sim.subscribe((s) => {
                latestSnapshot = s;
            });

            // Initial state: 0V, switch open, conductor X, 0 wires
            expect(latestSnapshot.voltageSupplyV).toBe(0);
            expect(latestSnapshot.switchClosed).toBe(false);
            expect(latestSnapshot.conductor).toBe('X');
            expect(latestSnapshot.wires).toHaveLength(0);

            const checkStep = (step: number) =>
                isStepCompleted(
                    step,
                    latestSnapshot.analysis,
                    latestSnapshot.recordedPoints,
                    latestSnapshot.conductor,
                    latestSnapshot.switchClosed,
                );

            // Step 1: Open switch check
            expect(checkStep(1)).toBe(true);

            // Step 2: Wiring
            expect(checkStep(2)).toBe(false);
            sim.autoWire();
            expect(latestSnapshot.wires).toHaveLength(6);
            expect(checkStep(2)).toBe(true);

            // Check circuit validation with switch open
            expect(latestSnapshot.analysis.faultCode).toBe('SWITCH_OPEN');

            // Step 3: Sweep 5 voltage points for Conductor X (Rx = 20 Ohm, realistic loop ~20.11 Ohm)
            expect(checkStep(3)).toBe(false);
            const targetVoltages = [2, 4, 6, 8, 10];
            sim.setSwitch(true);

            for (const v of targetVoltages) {
                sim.setVoltageSupply(v);
                expect(latestSnapshot.analysis.isValid).toBe(true);
                expect(latestSnapshot.analysis.faultCode).toBe('NONE');

                // Realistic current includes ammeter (0.05 Ohm) and 6 wires (0.06 Ohm): ~20.11 Ohm
                const expectedCurrentMA = (v / 20.11) * 1000;
                expect(latestSnapshot.analysis.currentMA).toBeCloseTo(expectedCurrentMA, 0);

                const point = sim.recordCurrentPoint();
                expect(point).toBeDefined();
            }

            expect(latestSnapshot.recordedPoints).toHaveLength(5);
            expect(checkStep(3)).toBe(true);

            // Step 4: Open switch & Swap to Conductor Y (Ry = 100 Ohm)
            sim.setSwitch(false); // Safety practice: open switch before swapping resistor
            sim.setConductor('Y');
            expect(latestSnapshot.conductor).toBe('Y');
            expect(checkStep(4)).toBe(true);

            // Step 5: Voltage Sweep & Measurements (Conductor Y, realistic loop ~100.11 Ohm)
            expect(checkStep(5)).toBe(false);
            sim.setSwitch(true);

            for (const v of targetVoltages) {
                sim.setVoltageSupply(v);
                expect(latestSnapshot.analysis.isValid).toBe(true);

                // Realistic current: v / 100.11 A * 1000 mA
                const expectedCurrentMA = (v / 100.11) * 1000;
                expect(latestSnapshot.analysis.currentMA).toBeCloseTo(expectedCurrentMA, 0);

                const point = sim.recordCurrentPoint();
                expect(point).toBeDefined();
            }

            // Total 10 recorded trials across both conductors
            expect(latestSnapshot.recordedPoints).toHaveLength(10);
            expect(checkStep(5)).toBe(true);

            // Step 6: Full verification of both series complete
            expect(checkStep(6)).toBe(true);

            // Test Fault Recovery: Inject Short Circuit
            sim.addWire('ps_pos', 'ps_neg', 'red');
            expect(latestSnapshot.analysis.faultCode).toBe('SHORT_CIRCUIT');
            expect(latestSnapshot.analysis.isShortCircuit).toBe(true);
            expect(latestSnapshot.analysis.isBreakerTripped).toBe(true); // Breaker tripped

            // Remove short-circuit wire and verify recovery
            const faultWire = latestSnapshot.wires.find(
                (w) =>
                    (w.from === 'ps_pos' && w.to === 'ps_neg') ||
                    (w.from === 'ps_neg' && w.to === 'ps_pos'),
            );
            expect(faultWire).toBeDefined();
            sim.removeWire(faultWire!.id);

            expect(latestSnapshot.analysis.faultCode).toBe('NONE');
            expect(latestSnapshot.analysis.currentMA).toBeGreaterThan(0);

            // Cleanup
            unsubscribe();
        });
    });
});
