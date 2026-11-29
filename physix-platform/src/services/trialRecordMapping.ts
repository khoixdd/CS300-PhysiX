/**
 * Conversion between the in-memory trial snapshots of each experiment and the
 * stored TRIAL_RECORD shape of `sessionStorageAdapter` (SAD 4.5).
 *
 * Restoring is strict: a stored row that does not pass the same rules as at
 * confirmation time is dropped, and so is everything after it (a Guided
 * sequence must stay in order). Values are copied, never recalculated.
 */

import type {
    CircuitWire,
    ConductorId,
    OhmsLawMode,
    OhmsLawTrialPoint,
    PortId,
    WireColor,
} from '@/experiments/ohms-law';
import { POINTS_PER_SERIES, seriesPoints } from '@/experiments/ohms-law';
import {
    GUIDED_TRIAL_PLAN,
    type LabMode,
    matchesGuidedSetting,
    type PendulumTrialRecord,
} from '@/experiments/simple-pendulum';

import {
    makeStoredTrial,
    num,
    type StoredLabMode,
    type StoredTrialRecord,
} from './sessionStorageAdapter';

const toStoredMode = (mode: LabMode | OhmsLawMode): StoredLabMode =>
    mode === 'guided' ? 'GUIDED' : 'OPEN_LAB';

const isoOr = (ms: number | null, fallback: string) =>
    ms !== null && Number.isFinite(ms) ? new Date(ms).toISOString() : fallback;

// ---------------------------------------------------------------------------
// Simple Pendulum
// ---------------------------------------------------------------------------

export function pendulumToStored(
    record: PendulumTrialRecord,
    mode: LabMode,
    recordedAt: string,
): StoredTrialRecord {
    return makeStoredTrial(
        record.trial,
        toStoredMode(mode),
        recordedAt,
        {
            lengthM: record.lengthM,
            massKg: record.massKg,
            releaseAngleRad: record.releaseAngleRad,
        },
        {
            oscillationCount: record.oscillationCount,
            elapsedTimeS: record.elapsedS,
        },
    );
}

/** Confirmed Pendulum rows of one mode, in order, stopping at the first invalid row. */
export function pendulumFromStored(
    stored: readonly StoredTrialRecord[],
    mode: LabMode,
): PendulumTrialRecord[] {
    const wanted = toStoredMode(mode);
    const rows = stored
        .filter((t) => t.labMode === wanted)
        .sort((a, b) => a.trialNumber - b.trialNumber);
    const out: PendulumTrialRecord[] = [];
    for (const row of rows) {
        const lengthM = num(row.settings, 'lengthM');
        const massKg = num(row.settings, 'massKg');
        const releaseAngleRad = num(row.settings, 'releaseAngleRad');
        const oscillationCount = num(row.readings, 'oscillationCount');
        const elapsedS = num(row.readings, 'elapsedTimeS');
        const valid =
            row.trialNumber === out.length + 1 &&
            lengthM !== null &&
            lengthM > 0 &&
            massKg !== null &&
            massKg > 0 &&
            releaseAngleRad !== null &&
            releaseAngleRad !== 0 &&
            oscillationCount !== null &&
            Number.isInteger(oscillationCount) &&
            oscillationCount > 0 &&
            elapsedS !== null &&
            elapsedS > 0;
        if (!valid) break;
        if (mode === 'guided') {
            const target = GUIDED_TRIAL_PLAN[out.length];
            if (!target) break;
            const match = matchesGuidedSetting({ lengthM, massKg }, target);
            if (!match.lengthOk || !match.massOk) break;
        }
        out.push(
            Object.freeze({
                trial: row.trialNumber,
                lengthM,
                massKg,
                releaseAngleRad,
                oscillationCount,
                elapsedS,
            }),
        );
    }
    return out;
}

// ---------------------------------------------------------------------------
// Ohm's law
// ---------------------------------------------------------------------------

export function ohmsToStored(point: OhmsLawTrialPoint): StoredTrialRecord {
    return makeStoredTrial(
        point.trialIndex,
        toStoredMode(point.mode),
        isoOr(point.timestamp, new Date().toISOString()),
        {
            conductor: point.conductor,
            sourceVoltageV: point.targetVoltageV,
            realisticMeters: point.realisticMeters,
        },
        {
            measuredVoltageV: point.measuredVoltageV,
            measuredCurrentMA: point.measuredCurrentMA,
            measuredCurrentA: point.measuredCurrentA,
            calculatedResistanceOhm: point.calculatedResistanceOhm,
        },
    );
}

export function ohmsFromStored(
    stored: readonly StoredTrialRecord[],
    mode: OhmsLawMode,
): OhmsLawTrialPoint[] {
    const wanted = toStoredMode(mode);
    const rows = stored
        .filter((t) => t.labMode === wanted)
        .sort((a, b) => a.trialNumber - b.trialNumber);
    const out: OhmsLawTrialPoint[] = [];
    for (const row of rows) {
        const conductor = row.settings.conductor;
        const sourceV = num(row.settings, 'sourceVoltageV');
        const u = num(row.readings, 'measuredVoltageV');
        const iMA = num(row.readings, 'measuredCurrentMA');
        const iA = num(row.readings, 'measuredCurrentA');
        const r = row.readings.calculatedResistanceOhm;
        const valid =
            row.trialNumber === out.length + 1 &&
            (conductor === 'X' || conductor === 'Y') &&
            sourceV !== null &&
            sourceV >= 0 &&
            sourceV <= 12 &&
            u !== null &&
            iMA !== null &&
            iA !== null &&
            iA > 0 &&
            (r === null || (typeof r === 'number' && Number.isFinite(r))) &&
            typeof row.settings.realisticMeters === 'boolean';
        if (!valid) break;
        if (
            mode === 'guided' &&
            seriesPoints(out, conductor as ConductorId).length >= POINTS_PER_SERIES
        )
            break;
        const recordedMs = Date.parse(row.recordedAt);
        out.push(
            Object.freeze({
                trialIndex: row.trialNumber,
                mode,
                conductor: conductor as ConductorId,
                targetVoltageV: sourceV,
                measuredVoltageV: u,
                measuredCurrentMA: iMA,
                measuredCurrentA: iA,
                calculatedResistanceOhm: r as number | null,
                realisticMeters: row.settings.realisticMeters as boolean,
                timestamp: Number.isFinite(recordedMs) ? recordedMs : 0,
            }),
        );
    }
    return out;
}

const PORTS: readonly PortId[] = [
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
];
const COLORS: readonly WireColor[] = ['red', 'black', 'blue', 'yellow', 'green'];

/** Wires saved with the bench; malformed entries are dropped. */
export function wiresFromStored(value: unknown): CircuitWire[] {
    if (!Array.isArray(value)) return [];
    const out: CircuitWire[] = [];
    for (const w of value) {
        if (
            typeof w === 'object' &&
            w !== null &&
            typeof (w as CircuitWire).id === 'string' &&
            PORTS.includes((w as CircuitWire).from) &&
            PORTS.includes((w as CircuitWire).to) &&
            COLORS.includes((w as CircuitWire).color)
        ) {
            const { id, from, to, color } = w as CircuitWire;
            out.push({ id, from, to, color });
        }
    }
    return out;
}
