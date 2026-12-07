import { describe, expect, it } from 'vitest';

import {
    type CircuitWire,
    diagnoseCircuit,
    evaluateCircuitReadiness,
    getStandardValidWires,
    inspectCircuitTopology,
    OhmsLawSimulation,
    type PortId,
    solveOhmsLawCircuit,
    type WiringProblemCode,
} from '@/experiments/ohms-law';
import { noticeText, problemCopy } from '@/features/ohms-law-workspace/ohmsLawCopy';

/**
 * Wiring rules of the KNTT11 Lesson 23 practical, used as the oracle:
 *  - source, switch K, ammeter and conductor form ONE series loop (any order);
 *  - current leaves the source at +, so it must enter the ammeter at its red
 *    (+) terminal;
 *  - the voltmeter is connected across the conductor only, red (+) on the side
 *    current enters the conductor from.
 */
let n = 0;
const w = (from: PortId, to: PortId): CircuitWire => ({ id: `w${n++}`, from, to, color: 'blue' });
const codes = (wires: CircuitWire[]) => diagnoseCircuit(wires).problems.map((p) => p.code);
const first = (wires: CircuitWire[]) => diagnoseCircuit(wires).problems[0];
const standard = getStandardValidWires;

describe('diagnoseCircuit: correct circuits', () => {
    it('accepts the standard diagram', () => {
        const d = diagnoseCircuit(standard());
        expect(d.problems).toEqual([]);
        expect(d.loopComplete).toBe(true);
        expect(d.conductorHighTerminal).toBe('res_in');
    });

    it('accepts the ammeter after the conductor (series order does not matter)', () => {
        const wires = [
            w('ps_pos', 'sw_in'),
            w('sw_out', 'res_in'),
            w('res_out', 'amm_pos'),
            w('amm_neg', 'ps_neg'),
            w('volt_pos', 'res_in'),
            w('volt_neg', 'res_out'),
        ];
        expect(codes(wires)).toEqual([]);
    });

    it('accepts the switch on the negative side of the loop', () => {
        const wires = [
            w('ps_pos', 'amm_pos'),
            w('amm_neg', 'res_out'),
            w('res_in', 'sw_out'),
            w('sw_in', 'ps_neg'),
            w('volt_pos', 'res_out'),
            w('volt_neg', 'res_in'),
        ];
        const d = diagnoseCircuit(wires);
        expect(d.problems).toEqual([]);
        // Current enters the conductor at res_out here, so that is its + side.
        expect(d.conductorHighTerminal).toBe('res_out');
    });
});

describe('diagnoseCircuit: each wrong connection is named', () => {
    const cases: [string, CircuitWire[], WiringProblemCode, Partial<ReturnType<typeof first>>][] = [
        ['source terminals joined', [...standard(), w('ps_pos', 'ps_neg')], 'SOURCE_SHORTED', {}],
        [
            'ammeter straight across the source',
            [w('ps_pos', 'amm_pos'), w('amm_neg', 'ps_neg')],
            'AMMETER_ACROSS_SOURCE',
            {},
        ],
        [
            'jumper across the conductor',
            [...standard(), w('res_in', 'res_out')],
            'PART_BYPASSED',
            { part: 'conductor' },
        ],
        [
            'jumper across the ammeter',
            [...standard(), w('amm_pos', 'amm_neg')],
            'PART_BYPASSED',
            { part: 'ammeter' },
        ],
        [
            'jumper across switch K',
            [...standard(), w('sw_in', 'sw_out')],
            'PART_BYPASSED',
            { part: 'switch' },
        ],
        [
            'ammeter across the conductor',
            [
                w('ps_pos', 'sw_in'),
                w('sw_out', 'res_in'),
                w('res_out', 'ps_neg'),
                w('amm_pos', 'res_in'),
                w('amm_neg', 'res_out'),
            ],
            'AMMETER_PARALLEL',
            { across: 'conductor' },
        ],
        [
            'voltmeter in the loop instead of the ammeter',
            [
                w('ps_pos', 'sw_in'),
                w('sw_out', 'volt_pos'),
                w('volt_neg', 'res_in'),
                w('res_out', 'ps_neg'),
            ],
            'VOLTMETER_IN_SERIES',
            {},
        ],
        [
            'ammeter − terminal left free',
            standard().filter((wire) => !(wire.from === 'amm_neg')),
            'TERMINAL_UNCONNECTED',
            { terminals: ['amm_neg', 'res_in'].slice(0, 1) as PortId[] },
        ],
        [
            'ammeter missing from a closed loop',
            [
                w('ps_pos', 'sw_in'),
                w('sw_out', 'res_in'),
                w('res_out', 'ps_neg'),
                w('volt_pos', 'res_in'),
                w('volt_neg', 'res_out'),
            ],
            'PART_NOT_IN_LOOP',
            { part: 'ammeter' },
        ],
        [
            'switch missing from a closed loop',
            [
                w('ps_pos', 'amm_pos'),
                w('amm_neg', 'res_in'),
                w('res_out', 'ps_neg'),
                w('volt_pos', 'res_in'),
                w('volt_neg', 'res_out'),
            ],
            'PART_NOT_IN_LOOP',
            { part: 'switch' },
        ],
        [
            'ammeter connected backwards',
            [
                w('ps_pos', 'sw_in'),
                w('sw_out', 'amm_neg'),
                w('amm_pos', 'res_in'),
                w('res_out', 'ps_neg'),
                w('volt_pos', 'res_in'),
                w('volt_neg', 'res_out'),
            ],
            'AMMETER_REVERSED',
            {},
        ],
        [
            'source leads swapped (both meters backwards)',
            [
                w('ps_neg', 'sw_in'),
                w('sw_out', 'amm_pos'),
                w('amm_neg', 'res_in'),
                w('res_out', 'ps_pos'),
                w('volt_pos', 'res_in'),
                w('volt_neg', 'res_out'),
            ],
            'SOURCE_REVERSED',
            {},
        ],
        [
            'voltmeter not wired',
            standard().filter((wire) => !wire.from.startsWith('volt')),
            'VOLTMETER_UNCONNECTED',
            {},
        ],
        [
            'voltmeter across the ammeter',
            [
                ...standard().filter((wire) => !wire.from.startsWith('volt')),
                w('volt_pos', 'sw_out'),
                w('volt_neg', 'amm_neg'),
            ],
            'VOLTMETER_MISPLACED',
            { across: 'ammeter' },
        ],
        [
            'voltmeter across the source',
            [
                ...standard().filter((wire) => !wire.from.startsWith('volt')),
                w('volt_pos', 'ps_pos'),
                w('volt_neg', 'ps_neg'),
            ],
            'VOLTMETER_MISPLACED',
            { across: 'source' },
        ],
        [
            'voltmeter connected backwards',
            [
                ...standard().filter((wire) => !wire.from.startsWith('volt')),
                w('volt_pos', 'res_out'),
                w('volt_neg', 'res_in'),
            ],
            'VOLTMETER_REVERSED',
            {},
        ],
    ];

    it.each(cases)('%s', (_name, wires, code, detail) => {
        const problem = first(wires);
        expect(problem?.code).toBe(code);
        expect(problem).toMatchObject(detail);
        // The student-facing copy names the problem and a concrete fix in both languages.
        for (const isVi of [false, true]) {
            const copy = problemCopy(problem!, isVi);
            expect(copy.title.length).toBeGreaterThan(8);
            expect(copy.fix.length).toBeGreaterThan(15);
            expect(copy.fix).not.toMatch(/undefined/);
            expect(copy.explanation).not.toMatch(/undefined/);
        }
        // A wrong circuit is never "ready", so switch K cannot close on it.
        expect(evaluateCircuitReadiness(inspectCircuitTopology(wires)).ready).toBe(false);
    });

    it('lists every free loop terminal, starting where current stops', () => {
        const problem = first([w('ps_pos', 'sw_in')]);
        expect(problem.code).toBe('TERMINAL_UNCONNECTED');
        expect(problem.terminals?.[0]).toBe('sw_out');
        expect(problem.terminals).toEqual(
            expect.arrayContaining(['amm_pos', 'amm_neg', 'res_in', 'res_out', 'ps_neg']),
        );
    });

    it('reports the empty bench as unconnected terminals, starting at the source +', () => {
        expect(first([])).toMatchObject({ code: 'TERMINAL_UNCONNECTED' });
        expect(first([]).terminals?.[0]).toBe('ps_pos');
    });
});

