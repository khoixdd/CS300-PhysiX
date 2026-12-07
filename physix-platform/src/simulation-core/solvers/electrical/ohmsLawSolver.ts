/**
 * Authoritative DC Circuit & Ohm's Law Solver.
 *
 * Implements authoritative mathematical calculation and topological circuit analysis
 * for the Ohm's Law laboratory experiment (Grade 11 GDPT 2018 - Kết nối tri thức).
 *
 * Physics Principles:
 *  - Ohm's law for a resistor: I = U / R
 *  - Realistic instrument resistances: R_A = 0.05 Ω (ammeter), R_V = 10 MΩ (voltmeter)
 *  - Ideal mode: R_A = 0 Ω, R_V = ∞
 *  - Power supply: DC 0–12 V
 *  - Conductors:
 *      Conductor X: R_X = 20.0 Ω
 *      Conductor Y: R_Y = 100.0 Ω
 *  - Circuit fault detection: Short-circuit, Open-circuit, Inverted polarity,
 *    Ammeter parallel / Voltmeter series miswiring.
 */

export type PortId =
    | 'ps_pos'
    | 'ps_neg'
    | 'sw_in'
    | 'sw_out'
    | 'res_in'
    | 'res_out'
    | 'amm_pos'
    | 'amm_neg'
    | 'volt_pos'
    | 'volt_neg';

export type WireColor = 'red' | 'black' | 'blue' | 'yellow' | 'green';

export interface CircuitWire {
    readonly id: string;
    readonly from: PortId;
    readonly to: PortId;
    readonly color: WireColor;
}

export type ConductorId = 'X' | 'Y';

export interface ConductorSpec {
    readonly id: ConductorId;
    readonly nameEn: string;
    readonly nameVi: string;
    readonly resistanceOhm: number;
    readonly tolerancePercent: number;
}

export const CONDUCTOR_SPECS: Record<ConductorId, ConductorSpec> = {
    X: {
        id: 'X',
        nameEn: 'Conductor X (Constantan)',
        nameVi: 'Vật dẫn X (Constantan)',
        resistanceOhm: 20.0,
        tolerancePercent: 1.0,
    },
    Y: {
        id: 'Y',
        nameEn: 'Conductor Y (Nichrome)',
        nameVi: 'Vật dẫn Y (Nichrome)',
        resistanceOhm: 100.0,
        tolerancePercent: 1.0,
    },
};

export const AMMETER_INTERNAL_RESISTANCE_OHM = 0.05;
export const VOLTMETER_INTERNAL_RESISTANCE_OHM = 10_000_000.0;
export const WIRE_RESISTANCE_OHM = 0.01;
export const MAX_SAFE_CURRENT_A = 3.0; // Breaker trips above 3A to simulate fuse protection

export type CircuitFaultCode =
    | 'NONE'
    | 'OPEN_CIRCUIT'
    | 'SWITCH_OPEN'
    | 'SHORT_CIRCUIT'
    | 'AMMETER_PARALLEL'
    | 'VOLTMETER_SERIES'
    | 'REVERSED_POLARITY'
    | 'INCOMPLETE_WIRING';

export interface CircuitAnalysisResult {
    readonly isValid: boolean;
    readonly faultCode: CircuitFaultCode;
    readonly messageEn: string;
    readonly messageVi: string;
    readonly voltageV: number;
    readonly currentA: number;
    readonly currentMA: number;
    readonly powerW: number;
    readonly resistanceOhm: number;
    readonly isShortCircuit: boolean;
    readonly isBreakerTripped: boolean;
    readonly isAmmeterInSeries: boolean;
    readonly isVoltmeterInParallel: boolean;
}

export interface CircuitSolveParams {
    readonly voltageSupplyV: number;
    readonly conductor: ConductorId;
    readonly switchClosed: boolean;
    readonly wires: readonly CircuitWire[];
    readonly realisticMeters?: boolean;
}

/**
 * Standard recommended wire list connecting:
 *  1. ps_pos -> sw_in (Red)
 *  2. sw_out -> amm_pos (Red)
 *  3. amm_neg -> res_in (Blue)
 *  4. res_out -> ps_neg (Black)
 *  5. volt_pos -> res_in (Red / Yellow)
 *  6. volt_neg -> res_out (Black)
 */
export function getStandardValidWires(): CircuitWire[] {
    return [
        { id: 'w1', from: 'ps_pos', to: 'sw_in', color: 'red' },
        { id: 'w2', from: 'sw_out', to: 'amm_pos', color: 'red' },
        { id: 'w3', from: 'amm_neg', to: 'res_in', color: 'blue' },
        { id: 'w4', from: 'res_out', to: 'ps_neg', color: 'black' },
        { id: 'w5', from: 'volt_pos', to: 'res_in', color: 'yellow' },
        { id: 'w6', from: 'volt_neg', to: 'res_out', color: 'black' },
    ];
}

