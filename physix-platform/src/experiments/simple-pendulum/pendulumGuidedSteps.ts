/** Experiment-specific presentation and assessment for UC03.1.2 / UC03.1.4.
 * Statement wording is a UI draft for physics review; the answer key follows
 * the documented small-angle model. No scientific values are calculated here.
 */
import {
    assessGuidedMeasurements,
    type GuidedMeasurementAssessment,
    isValidOscillationCount,
    type PendulumTrialRecord,
} from './pendulumAnalysis';
import type { PendulumSnapshot } from './PendulumExperiment';
import { GUIDED_OSCILLATION_COUNT, GUIDED_TRIAL_PLAN, matchesGuidedSetting } from './pendulumModel';

export type LabMode = 'guided' | 'open';
export type TrialPhase = 'setup' | 'armed' | 'released' | 'timing' | 'provisional' | 'error';
export type TruthAnswer = 'true' | 'false';
export type ConclusionAnswers = Readonly<Record<string, string>>;

export const PAIR_TOPICS = [
    {
        id: 'length',
        title: 'String length',
        variable: 'Change length',
        trials: [1, 2],
        held: 'Mass 100 g · release angle 10°',
        symbol: 'l',
    },
    {
        id: 'mass',
        title: 'Bob mass',
        variable: 'Change mass',
        trials: [3, 4],
        held: 'Length 0.80 m · release angle 10°',
        symbol: 'm',
    },
    {
        id: 'angle',
        title: 'Initial angle',
        variable: 'Change angle',
        trials: [5, 6],
        held: 'Length 0.80 m · mass 100 g',
        symbol: 'θ₀',
    },
] as const;

export const CONCLUSION_GROUPS = [
    {
        ...PAIR_TOPICS[0],
        statements: [
            {
                id: 'length.sqrt',
                text: 'The period ratio is approximately the square root of the length ratio.',
                correct: 'true',
            },
            {
                id: 'length.double',
                text: 'Doubling the length doubles the period.',
                correct: 'false',
            },
        ],
    },
    {
        ...PAIR_TOPICS[1],
        statements: [
            {
                id: 'mass.independent',
                text: 'Changing the bob mass has little effect on the period under these conditions.',
                correct: 'true',
            },
            {
                id: 'mass.heavier',
                text: 'A heavier bob must have a longer period.',
                correct: 'false',
            },
        ],
    },
    {
        ...PAIR_TOPICS[2],
        statements: [
            {
                id: 'angle.small',
                text: 'The periods are approximately equal for the small release angles of 5° and 10°.',
                correct: 'true',
            },
            {
                id: 'angle.unlimited',
                text: 'These measurements establish the same period for every possible release angle.',
                correct: 'false',
            },
        ],
    },
] as const;

export const PERIOD_FORMULAS = [
    { id: 'pendulum', text: 'T = 2π√(l/g)' },
    { id: 'inverse', text: 'T = 2π√(g/l)' },
    { id: 'spring', text: 'T = 2π√(m/k)' },
] as const;

export interface ConclusionResult {
    readonly id: string;
    readonly passed: boolean;
}
export interface FinalAssessment {
    readonly measurements: GuidedMeasurementAssessment;
    readonly conclusions: readonly ConclusionResult[];
    readonly passed: boolean;
}

export function getTrialPhase(snapshot: PendulumSnapshot): TrialPhase {
    if (snapshot.status === 'swinging')
        return snapshot.stopwatch.state === 'running' ? 'timing' : 'released';
    if (snapshot.status === 'frozen') return 'provisional';
    return snapshot.status;
}

export function missingConclusionAnswers(answers: ConclusionAnswers): number {
    const statements = CONCLUSION_GROUPS.flatMap((group) =>
        group.statements.map((item) => ({ id: item.id })),
    );
    return (
        statements.filter((item) => answers[item.id] !== 'true' && answers[item.id] !== 'false')
            .length + (PERIOD_FORMULAS.some((formula) => formula.id === answers.formula) ? 0 : 1)
    );
}

export function assessConclusions(answers: ConclusionAnswers): readonly ConclusionResult[] {
    if (missingConclusionAnswers(answers))
        throw new Error('Complete every conclusion before submitting.');
    return [
        ...CONCLUSION_GROUPS.map((group) => ({
            id: group.id,
            passed: group.statements.every((item) => answers[item.id] === item.correct),
        })),
        { id: 'formula', passed: answers.formula === 'pendulum' },
    ];
}

export function assessGuidedAttempt(
    records: readonly PendulumTrialRecord[],
    answers: ConclusionAnswers,
): FinalAssessment {
    if (records.length !== GUIDED_TRIAL_PLAN.length)
        throw new Error('Confirm all six trials before submitting.');
    for (let i = 0; i < records.length; i++) {
        const record = records[i];
        const match = matchesGuidedSetting(record, GUIDED_TRIAL_PLAN[i]);
        if (
            record.trial !== i + 1 ||
            !match.lengthOk ||
            !match.massOk ||
            record.oscillationCount !== GUIDED_OSCILLATION_COUNT
        ) {
            throw new Error('Recorded trials do not match the required six-trial plan.');
        }
    }
    const measurements = assessGuidedMeasurements(records);
    const conclusions = assessConclusions(answers);
    return Object.freeze({
        measurements,
        conclusions,
        passed: measurements.measurementsPassed && conclusions.every((item) => item.passed),
    });
}

/** Confirm only the actually frozen reading; never supply an expected time. */
export function confirmFrozenTrial(
    records: readonly PendulumTrialRecord[],
    snapshot: PendulumSnapshot,
    mode: LabMode,
    openOscillationCount = GUIDED_OSCILLATION_COUNT,
): readonly PendulumTrialRecord[] {
    if (
        snapshot.status !== 'frozen' ||
        snapshot.stopwatch.state !== 'stopped' ||
        snapshot.releaseAngleRad === null
    ) {
        throw new Error('Stop the stopwatch before recording this trial.');
    }
    if (!Number.isFinite(snapshot.stopwatch.readingS) || snapshot.stopwatch.readingS <= 0) {
        throw new Error(
            'The stopwatch interval must be greater than zero. Retry this measurement.',
        );
    }
    if (mode === 'guided') {
        const target = GUIDED_TRIAL_PLAN[records.length];
        if (!target) throw new Error('All six Guided trials are already confirmed.');
        const match = matchesGuidedSetting(snapshot.parameters, target);
        if (!match.lengthOk || !match.massOk)
            throw new Error('The settings do not match this Guided trial.');
    }
    const oscillationCount = mode === 'guided' ? GUIDED_OSCILLATION_COUNT : openOscillationCount;
    if (!isValidOscillationCount(oscillationCount))
        throw new Error('Enter a positive whole number of oscillations, such as 5 or 20.');
    const record = Object.freeze({
        trial: records.length + 1,
        lengthM: snapshot.parameters.lengthM,
        massKg: snapshot.parameters.massKg,
        releaseAngleRad: snapshot.releaseAngleRad,
        oscillationCount,
        elapsedS: snapshot.stopwatch.readingS,
    });
    return Object.freeze([...records, record]);
}