describe('solver and readiness agree with the diagnosis', () => {
    it('a backwards ammeter reads a negative current with K closed', () => {
        const wires = [
            w('ps_pos', 'sw_in'),
            w('sw_out', 'amm_neg'),
            w('amm_pos', 'res_in'),
            w('res_out', 'ps_neg'),
            w('volt_pos', 'res_in'),
            w('volt_neg', 'res_out'),
        ];
        const res = solveOhmsLawCircuit({
            voltageSupplyV: 6,
            conductor: 'X',
            switchClosed: true,
            wires,
            realisticMeters: false,
        });
        expect(res.faultCode).toBe('REVERSED_POLARITY');
        expect(res.currentA).toBeCloseTo(-0.3, 12);
    });

    it('an ammeter across the conductor trips the breaker with K closed', () => {
        const wires = [
            w('ps_pos', 'sw_in'),
            w('sw_out', 'res_in'),
            w('res_out', 'ps_neg'),
            w('amm_pos', 'res_in'),
            w('amm_neg', 'res_out'),
        ];
        const res = solveOhmsLawCircuit({
            voltageSupplyV: 6,
            conductor: 'X',
            switchClosed: true,
            wires,
        });
        expect(res.faultCode).toBe('AMMETER_PARALLEL');
        expect(res.isBreakerTripped).toBe(true);
    });

    it('refusing K on a backwards ammeter explains the exact fix', () => {
        const sim = new OhmsLawSimulation();
        for (const wire of [
            w('ps_pos', 'sw_in'),
            w('sw_out', 'amm_neg'),
            w('amm_pos', 'res_in'),
            w('res_out', 'ps_neg'),
            w('volt_pos', 'res_in'),
            w('volt_neg', 'res_out'),
        ])
            sim.addWire(wire.from, wire.to);
        expect(sim.setSwitch(true).ok).toBe(false);
        const notice = sim.getSnapshot().notice;
        expect(notice?.issue).toBe('AMMETER_REVERSED');
        expect(notice?.problem?.code).toBe('AMMETER_REVERSED');
        expect(sim.getSnapshot().readiness.checks.ammeterPolarityCorrect).toBe(false);
        // The alert the student reads names the fault and the fix, not "circuit not ready".
        expect(noticeText(notice!, false)).toMatch(
            /^Switch K cannot close — Ammeter connected backwards\. Swap the two wires on the ammeter/,
        );
        expect(noticeText(notice!, true)).toMatch(
            /^Chưa đóng được khóa K — Ampe kế mắc ngược cực\. Đổi chỗ hai dây ở ampe kế/,
        );
    });
});