/** Helper adjacency graph builder for bidirectional port connections */
class CircuitGraph {
    private readonly adj = new Map<PortId, Set<PortId>>();

    constructor(wires: readonly CircuitWire[]) {
        for (const w of wires) {
            this.addEdge(w.from, w.to);
        }
    }

    private addEdge(u: PortId, v: PortId): void {
        if (!this.adj.has(u)) this.adj.set(u, new Set());
        if (!this.adj.has(v)) this.adj.set(v, new Set());
        this.adj.get(u)!.add(v);
        this.adj.get(v)!.add(u);
    }

    /** Returns true if there is a direct or jumper path between two ports */
    isConnected(start: PortId, target: PortId, visited = new Set<PortId>()): boolean {
        if (start === target) return true;
        visited.add(start);
        const neighbors = this.adj.get(start);
        if (!neighbors) return false;
        for (const next of neighbors) {
            if (!visited.has(next)) {
                if (this.isConnected(next, target, visited)) return true;
            }
        }
        return false;
    }
}

/** Topology facts derived only from the wire graph (switch state not included). */
export interface CircuitTopology {
    /** Supply terminals joined by wires alone. */
    readonly supplyShorted: boolean;
    /** Source → switch → ammeter → conductor → source loop (either meter side). */
    readonly loopComplete: boolean;
    readonly ammeterInSeries: boolean;
    readonly voltmeterInParallel: boolean;
    /** Voltmeter red (+) terminal on the conductor's negative side. */
    readonly voltmeterReversed: boolean;
    /** A jumper bypasses the conductor, the ammeter or the switch. */
    readonly bypassed: boolean;
}

export function inspectCircuitTopology(wires: readonly CircuitWire[]): CircuitTopology {
    const graph = new CircuitGraph(wires);
    const ammeterInSeries =
        (graph.isConnected('amm_neg', 'res_in') && graph.isConnected('amm_pos', 'sw_out')) ||
        (graph.isConnected('amm_pos', 'res_in') && graph.isConnected('amm_neg', 'sw_out')) ||
        (graph.isConnected('amm_neg', 'res_out') && graph.isConnected('amm_pos', 'ps_neg')) ||
        (graph.isConnected('amm_pos', 'res_out') && graph.isConnected('amm_neg', 'ps_neg'));
    const voltmeterInParallel =
        (graph.isConnected('volt_pos', 'res_in') && graph.isConnected('volt_neg', 'res_out')) ||
        (graph.isConnected('volt_neg', 'res_in') && graph.isConnected('volt_pos', 'res_out'));
    const loopComplete =
        (graph.isConnected('ps_pos', 'sw_in') &&
            graph.isConnected('sw_out', 'amm_pos') &&
            graph.isConnected('amm_neg', 'res_in') &&
            graph.isConnected('res_out', 'ps_neg')) ||
        (graph.isConnected('ps_pos', 'sw_in') &&
            graph.isConnected('sw_out', 'res_in') &&
            graph.isConnected('res_out', 'amm_pos') &&
            graph.isConnected('amm_neg', 'ps_neg'));
    return {
        supplyShorted: graph.isConnected('ps_pos', 'ps_neg'),
        loopComplete,
        ammeterInSeries,
        voltmeterInParallel,
        voltmeterReversed:
            graph.isConnected('volt_pos', 'res_out') && graph.isConnected('volt_neg', 'res_in'),
        bypassed:
            graph.isConnected('res_in', 'res_out') ||
            graph.isConnected('amm_pos', 'amm_neg') ||
            graph.isConnected('sw_in', 'sw_out'),
    };
}

/**
 * Authoritative circuit topology analyzer and physics solver.
 */
