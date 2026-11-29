/**
 * Ohm's Law — result calculations and Guided assessment (UC03.2.4).
 *
 * All calculations use the recorded readings with I in amperes. Values are
 * never rounded here; rounding is a display concern.
 *
 * Assessment rule (Use-Case Specification v2.7): for each conductor, every
 * U/I ratio (points with I = 0 excluded) and the resistance fitted through the
 * origin, R_fit = ΣUI / ΣI², must be within 5% of the nominal resistance; and
 * the conclusions on proportionality, resistance and model limits must be
 * correct. Incorrect conclusions may be reviewed and resubmitted.
 */

import {
    CONDUCTOR_SPECS,
    type ConductorId,
} from '@/simulation-core/solvers/electrical/ohmsLawSolver';

import {
    matchesVoltage,
    type OhmsLawTrialPoint,
    POINTS_PER_SERIES,
    seriesPoints,
    TARGET_VOLTAGE_POINTS,
} from './ohmsLawGuidedSteps';

export const OHMS_DEVIATION_LIMIT_PERCENT = 5;

/** U / I in Ω, or null when I is not positive (undefined ratio, never 0 Ω). */
export function resistanceRatio(point: OhmsLawTrialPoint): number | null {
    return point.measuredCurrentA > 0 ? point.measuredVoltageV / point.measuredCurrentA : null;
}

/** Least-squares resistance through the origin: R_fit = ΣUI / ΣI² (Ω). Null without current. */
export function fittedResistance(points: readonly OhmsLawTrialPoint[]): number | null {
    let sumUI = 0;
    let sumII = 0;
    for (const p of points) {
        if (!(p.measuredCurrentA > 0)) continue;
        sumUI += p.measuredVoltageV * p.measuredCurrentA;
        sumII += p.measuredCurrentA * p.measuredCurrentA;
    }
    return sumII > 0 ? sumUI / sumII : null;
}

export function deviationPercent(measured: number, reference: number): number {
    if (!Number.isFinite(reference) || reference === 0) {
        throw new RangeError(`Reference must be finite and non-zero, got ${reference}`);
    }
    return (Math.abs(measured - reference) / Math.abs(reference)) * 100;
}

export interface PointResult {
    readonly trialIndex: number;
    readonly targetVoltageV: number;
    readonly ratioOhm: number | null;
    readonly deviationPercent: number | null;
    readonly passed: boolean;
}

export interface SeriesResult {
    readonly conductor: ConductorId;
    readonly nominalOhm: number;
    readonly points: readonly PointResult[];
    /** Distinct planned nonzero settings covered by the series. */
    readonly distinctSettings: number;
    readonly complete: boolean;
    readonly meanRatioOhm: number | null;
    readonly fitOhm: number | null;
    readonly fitDeviationPercent: number | null;
    readonly fitPassed: boolean;
    /** Every ratio and the fit within the limit, and the series complete. */
    readonly passed: boolean;
}

export function evaluateSeries(
    allPoints: readonly OhmsLawTrialPoint[],
    conductor: ConductorId,
): SeriesResult {
    const nominalOhm = CONDUCTOR_SPECS[conductor].resistanceOhm;
    const points = seriesPoints(allPoints, conductor);
    const results: PointResult[] = points.map((p) => {
        const ratio = resistanceRatio(p);
        const deviation = ratio === null ? null : deviationPercent(ratio, nominalOhm);
        return {
            trialIndex: p.trialIndex,
            targetVoltageV: p.targetVoltageV,
            ratioOhm: ratio,
            deviationPercent: deviation,
            passed: deviation !== null && deviation <= OHMS_DEVIATION_LIMIT_PERCENT,
        };
    });
    const distinctSettings = TARGET_VOLTAGE_POINTS.filter((target) =>
        points.some((p) => p.measuredCurrentA > 0 && matchesVoltage(p.targetVoltageV, target)),
    ).length;
    const ratios = results.map((r) => r.ratioOhm).filter((r): r is number => r !== null);
    const meanRatioOhm = ratios.length ? ratios.reduce((a, b) => a + b, 0) / ratios.length : null;
    const fitOhm = fittedResistance(points);
    const fitDeviationPercent = fitOhm === null ? null : deviationPercent(fitOhm, nominalOhm);
    const fitPassed =
        fitDeviationPercent !== null && fitDeviationPercent <= OHMS_DEVIATION_LIMIT_PERCENT;
    const complete = distinctSettings === POINTS_PER_SERIES;
    return {
        conductor,
        nominalOhm,
        points: results,
        distinctSettings,
        complete,
        meanRatioOhm,
        fitOhm,
        fitDeviationPercent,
        fitPassed,
        passed:
            complete &&
            fitPassed &&
            results.filter((r) => r.ratioOhm !== null).every((r) => r.passed),
    };
}

