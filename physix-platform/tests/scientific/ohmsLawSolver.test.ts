import { describe, expect, it } from 'vitest';

import {
    getStandardValidWires,
    solveOhmsLawCircuit,
} from '@/simulation-core/solvers/electrical/ohmsLawSolver';

describe("Ohm's Law Solver — Reference & Acceptance Tests", () => {
    describe('Standard Valid Circuit — Conductor X (20 Ω)', () => {
        const wires = getStandardValidWires();

        it('ideal meters: U = 6.0 V => I = 0.300 A (300 mA), R = 20.0 Ω exactly', () => {
            const res = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires,
                realisticMeters: false,
            });

            expect(res.isValid).toBe(true);
            expect(res.faultCode).toBe('NONE');
            expect(res.voltageV).toBeCloseTo(6.0, 3);
            expect(res.currentA).toBeCloseTo(0.3, 3);
            expect(res.currentMA).toBeCloseTo(300.0, 1);
            expect(res.resistanceOhm).toBe(20.0);
            expect(res.powerW).toBeCloseTo(1.8, 2);
        });

        it('realistic meters: R_A = 0.05 Ω, R_V = 10 MΩ => slight burden voltage and current', () => {
            const res = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires,
                realisticMeters: true,
            });

            expect(res.isValid).toBe(true);
            expect(res.voltageV).toBeGreaterThan(5.8);
            expect(res.voltageV).toBeLessThanOrEqual(6.0);
            expect(res.currentMA).toBeGreaterThan(280);
            expect(res.currentMA).toBeLessThanOrEqual(300);
            // Measured ratio U / I should equal 20 Ω within 1%
            const measuredR = res.voltageV / res.currentA;
            expect(Math.abs(measuredR - 20.0) / 20.0).toBeLessThan(0.01);
        });

        it('5-point voltage sweep (2V, 4V, 6V, 8V, 10V) exhibits strict linearity', () => {
            const voltages = [2.0, 4.0, 6.0, 8.0, 10.0];
            const data = voltages.map((v) => {
                const res = solveOhmsLawCircuit({
                    voltageSupplyV: v,
                    conductor: 'X',
                    switchClosed: true,
                    wires,
                    realisticMeters: true,
                });
                return { v: res.voltageV, i: res.currentA };
            });

            // Check slope dU / dI
            for (let i = 1; i < data.length; i++) {
                const dV = data[i].v - data[i - 1].v;
                const dI = data[i].i - data[i - 1].i;
                const slope = dV / dI;
                expect(Math.abs(slope - 20.0) / 20.0).toBeLessThan(0.01);
            }
        });
    });

    describe('Standard Valid Circuit — Conductor Y (100 Ω)', () => {
        const wires = getStandardValidWires();

        it('ideal meters: U = 10.0 V => I = 0.100 A (100 mA), R = 100.0 Ω', () => {
            const res = solveOhmsLawCircuit({
                voltageSupplyV: 10.0,
                conductor: 'Y',
                switchClosed: true,
                wires,
                realisticMeters: false,
            });

            expect(res.isValid).toBe(true);
            expect(res.voltageV).toBeCloseTo(10.0, 3);
            expect(res.currentA).toBeCloseTo(0.1, 3);
            expect(res.currentMA).toBeCloseTo(100.0, 1);
            expect(res.resistanceOhm).toBe(100.0);
            expect(res.powerW).toBeCloseTo(1.0, 2);
        });

        it('comparing Conductor X (20 Ω) vs Y (100 Ω) under same voltage gives ratio I_X / I_Y = 5.0', () => {
            const resX = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires,
                realisticMeters: false,
            });
            const resY = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'Y',
                switchClosed: true,
                wires,
                realisticMeters: false,
            });

            const ratio = resX.currentA / resY.currentA;
            expect(ratio).toBeCloseTo(5.0, 2);
        });
    });

    describe('Switch and Circuit States', () => {
        const wires = getStandardValidWires();

        it('switch open results in I = 0 and U = 0', () => {
            const res = solveOhmsLawCircuit({
                voltageSupplyV: 8.0,
                conductor: 'X',
                switchClosed: false,
                wires,
            });

            expect(res.isValid).toBe(true);
            expect(res.faultCode).toBe('SWITCH_OPEN');
            expect(res.currentA).toBe(0);
            expect(res.currentMA).toBe(0);
            expect(res.voltageV).toBe(0);
        });
    });

    describe('Fault and Error Detection', () => {
        it('detects direct short circuit between power supply terminals', () => {
            const shortWires = [
                { id: 'short', from: 'ps_pos' as const, to: 'ps_neg' as const, color: 'red' as const },
            ];

            const res = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires: shortWires,
            });

            expect(res.isValid).toBe(false);
            expect(res.faultCode).toBe('SHORT_CIRCUIT');
            expect(res.isShortCircuit).toBe(true);
            expect(res.isBreakerTripped).toBe(true);
        });

        it('detects short circuit through ammeter without resistor', () => {
            const ammeterShortWires = [
                { id: 'w1', from: 'ps_pos' as const, to: 'amm_pos' as const, color: 'red' as const },
                { id: 'w2', from: 'amm_neg' as const, to: 'ps_neg' as const, color: 'black' as const },
            ];

            const res = solveOhmsLawCircuit({
                voltageSupplyV: 5.0,
                conductor: 'X',
                switchClosed: true,
                wires: ammeterShortWires,
            });

            expect(res.isValid).toBe(false);
            expect(res.faultCode).toBe('SHORT_CIRCUIT');
            expect(res.isShortCircuit).toBe(true);
            expect(res.isBreakerTripped).toBe(true);
        });

        it('detects voltmeter connected in series (high resistance drops current to ~0)', () => {
            const voltSeriesWires = [
                { id: 'w1', from: 'ps_pos' as const, to: 'volt_pos' as const, color: 'red' as const },
                { id: 'w2', from: 'volt_neg' as const, to: 'res_in' as const, color: 'blue' as const },
                { id: 'w3', from: 'res_out' as const, to: 'ps_neg' as const, color: 'black' as const },
            ];

            const res = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires: voltSeriesWires,
            });

            expect(res.isValid).toBe(false);
            expect(res.faultCode).toBe('VOLTMETER_SERIES');
            expect(res.currentMA).toBeLessThan(0.01);
        });

        it('detects incomplete wiring when wires are missing', () => {
            const partialWires = [
                { id: 'w1', from: 'ps_pos' as const, to: 'sw_in' as const, color: 'red' as const },
            ];

            const res = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires: partialWires,
            });

            expect(res.isValid).toBe(false);
            expect(res.faultCode).toBe('INCOMPLETE_WIRING');
            expect(res.currentA).toBe(0);
        });

        it('detects reversed polarity on voltmeter and returns negative voltage reading', () => {
            // Reverse volt_pos and volt_neg
            const reversedWires = [
                { id: 'w1', from: 'ps_pos' as const, to: 'sw_in' as const, color: 'red' as const },
                { id: 'w2', from: 'sw_out' as const, to: 'amm_pos' as const, color: 'red' as const },
                { id: 'w3', from: 'amm_neg' as const, to: 'res_in' as const, color: 'blue' as const },
                { id: 'w4', from: 'res_out' as const, to: 'ps_neg' as const, color: 'black' as const },
                { id: 'w5', from: 'volt_pos' as const, to: 'res_out' as const, color: 'black' as const }, // reversed!
                { id: 'w6', from: 'volt_neg' as const, to: 'res_in' as const, color: 'yellow' as const },
            ];

            const res = solveOhmsLawCircuit({
                voltageSupplyV: 6.0,
                conductor: 'X',
                switchClosed: true,
                wires: reversedWires,
                realisticMeters: false,
            });

            expect(res.faultCode).toBe('REVERSED_POLARITY');
            expect(res.voltageV).toBeCloseTo(-6.0, 2);
        });
    });
});
