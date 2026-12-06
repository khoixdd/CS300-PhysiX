import { cleanup, render, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import PeriodPlot from '@/components/lab/PeriodPlot';
import {
    assessOhmsGuidedAttempt,
    type ConductorId,
    evaluateSeries,
    fittedResistance,
    getStandardValidWires,
    OhmsLawSimulation,
    parseOhmsLawSession,
    resistanceRatio,
} from '@/experiments/ohms-law';
import {
    assessGuidedAttempt,
    confirmFrozenTrial,
    degToRad,
    evaluateTrial,
    exportPendulumSession,
    GUIDED_TRIAL_PLAN,
    parsePendulumSession,
    PendulumSimulation,
    type PendulumTrialRecord,
} from '@/experiments/simple-pendulum';
import OhmsIUPlot from '@/features/ohms-law-workspace/OhmsIUPlot';
import OhmsSeriesTable from '@/features/ohms-law-workspace/OhmsSeriesTable';
import TrialDataTable from '@/features/worksheet/TrialDataTable';
import { solveOhmsLawCircuit } from '@/simulation-core/solvers/electrical/ohmsLawSolver';
import { useLocaleStore } from '@/store/useLocaleStore';

import ohmsReference from '../fixtures/SCRUM-97-ohms-reference.json';
import pendulumReference from '../fixtures/SCRUM-97-pendulum-reference.json';

// SCRUM-97: fixed independent datasets; derivation and tolerances in the report.
// No Three.js scene is mounted. Actual domain actions feed the real table/graph components.
afterEach(cleanup);

function relativeError(actual: number, expected: number) {
    return Math.abs(actual - expected) / Math.abs(expected);
}

function pendulumRun(row: (typeof pendulumReference)[number]) {
    const sim = new PendulumSimulation(row);
    expect(sim.arm().accepted).toBe(true);
    sim.setDragAngle(degToRad(row.releaseAngleDeg));
    expect(sim.release().accepted).toBe(true);
    expect(sim.startTimer().accepted).toBe(true);
    // A scripted operator stops at the nearest 1 ms to ten exact periods.
    // This verifies the measurement path, not human reaction/counting accuracy.
    const steps = Math.round(10 * row.exactPeriodS * 1000);
    for (let i = 0; i < steps; i++) sim.advance(0.001);
    expect(sim.stopTimer().accepted).toBe(true);
    return sim;
}

function pendulumRecords() {
    let records: readonly PendulumTrialRecord[] = [];
    for (const row of pendulumReference) {
        const sim = pendulumRun(row);
        records = confirmFrozenTrial(records, sim.getSnapshot(), 'guided');
        sim.resetTrial();
        expect(records).toHaveLength(row.trial);
    }
    const stored = exportPendulumSession({
        guidedRecords: records,
        openRecords: [],
        answers: {},
        submitted: false,
    });
    expect(parsePendulumSession(JSON.parse(JSON.stringify(stored)))?.guidedRecords).toEqual(
        records,
    );
    return records;
}

function ohmsRun(realistic: boolean) {
    const sim = new OhmsLawSimulation('X', 'guided');
    if (!realistic) sim.toggleRealisticMeters();
    sim.autoWire();
    expect(sim.advanceStep().ok).toBe(true);
    expect(sim.setSwitch(true).ok).toBe(true);
    expect(sim.advanceStep().ok).toBe(true);
    for (const conductor of ['X', 'Y'] as const) {
        if (conductor === 'Y') {
            expect(sim.advanceStep().ok).toBe(true);
            sim.setSwitch(false);
            sim.setVoltageSupply(0);
            expect(sim.setConductor('Y').ok).toBe(true);
            expect(sim.advanceStep().ok).toBe(true);
            expect(sim.setSwitch(true).ok).toBe(true);
        }
        for (const source of [2, 4, 6, 8, 10]) {
            expect(sim.setVoltageSupply(source).ok).toBe(true);
            expect(sim.recordCurrentPoint()).not.toBeNull();
            expect(sim.confirmProvisional()).not.toBeNull();
        }
    }
    const points = sim.getSnapshot().guidedPoints;
    expect(
        parseOhmsLawSession(JSON.parse(JSON.stringify(sim.exportSession())))?.guidedPoints,
    ).toEqual(points);
    return points;
}

describe('SCRUM-97 final scientific validation', () => {
    it('keeps the six prescribed configurations aligned with the independent dataset', () => {
        expect(GUIDED_TRIAL_PLAN).toEqual(
            pendulumReference.map(({ trial, lengthM, massKg, releaseAngleDeg }) => ({
                trial,
                lengthM,
                massKg,
                releaseAngleDeg,
            })),
        );
    });

    it.each(pendulumReference)(
        'trial $trial: solver, stopwatch and confirmed row match references',
        (row) => {
            const sim = pendulumRun(row);
            const snapshot = sim.getSnapshot();
            expect(relativeError(snapshot.simulatedPeriodS!, row.exactPeriodS)).toBeLessThan(
                0.0001,
            );
            expect(relativeError(snapshot.simulatedPeriodS!, row.smallAnglePeriodS)).toBeLessThan(
                0.01,
            );
            const record = {
                ...row,
                releaseAngleRad: degToRad(row.releaseAngleDeg),
                elapsedS: snapshot.stopwatch.readingS,
                oscillationCount: 10,
            };
            expect(Math.abs(record.elapsedS - 10 * row.exactPeriodS)).toBeLessThan(0.000501);
            expect(evaluateTrial(record).passed).toBe(true);
            expect(pendulumRun(row).getSnapshot()).toEqual(snapshot);
        },
    );

    it('passes all six trial and three pair checks and rejects an inconsistent controlled pair', () => {
        const records = pendulumRecords();
        // Answer key transcribed from UC03.1.4, independent of production keys.
        const answers = {
            'length.sqrt': 'true',
            'length.double': 'false',
            'mass.independent': 'true',
            'mass.heavier': 'false',
            'angle.small': 'true',
            'angle.unlimited': 'false',
            formula: 'pendulum',
        };
        const result = assessGuidedAttempt(records, answers);
        expect(result.passed).toBe(true);
        expect(result.measurements.pairs.map((p) => p.requiredRatio)).toEqual([Math.sqrt(2), 1, 1]);
        const bad = records.map((r, i) => ({
            ...r,
            elapsedS: r.elapsedS * (i === 2 ? 0.96 : i === 3 ? 1.04 : 1),
        }));
        const failed = assessGuidedAttempt(bad, answers);
        expect(failed.measurements.trials.every((r) => r.passed)).toBe(true);
        expect(failed.measurements.pairs[1].passed).toBe(false);
        expect(failed.passed).toBe(false);
        console.table(
            records.map((r, i) => ({
                trial: r.trial,
                expectedPeriodS: pendulumReference[i].exactPeriodS,
                actualMeasuredPeriodS: r.elapsedS / 10,
                deviationPercent: result.measurements.trials[i].deviationPercent,
            })),
        );
    });

    it.each(ohmsReference)(
        '$conductor at $sourceV V, realistic=$realisticMeters: full-precision readings',
        (row) => {
            const input = {
                conductor: row.conductor as ConductorId,
                voltageSupplyV: row.sourceV,
                realisticMeters: row.realisticMeters,
                switchClosed: true,
                wires: getStandardValidWires(),
            };
            const actual = solveOhmsLawCircuit(input);
            expect(actual.faultCode).toBe('NONE');
            // Floating-point allowance, not a newly approved product accuracy target.
            expect(relativeError(actual.currentA, row.currentA)).toBeLessThan(1e-12);
            expect(relativeError(actual.voltageV, row.voltageV)).toBeLessThan(1e-12);
            expect(actual.currentMA).toBe(actual.currentA * 1000);
            expect(solveOhmsLawCircuit(input)).toEqual(actual);
        },
    );

    it.each([false, true])(
        'records ten points and assesses both conductors, realistic=%s',
        (realistic) => {
            const points = ohmsRun(realistic);
            expect(points).toHaveLength(10);
            const expected = ohmsReference.filter((r) => r.realisticMeters === realistic);
            points.forEach((p, i) => {
                expect(relativeError(p.measuredVoltageV, expected[i].voltageV)).toBeLessThan(1e-12);
                expect(relativeError(p.measuredCurrentA, expected[i].currentA)).toBeLessThan(1e-12);
                expect(p.measuredCurrentMA).toBe(p.measuredCurrentA * 1000);
                expect(relativeError(resistanceRatio(p)!, expected[i].ratioOhm)).toBeLessThan(
                    1e-12,
                );
                expect(Object.isFrozen(p)).toBe(true);
            });
            const answers = {
                'proportional.direct': 'true',
                'proportional.curve': 'false',
                'resistance.constant': 'true',
                'resistance.same': 'false',
                'resistance.compare': 'true',
                'slope.steeper-larger': 'false',
                'slope.x-steeper': 'true',
                'limits.temperature': 'true',
                'limits.lamp': 'false',
                formula: 'ohm',
            };
            expect(assessOhmsGuidedAttempt(points, answers).passed).toBe(true);
            for (const conductor of ['X', 'Y'] as const) {
                const series = points.filter((p) => p.conductor === conductor);
                const sumUI = series.reduce(
                    (sum, p) => sum + p.measuredVoltageV * p.measuredCurrentA,
                    0,
                );
                const sumII = series.reduce((sum, p) => sum + p.measuredCurrentA ** 2, 0);
                expect(fittedResistance(series)).toBe(sumUI / sumII);
                expect(evaluateSeries(points, conductor).fitPassed).toBe(true);
            }
            if (realistic)
                console.table(
                    points.map((p, i) => ({
                        conductor: p.conductor,
                        sourceV: p.targetVoltageV,
                        expectedVoltageV: expected[i].voltageV,
                        actualVoltageV: p.measuredVoltageV,
                        expectedCurrentA: expected[i].currentA,
                        actualCurrentA: p.measuredCurrentA,
                    })),
                );
        },
    );

    it('uses unrounded values on either side of the 5% resistance assessment limit', () => {
        const points = ohmsRun(false);
        for (const delta of [0.049999, 0.050001]) {
            const changed = points.map((p) => ({
                ...p,
                measuredVoltageV: p.measuredVoltageV * (1 + delta),
            }));
            expect(evaluateSeries(changed, 'X').passed).toBe(delta < 0.05);
        }
        const zero = { ...points[0], measuredCurrentA: 0, measuredCurrentMA: 0 };
        expect(resistanceRatio(zero)).toBeNull();
        expect(fittedResistance([zero])).toBeNull();
    });

    it('handles parameter boundaries, nonfinite inputs and zero-current measurements', () => {
        for (const lengthM of [0.2, 1.5]) {
            for (const massKg of [0.05, 0.2]) {
                const sim = new PendulumSimulation({ lengthM, massKg });
                expect(sim.arm().accepted).toBe(true);
                sim.setDragAngle(degToRad(-1));
                expect(sim.release().accepted).toBe(true);
                sim.advance(0.1);
                expect(Number.isFinite(sim.getSnapshot().angleRad)).toBe(true);
            }
        }
        const pendulum = new PendulumSimulation({ lengthM: 0.8, massKg: 0.1 });
        for (const lengthM of [0.19, 1.51, NaN, Infinity]) {
            expect(pendulum.setParameters({ lengthM, massKg: 0.1 }).accepted).toBe(false);
            expect(pendulum.getSnapshot().parameters.lengthM).toBe(0.8);
        }
        for (const massKg of [0.049, 0.201, NaN, Infinity])
            expect(pendulum.setParameters({ lengthM: 0.8, massKg }).accepted).toBe(false);
        const ohms = new OhmsLawSimulation('X', 'open');
        for (const v of [NaN, Infinity, -Infinity]) expect(ohms.setVoltageSupply(v).ok).toBe(false);
        ohms.setVoltageSupply(-1);
        expect(ohms.getSnapshot().voltageSupplyV).toBe(0);
        ohms.setVoltageSupply(13);
        expect(ohms.getSnapshot().voltageSupplyV).toBe(12);
        ohms.setVoltageSupply(0);
        ohms.autoWire();
        ohms.setSwitch(true);
        expect(ohms.getSnapshot().analysis.currentA).toBe(0);
        expect(ohms.recordCurrentPoint()).toBeNull();
    });

    it('renders rounded tables and exact measured graph coordinates without mutating records', () => {
        useLocaleStore.setState({ locale: 'en' });
        const records = pendulumRecords();
        const points = ohmsRun(true);
        const before = JSON.stringify({ records, points });
        const view = render(
            <>
                <TrialDataTable records={records} reference />
                <PeriodPlot records={records} />
                <OhmsSeriesTable points={points} conductor="X" guided isVi={false} />
                <OhmsIUPlot points={points} isVi={false} />
            </>,
        );
        const table = within(view.getByRole('table', { name: 'Confirmed pendulum measurements' }));
        records.forEach((r, i) => {
            const cells = within(table.getAllByRole('row')[i + 1]).getAllByRole('cell');
            expect(cells[2].textContent).toBe((r.massKg * 1000).toFixed(0));
            expect(cells[6].textContent).toBe((r.elapsedS / 10).toFixed(3));
        });
        const ohmsTable = within(view.getByRole('table', { name: 'Readings for conductor X' }));
        points.slice(0, 5).forEach((p, i) => {
            const cells = within(ohmsTable.getAllByRole('row')[i + 1]).getAllByRole('cell');
            expect(cells[2].textContent).toBe(p.measuredVoltageV.toFixed(2));
            expect(cells[3].textContent).toBe((p.measuredCurrentA * 1000).toFixed(1));
        });
        const circles = view
            .getByRole('img', { name: 'I against U for conductors X and Y' })
            .querySelectorAll('circle');
        expect(circles).toHaveLength(10);
        points.forEach((p, i) => {
            expect(Number(circles[i].getAttribute('cx'))).toBeCloseTo(
                46 + (p.measuredVoltageV / 12) * 284,
                10,
            );
            expect(Number(circles[i].getAttribute('cy'))).toBeCloseTo(
                172 - ((p.measuredCurrentA * 1000) / 600) * 160,
                10,
            );
        });
        const pendulumGraph = view.getByRole('img', {
            name: 'Period against length, 6 measured trials',
        });
        // Trials 3–5 coincide; all six observations must still be represented.
        expect(pendulumGraph.querySelectorAll('circle')).toHaveLength(4);
        for (const circle of pendulumGraph.querySelectorAll('circle')) {
            expect(
                records.some(
                    (r) =>
                        Math.abs(
                            Number(circle.getAttribute('cx')) -
                                (50 + ((r.lengthM - 0.2) / 1.3) * 438),
                        ) < 1e-10 &&
                        Math.abs(
                            Number(circle.getAttribute('cy')) -
                                (201 - (r.elapsedS / 10 / 2.8) * 185),
                        ) < 1e-10,
                ),
            ).toBe(true);
        }
        expect(JSON.stringify({ records, points })).toBe(before);
    });
});