// ------------------------------------------------------------ conclusions

export type OhmsConclusionAnswers = Readonly<Record<string, string>>;

export interface OhmsStatement {
    readonly id: string;
    readonly textEn: string;
    readonly textVi: string;
    readonly correct: 'true' | 'false';
}

export interface OhmsConclusionGroup {
    readonly id: string;
    readonly titleEn: string;
    readonly titleVi: string;
    readonly promptEn: string;
    readonly promptVi: string;
    readonly statements: readonly OhmsStatement[];
}

/**
 * Conclusion statements built from the Lesson 23 questions (SGK Vật lí 11
 * Kết nối tri thức): the U/I ratio of each conductor, the shape and slope of
 * the volt–ampere characteristic, and the validity of Ohm's law.
 */
export const OHMS_CONCLUSION_GROUPS: readonly OhmsConclusionGroup[] = [
    {
        id: 'proportional',
        titleEn: 'Relationship between I and U',
        titleVi: 'Mối quan hệ giữa I và U',
        promptEn: 'Use your two I–U graphs.',
        promptVi: 'Dựa vào hai đồ thị I–U bạn vừa vẽ.',
        statements: [
            {
                id: 'proportional.direct',
                textEn: 'For each conductor, when U is doubled the current I is also doubled (I is directly proportional to U).',
                textVi: 'Với mỗi vật dẫn, khi U tăng gấp đôi thì I cũng tăng gấp đôi (I tỉ lệ thuận với U).',
                correct: 'true',
            },
            {
                id: 'proportional.curve',
                textEn: 'The I–U characteristic of each conductor is a curve that does not pass through the origin.',
                textVi: 'Đường đặc trưng I–U của mỗi vật dẫn là đường cong không đi qua gốc tọa độ.',
                correct: 'false',
            },
        ],
    },
    {
        id: 'resistance',
        titleEn: 'The ratio U/I and resistance',
        titleVi: 'Tỉ số U/I và điện trở',
        promptEn: 'Compare the U/I column of the two tables.',
        promptVi: 'So sánh cột U/I trong hai bảng số liệu.',
        statements: [
            {
                id: 'resistance.constant',
                textEn: 'For each conductor the ratio U/I is almost constant; this value is the resistance R of the conductor.',
                textVi: 'Với mỗi vật dẫn, tỉ số U/I gần như không đổi; giá trị đó là điện trở R của vật dẫn.',
                correct: 'true',
            },
            {
                id: 'resistance.same',
                textEn: 'Conductors X and Y have the same ratio U/I.',
                textVi: 'Vật dẫn X và vật dẫn Y có cùng tỉ số U/I.',
                correct: 'false',
            },
            {
                id: 'resistance.compare',
                textEn: 'At the same voltage, the current through Y is smaller than through X because Y has the larger resistance.',
                textVi: 'Ở cùng một hiệu điện thế, dòng điện qua Y nhỏ hơn qua X vì Y có điện trở lớn hơn.',
                correct: 'true',
            },
        ],
    },
    {
        id: 'slope',
        titleEn: 'Slope of the I–U graph',
        titleVi: 'Độ dốc của đồ thị I–U',
        promptEn: 'Look at which line rises faster.',
        promptVi: 'Quan sát đường nào đi lên nhanh hơn.',
        statements: [
            {
                id: 'slope.steeper-larger',
                textEn: 'The steeper the I–U line, the larger the resistance of the conductor.',
                textVi: 'Đường I–U càng dốc thì điện trở của vật dẫn càng lớn.',
                correct: 'false',
            },
            {
                id: 'slope.x-steeper',
                textEn: 'The I–U line of X is steeper than that of Y because X has the smaller resistance.',
                textVi: 'Đường I–U của X dốc hơn của Y vì X có điện trở nhỏ hơn.',
                correct: 'true',
            },
        ],
    },
    {
        id: 'limits',
        titleEn: 'Limits of the model',
        titleVi: 'Phạm vi áp dụng',
        promptEn: 'Think about when the result holds.',
        promptVi: 'Suy nghĩ xem kết quả này đúng trong điều kiện nào.',
        statements: [
            {
                id: 'limits.temperature',
                textEn: "Ohm's law applies to a metal conductor whose temperature is kept constant.",
                textVi: 'Định luật Ohm áp dụng cho vật dẫn kim loại khi nhiệt độ được giữ không đổi.',
                correct: 'true',
            },
            {
                id: 'limits.lamp',
                textEn: 'These results show that a glowing lamp filament also has a constant ratio U/I.',
                textVi: 'Kết quả này chứng tỏ dây tóc bóng đèn đang nóng sáng cũng có tỉ số U/I không đổi.',
                correct: 'false',
            },
        ],
    },
];