export function solveOhmsLawCircuit(params: CircuitSolveParams): CircuitAnalysisResult {
    const { voltageSupplyV, conductor, switchClosed, wires, realisticMeters = true } = params;

    const nominalR = CONDUCTOR_SPECS[conductor].resistanceOhm;
    const rAmmeter = realisticMeters ? AMMETER_INTERNAL_RESISTANCE_OHM : 0.0;
    const rVoltmeter = realisticMeters ? VOLTMETER_INTERNAL_RESISTANCE_OHM : 1e12;
    const rWire = realisticMeters ? WIRE_RESISTANCE_OHM : 0.0;

    // Build port connection graph
    const graph = new CircuitGraph(wires);

    // Check direct power supply short circuit (e.g. ps_pos directly to ps_neg)
    if (graph.isConnected('ps_pos', 'ps_neg')) {
        return {
            isValid: false,
            faultCode: 'SHORT_CIRCUIT',
            messageEn:
                'Danger: Short circuit detected! Positive and negative supply terminals are connected directly.',
            messageVi:
                'Nguy hiểm: Đoản mạch! Cực dương và cực âm của nguồn điện đang nối trực tiếp với nhau.',
            voltageV: 0,
            currentA: MAX_SAFE_CURRENT_A,
            currentMA: MAX_SAFE_CURRENT_A * 1000,
            powerW: 0,
            resistanceOhm: 0,
            isShortCircuit: true,
            isBreakerTripped: true,
            isAmmeterInSeries: false,
            isVoltmeterInParallel: false,
        };
    }

    // Check if ammeter is connected across supply without resistor (Ammeter short)
    const ammPosToPsPos = graph.isConnected('amm_pos', 'ps_pos');
    const ammNegToPsNeg = graph.isConnected('amm_neg', 'ps_neg');
    const ammPosToPsNeg = graph.isConnected('amm_pos', 'ps_neg');
    const ammNegToPsPos = graph.isConnected('amm_neg', 'ps_pos');

    if ((ammPosToPsPos && ammNegToPsNeg) || (ammPosToPsNeg && ammNegToPsPos)) {
        // If resistor is NOT in the loop, ammeter directly shorts supply
        const resInConnected =
            graph.isConnected('res_in', 'ps_pos') || graph.isConnected('res_in', 'ps_neg');
        const resOutConnected =
            graph.isConnected('res_out', 'ps_pos') || graph.isConnected('res_out', 'ps_neg');
        if (!resInConnected && !resOutConnected) {
            return {
                isValid: false,
                faultCode: 'SHORT_CIRCUIT',
                messageEn:
                    'Short circuit through ammeter! Ammeters have very low internal resistance and cannot be connected directly across power supply.',
                messageVi:
                    'Đoản mạch qua ampe kế! Ampe kế có điện trở rất nhỏ, không được mắc trực tiếp vào hai cực nguồn điện.',
                voltageV: 0,
                currentA: MAX_SAFE_CURRENT_A,
                currentMA: MAX_SAFE_CURRENT_A * 1000,
                powerW: 0,
                resistanceOhm: rAmmeter,
                isShortCircuit: true,
                isBreakerTripped: true,
                isAmmeterInSeries: false,
                isVoltmeterInParallel: false,
            };
        }
    }

    // Topology Verification:
    // 1. Series Ammeter check:
    // Ammeter terminal connects to switch and the other terminal connects to resistor
    const ammeterSeriesToResistor =
        (graph.isConnected('amm_neg', 'res_in') && graph.isConnected('amm_pos', 'sw_out')) ||
        (graph.isConnected('amm_pos', 'res_in') && graph.isConnected('amm_neg', 'sw_out')) ||
        (graph.isConnected('amm_neg', 'res_out') && graph.isConnected('amm_pos', 'ps_neg')) ||
        (graph.isConnected('amm_pos', 'res_out') && graph.isConnected('amm_neg', 'ps_neg'));

    // 3. Parallel Voltmeter check:
    // Voltmeter terminals connect across res_in and res_out
    const voltmeterParallelToResistor =
        (graph.isConnected('volt_pos', 'res_in') && graph.isConnected('volt_neg', 'res_out')) ||
        (graph.isConnected('volt_neg', 'res_in') && graph.isConnected('volt_pos', 'res_out'));

    // Check complete loop through Resistor
    // Path: ps_pos -> [Switch] -> [Ammeter] -> Resistor -> ps_neg
    const loopComplete =
        (graph.isConnected('ps_pos', 'sw_in') &&
            graph.isConnected('sw_out', 'amm_pos') &&
            graph.isConnected('amm_neg', 'res_in') &&
            graph.isConnected('res_out', 'ps_neg')) ||
        (graph.isConnected('ps_pos', 'sw_in') &&
            graph.isConnected('sw_out', 'res_in') &&
            graph.isConnected('res_out', 'amm_pos') &&
            graph.isConnected('amm_neg', 'ps_neg'));

    // Check reversed polarity on voltmeter
    const voltReversed =
        graph.isConnected('volt_pos', 'res_out') && graph.isConnected('volt_neg', 'res_in');

    // An empty bench with K open is the normal starting state (SWITCH_OPEN
    // below); with K closed it is incomplete wiring, never a working circuit.
    if (!loopComplete && (wires.length > 0 || switchClosed)) {
        // Check if voltmeter is placed in series instead of parallel
        const voltInSeries =
            (graph.isConnected('ps_pos', 'volt_pos') && graph.isConnected('volt_neg', 'res_in')) ||
            (graph.isConnected('sw_out', 'volt_pos') && graph.isConnected('volt_neg', 'res_in'));

        if (voltInSeries) {
            return {
                isValid: false,
                faultCode: 'VOLTMETER_SERIES',
                messageEn:
                    'Voltmeter is incorrectly connected in series! Voltmeter has high resistance (~10 MΩ); it must be connected in parallel.',
                messageVi:
                    'Vôn kế bị mắc nối tiếp sai quy tắc! Vôn kế có điện trở rất lớn (~10 MΩ), bắt buộc phải mắc song song với vật dẫn.',
                voltageV: switchClosed ? voltageSupplyV : 0,
                currentA: 0.0000006, // approx 0.6 microamps
                currentMA: 0.0006,
                powerW: 0,
                resistanceOhm: nominalR,
                isShortCircuit: false,
                isBreakerTripped: false,
                isAmmeterInSeries: false,
                isVoltmeterInParallel: false,
            };
        }

        return {
            isValid: false,
            faultCode: 'INCOMPLETE_WIRING',
            messageEn:
                'Incomplete circuit wiring. Connect power supply, switch, ammeter in series, resistor, and voltmeter in parallel.',
            messageVi:
                'Mạch điện chưa hoàn chỉnh. Hãy mắc nguồn, công tắc, ampe kế nối tiếp với điện trở, và vôn kế song song.',
            voltageV: 0,
            currentA: 0,
            currentMA: 0,
            powerW: 0,
            resistanceOhm: nominalR,
            isShortCircuit: false,
            isBreakerTripped: false,
            isAmmeterInSeries: ammeterSeriesToResistor,
            isVoltmeterInParallel: voltmeterParallelToResistor,
        };
    }

    if (!switchClosed) {
        return {
            isValid: true,
            faultCode: 'SWITCH_OPEN',
            messageEn:
                'Switch is open. Circuit is disconnected (I = 0 mA, U = 0 V). Close the switch to take measurements.',
            messageVi:
                'Khóa K đang mở. Mạch điện ngắt (I = 0 mA, U = 0 V). Đóng khóa K để đọc số liệu.',
            voltageV: 0,
            currentA: 0,
            currentMA: 0,
            powerW: 0,
            resistanceOhm: nominalR,
            isShortCircuit: false,
            isBreakerTripped: false,
            isAmmeterInSeries: ammeterSeriesToResistor,
            isVoltmeterInParallel: voltmeterParallelToResistor,
        };
    }

    // Circuit is closed and correctly wired!
    // Equivalent resistance of resistor in parallel with voltmeter:
    // 1 / R_p = 1 / R + 1 / R_V  =>  R_p = (R * R_V) / (R + R_V)
    const rParallel = realisticMeters
        ? (nominalR * rVoltmeter) / (nominalR + rVoltmeter)
        : nominalR;

    // Total resistance of loop including ammeter and wires
    const rTotal = rParallel + rAmmeter + wires.length * rWire;

    // Authoritative total current (A)
    const currentA = voltageSupplyV > 0 ? voltageSupplyV / rTotal : 0;
    const currentMA = currentA * 1000;

    // Voltage across parallel branch (V)
    const voltageV = currentA * rParallel;
    const displayVoltageV = voltReversed ? -voltageV : voltageV;

    // Power dissipated (W)
    const powerW = voltageV * currentA;

    return {
        isValid: true,
        faultCode: voltReversed ? 'REVERSED_POLARITY' : 'NONE',
        messageEn: voltReversed
            ? 'Warning: Voltmeter terminals are reversed. Red (+) should connect to positive rail.'
            : `Circuit closed and operational. Conductor ${conductor}: U = ${voltageV.toFixed(2)} V, I = ${currentMA.toFixed(1)} mA.`,
        messageVi: voltReversed
            ? 'Cảnh báo: Đảo cực vôn kế. Chốt dương (+) màu đỏ phải nối về phía cực dương của nguồn.'
            : `Mạch kín hoạt động tốt. Vật dẫn ${conductor}: U = ${voltageV.toFixed(2)} V, I = ${currentMA.toFixed(1)} mA.`,
        // Preserve authoritative SI values for recordings, graphs and assessment.
        // Instruments and tables own display rounding; mA is an exact conversion.
        voltageV: displayVoltageV,
        currentA,
        currentMA,
        powerW,
        resistanceOhm: nominalR,
        isShortCircuit: false,
        isBreakerTripped: false,
        isAmmeterInSeries: ammeterSeriesToResistor,
        isVoltmeterInParallel: voltmeterParallelToResistor,
    };
}
