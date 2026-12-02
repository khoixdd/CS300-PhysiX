/**
 * Validation of an Ohm's Law session read back from browser-session storage
 * (Use-Case Specification v3.0, section 5 point 6: confirmed trials survive a
 * reload in the same tab).
 *
 * Stored data is untrusted input: it is restored only when every row is a
 * well-formed snapshot and the whole session is consistent with the Guided
 * rules (planned settings in order, at most five rows per conductor, a step
 * that matches the confirmed rows, and a lock only after both series). Anything
 * else is rejected as a whole rather than repaired, so no progress is invented.
 */
import type {
    CircuitWire,
    ConductorId,
    PortId,
    WireColor,
} from '@/simulation-core/solvers/electrical/ohmsLawSolver';

import type { OhmsLawSessionData } from './OhmsLawExperiment';
import {
    GUIDED_STEP_COUNT,
    matchesVoltage,
    type OhmsLawMode,
    type OhmsLawTrialPoint,
    POINTS_PER_SERIES,
    seriesPoints,
    TARGET_VOLTAGE_POINTS,
} from './ohmsLawGuidedSteps';

const PORTS: ReadonlySet<PortId> = new Set<PortId>([
    'ps_pos',
    'ps_neg',
    'sw_in',
    'sw_out',
    'res_in',
    'res_out',
    'amm_pos',
    'amm_neg',
    'volt_pos',
    'volt_neg',
]);
const COLORS: ReadonlySet<WireColor> = new Set<WireColor>([
    'red',
    'black',
    'blue',
    'yellow',
    'green',
]);
const MAX_OPEN_POINTS = 500;
const MAX_WIRES = 40;

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json =>
    typeof v === 'object' && v !== null && !Array.isArray(v);
const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isConductor = (v: unknown): v is ConductorId => v === 'X' || v === 'Y';
const isMode = (v: unknown): v is OhmsLawMode => v === 'guided' || v === 'open';

function parsePoint(raw: unknown, mode: OhmsLawMode): OhmsLawTrialPoint | null {
    if (!isObject(raw)) return null;
    const {
        trialIndex,
        conductor,
        targetVoltageV,
        measuredVoltageV,
        measuredCurrentMA,
        measuredCurrentA,
        calculatedResistanceOhm,
        realisticMeters,
        timestamp,
    } = raw;
    if (raw.mode !== mode || !isConductor(conductor)) return null;
    if (!Number.isInteger(trialIndex) || (trialIndex as number) < 1) return null;
    if (
        ![targetVoltageV, measuredVoltageV, measuredCurrentMA, measuredCurrentA, timestamp].every(
            isFiniteNumber,
        )
    )
        return null;
    if ((targetVoltageV as number) < 0 || (targetVoltageV as number) > 12) return null;
    // Recording requires a nonzero current (UC03.2.2 alternative flow 3).
    if (!((measuredCurrentA as number) > 0)) return null;
    if (calculatedResistanceOhm !== null && !isFiniteNumber(calculatedResistanceOhm)) return null;
    if (typeof realisticMeters !== 'boolean') return null;
    return Object.freeze({
        trialIndex: trialIndex as number,
        mode,
        conductor,
        targetVoltageV: targetVoltageV as number,
        measuredVoltageV: measuredVoltageV as number,
        measuredCurrentMA: measuredCurrentMA as number,
        measuredCurrentA: measuredCurrentA as number,
        calculatedResistanceOhm: calculatedResistanceOhm as number | null,
        realisticMeters,
        timestamp: timestamp as number,
    });
}

function parsePoints(raw: unknown, mode: OhmsLawMode, limit: number): OhmsLawTrialPoint[] | null {
    if (!Array.isArray(raw) || raw.length > limit) return null;
    const points: OhmsLawTrialPoint[] = [];
    for (const item of raw) {
        const point = parsePoint(item, mode);
        if (!point) return null;
        points.push(point);
    }
    return points;
}

function parseWires(raw: unknown): CircuitWire[] | null {
    if (!Array.isArray(raw) || raw.length > MAX_WIRES) return null;
    const wires: CircuitWire[] = [];
    for (const item of raw) {
        if (!isObject(item)) return null;
        const { id, from, to, color } = item;
        if (typeof id !== 'string' || id.length === 0 || id.length > 64) return null;
        if (!PORTS.has(from as PortId) || !PORTS.has(to as PortId) || from === to) return null;
        if (!COLORS.has(color as WireColor)) return null;
        wires.push({ id, from: from as PortId, to: to as PortId, color: color as WireColor });
    }
    return wires;
}

/** Each Guided series follows the plan: settings 2, 4, 6, 8, 10 V in order (±0.05 V). */
function seriesFollowsPlan(points: readonly OhmsLawTrialPoint[], conductor: ConductorId): boolean {
    const series = seriesPoints(points, conductor);
    if (series.length > POINTS_PER_SERIES) return false;
    return series.every((p, i) => matchesVoltage(p.targetVoltageV, TARGET_VOLTAGE_POINTS[i]));
}

/** The Guided step must match the confirmed rows (UC03.2.2 point 9). */
function stepMatchesRows(step: number, points: readonly OhmsLawTrialPoint[]): boolean {
    const countX = seriesPoints(points, 'X').length;
    const countY = seriesPoints(points, 'Y').length;
    if (step <= 2) return countX === 0 && countY === 0;
    if (step === 3) return countY === 0;
    if (countX !== POINTS_PER_SERIES) return false;
    if (step === 4) return countY === 0;
    if (step === 6) return countY === POINTS_PER_SERIES;
    return true;
}

/** Parse stored session data; returns null unless the whole session is valid. */
export function parseOhmsLawSession(raw: unknown): OhmsLawSessionData | null {
    if (!isObject(raw) || raw.version !== 1 || !isMode(raw.mode)) return null;
    const { guidedStep, guidedLocked, conductor, realisticMeters } = raw;
    if (!Number.isInteger(guidedStep)) return null;
    const step = guidedStep as number;
    if (step < 1 || step > GUIDED_STEP_COUNT) return null;
    if (typeof guidedLocked !== 'boolean' || typeof realisticMeters !== 'boolean') return null;
    if (!isConductor(conductor)) return null;

    const guidedPoints = parsePoints(raw.guidedPoints, 'guided', 2 * POINTS_PER_SERIES);
    const openPoints = parsePoints(raw.openPoints, 'open', MAX_OPEN_POINTS);
    const wires = parseWires(raw.wires);
    if (!guidedPoints || !openPoints || !wires) return null;

    if (!seriesFollowsPlan(guidedPoints, 'X') || !seriesFollowsPlan(guidedPoints, 'Y')) return null;
    if (!stepMatchesRows(step, guidedPoints)) return null;
    // A Guided attempt can only be frozen after both five-point series exist.
    if (guidedLocked && guidedPoints.length !== 2 * POINTS_PER_SERIES) return null;

    return {
        version: 1,
        mode: raw.mode,
        guidedStep: step,
        guidedLocked,
        guidedPoints,
        openPoints,
        wires,
        conductor,
        realisticMeters,
    };
}