export const OHMS_LAW_FORMULAS = [
    { id: 'ohm', text: 'I = U / R' },
    { id: 'inverse', text: 'I = R / U' },
    { id: 'product', text: 'I = U · R' },
] as const;

export const OHMS_FORMULA_ANSWER_ID = 'formula';

export function missingOhmsConclusionAnswers(answers: OhmsConclusionAnswers): number {
    const missingStatements = OHMS_CONCLUSION_GROUPS.flatMap((g) => g.statements).filter(
        (s) => answers[s.id] !== 'true' && answers[s.id] !== 'false',
    ).length;
    const formulaAnswered = OHMS_LAW_FORMULAS.some((f) => f.id === answers[OHMS_FORMULA_ANSWER_ID]);
    return missingStatements + (formulaAnswered ? 0 : 1);
}

export interface OhmsConclusionResult {
    readonly id: string;
    readonly passed: boolean;
}

export function assessOhmsConclusions(
    answers: OhmsConclusionAnswers,
): readonly OhmsConclusionResult[] {
    if (missingOhmsConclusionAnswers(answers))
        throw new Error('Complete every conclusion before submitting.');
    return [
        ...OHMS_CONCLUSION_GROUPS.map((group) => ({
            id: group.id,
            passed: group.statements.every((s) => answers[s.id] === s.correct),
        })),
        { id: OHMS_FORMULA_ANSWER_ID, passed: answers[OHMS_FORMULA_ANSWER_ID] === 'ohm' },
    ];
}

export interface OhmsGuidedAssessment {
    readonly series: { readonly X: SeriesResult; readonly Y: SeriesResult };
    readonly measurementsPassed: boolean;
    readonly conclusions: readonly OhmsConclusionResult[];
    readonly conclusionsPassed: boolean;
    readonly passed: boolean;
}

/** Why the Guided attempt cannot be submitted yet, or null when it can. */
export type OhmsSubmitBlock = 'SERIES_X_INCOMPLETE' | 'SERIES_Y_INCOMPLETE' | 'CONCLUSIONS_MISSING';

export function ohmsSubmitBlock(
    points: readonly OhmsLawTrialPoint[],
    answers: OhmsConclusionAnswers,
): OhmsSubmitBlock | null {
    if (!evaluateSeries(points, 'X').complete) return 'SERIES_X_INCOMPLETE';
    if (!evaluateSeries(points, 'Y').complete) return 'SERIES_Y_INCOMPLETE';
    if (missingOhmsConclusionAnswers(answers)) return 'CONCLUSIONS_MISSING';
    return null;
}

/** Final Guided assessment. Throws instead of inventing a pass when work is missing. */
export function assessOhmsGuidedAttempt(
    points: readonly OhmsLawTrialPoint[],
    answers: OhmsConclusionAnswers,
): OhmsGuidedAssessment {
    const block = ohmsSubmitBlock(points, answers);
    if (block === 'SERIES_X_INCOMPLETE' || block === 'SERIES_Y_INCOMPLETE')
        throw new Error('Record both five-point series before submitting.');
    const X = evaluateSeries(points, 'X');
    const Y = evaluateSeries(points, 'Y');
    const conclusions = assessOhmsConclusions(answers);
    const measurementsPassed = X.passed && Y.passed;
    const conclusionsPassed = conclusions.every((c) => c.passed);
    return Object.freeze({
        series: { X, Y },
        measurementsPassed,
        conclusions,
        conclusionsPassed,
        passed: measurementsPassed && conclusionsPassed,
    });
}
