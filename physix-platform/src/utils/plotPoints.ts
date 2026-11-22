import { measuredPeriod, type PendulumTrialRecord } from '@/experiments/simple-pendulum';

/** Combine coincident observations for legible labels without moving data. */
export function plotPoints(records: readonly PendulumTrialRecord[]) {
    const groups = new Map<string, { lengthM: number; periodS: number; trials: number[] }>();
    for (const record of records) {
        const periodS = measuredPeriod(record.elapsedS, record.oscillationCount);
        const key = `${record.lengthM.toFixed(9)}:${periodS.toFixed(9)}`;
        const existing = groups.get(key);
        if (existing) existing.trials.push(record.trial);
        else groups.set(key, { lengthM: record.lengthM, periodS, trials: [record.trial] });
    }
    return [...groups.values()];
}
