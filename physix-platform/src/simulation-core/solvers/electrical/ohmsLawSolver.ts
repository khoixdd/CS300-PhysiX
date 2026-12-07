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

import { type CircuitDiagnosis, diagnoseCircuit } from './circuitDiagnosis';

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

/** Topology facts derived only from the wire graph (switch state not included). */
export interface CircuitTopology {
    /** Supply terminals joined by wires alone. */
    readonly supplyShorted: boolean;
    /** Source, switch, ammeter and conductor form one series loop (in any order). */
    readonly loopComplete: boolean;
    /** The ammeter is in that loop (either polarity). */
    readonly ammeterInSeries: boolean;
    /** Current would enter the ammeter at its black (−) terminal. */
    readonly ammeterReversed: boolean;
    /** The ammeter is across the conductor, the switch or the source. */
    readonly ammeterParallel: boolean;
    /** The voltmeter is across the conductor (either polarity). */
    readonly voltmeterInParallel: boolean;
    /** Voltmeter red (+) terminal on the conductor's lower-potential side. */
    readonly voltmeterReversed: boolean;
    /** The voltmeter is in the main loop instead of across the conductor. */
    readonly voltmeterInSeries: boolean;
    /** A jumper bypasses the conductor, the ammeter or the switch. */
    readonly bypassed: boolean;
    /** Every wiring problem, in the order a student should fix them. */
    readonly problems: CircuitDiagnosis['problems'];
}

export function inspectCircuitTopology(wires: readonly CircuitWire[]): CircuitTopology {
    const d = diagnoseCircuit(wires);
    return {
        supplyShorted: d.sourceShorted,
        loopComplete: d.loopComplete,
        ammeterInSeries: d.ammeterInLoop,
        ammeterReversed: d.ammeterReversed,
        ammeterParallel: d.ammeterParallel,
        voltmeterInParallel: d.voltmeterAcrossConductor,
        voltmeterReversed: d.voltmeterReversed,
        voltmeterInSeries: d.voltmeterInSeries,
        bypassed: d.bypassed,
        problems: d.problems,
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

    // One wiring diagnosis serves the readiness check and this solver, so the
    // meters, the status message and the circuit check never disagree.
    const d = diagnoseCircuit(wires);
    const isAmmeterInSeries = d.ammeterInLoop;
    const isVoltmeterInParallel = d.voltmeterAcrossConductor;
    const tripped = (
        faultCode: CircuitFaultCode,
        messageEn: string,
        messageVi: string,
        resistanceOhm: number,
    ) => ({
        isValid: false,
        faultCode,
        messageEn,
        messageVi,
        voltageV: 0,
        currentA: MAX_SAFE_CURRENT_A,
        currentMA: MAX_SAFE_CURRENT_A * 1000,
        powerW: 0,
        resistanceOhm,
        isShortCircuit: true,
        isBreakerTripped: true,
        isAmmeterInSeries: false,
        isVoltmeterInParallel: false,
    });

    // Wires alone join the supply terminals: dangerous whatever the switch does.
    if (d.sourceShorted)
        return tripped(
            'SHORT_CIRCUIT',
            'Danger: Short circuit detected! Positive and negative supply terminals are connected directly.',
            'Nguy hiểm: Đoản mạch! Cực dương và cực âm của nguồn điện đang nối trực tiếp với nhau.',
            0,
        );
    // An ammeter (≈ 0 Ω) straight across the supply is also a short circuit.
    if (d.problems.some((p) => p.code === 'AMMETER_ACROSS_SOURCE'))
        return tripped(
            'SHORT_CIRCUIT',
            'Short circuit through ammeter! Ammeters have very low internal resistance and cannot be connected directly across power supply.',
            'Đoản mạch qua ampe kế! Ampe kế có điện trở rất nhỏ, không được mắc trực tiếp vào hai cực nguồn điện.',
            rAmmeter,
        );
    // With K closed, a jumper or an ammeter across the conductor leaves only
    // the ammeter and wires in the loop: the breaker trips.
    const conductorShorted =
        d.problems.some((p) => p.code === 'PART_BYPASSED' && p.part === 'conductor') ||
        d.problems.some((p) => p.code === 'AMMETER_PARALLEL' && p.across === 'conductor');
    if (switchClosed && conductorShorted)
        return tripped(
            d.ammeterParallel ? 'AMMETER_PARALLEL' : 'SHORT_CIRCUIT',
            'The conductor is short-circuited, so almost no resistance limits the current. The breaker tripped.',
            'Vật dẫn bị nối tắt nên gần như không còn điện trở hạn chế dòng điện. Cầu chì đã ngắt.',
            rAmmeter,
        );

    // An empty bench with K open is the normal starting state (SWITCH_OPEN
    // below); with K closed it is incomplete wiring, never a working circuit.
    if (!d.loopComplete && (wires.length > 0 || switchClosed)) {
        if (d.voltmeterInSeries)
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
        return {
            isValid: false,
            faultCode: d.ammeterParallel ? 'AMMETER_PARALLEL' : 'INCOMPLETE_WIRING',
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
            isAmmeterInSeries,
            isVoltmeterInParallel,
        };
    }
    const ammeterSeriesToResistor = isAmmeterInSeries;
    const voltmeterParallelToResistor = isVoltmeterInParallel;
    const voltReversed = d.voltmeterReversed;
    // Current entering the black (−) terminal deflects the ammeter needle backwards.
    const ammeterSign = d.ammeterReversed ? -1 : 1;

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

    const reversed = voltReversed || ammeterSign < 0;
    return {
        isValid: true,
        faultCode: reversed ? 'REVERSED_POLARITY' : 'NONE',
        messageEn: reversed
            ? 'Warning: a meter is connected with reversed polarity. Its red (+) terminal must face the positive side of the source.'
            : `Circuit closed and operational. Conductor ${conductor}: U = ${voltageV.toFixed(2)} V, I = ${currentMA.toFixed(1)} mA.`,
        messageVi: reversed
            ? 'Cảnh báo: có đồng hồ mắc ngược cực. Chốt dương (+) màu đỏ phải hướng về phía cực dương của nguồn.'
            : `Mạch kín hoạt động tốt. Vật dẫn ${conductor}: U = ${voltageV.toFixed(2)} V, I = ${currentMA.toFixed(1)} mA.`,
        // Preserve authoritative SI values for recordings, graphs and assessment.
        // Instruments and tables own display rounding; mA is an exact conversion.
        // A reversed meter reads the same magnitude with the opposite sign.
        voltageV: displayVoltageV,
        currentA: ammeterSign * currentA,
        currentMA: ammeterSign * currentMA,
        powerW,
        resistanceOhm: nominalR,
        isShortCircuit: false,
        isBreakerTripped: false,
        isAmmeterInSeries: ammeterSeriesToResistor,
        isVoltmeterInParallel: voltmeterParallelToResistor,
    };
}
