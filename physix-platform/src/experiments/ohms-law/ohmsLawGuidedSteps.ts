/**
 * Ohm's Law Guided procedure (UC03.2.2, Use-Case Specification v2.7).
 *
 * Based on the practical activity of Lesson 23 "Điện trở. Định luật Ohm"
 * (Vật lí 11, Kết nối tri thức với cuộc sống): measure conductor X (20 Ω),
 * then conductor Y (100 Ω), at the source settings 2, 4, 6, 8 and 10 V.
 *
 * This module only describes the steps and decides whether a step is
 * complete from authoritative state; it never computes electrical values.
 */

import type {
    CircuitTopology,
    ConductorId,
} from '@/simulation-core/solvers/electrical/ohmsLawSolver';

export type OhmsLawMode = 'guided' | 'open';

/** Recorded row of the I–U table: a snapshot of the meters, never mutated. */
export interface OhmsLawTrialPoint {
    readonly trialIndex: number;
    readonly mode: OhmsLawMode;
    readonly conductor: ConductorId;
    /** Source setting at the moment of recording (V). */
    readonly targetVoltageV: number;
    /** Voltmeter reading (V). */
    readonly measuredVoltageV: number;
    /** Ammeter reading (mA). */
    readonly measuredCurrentMA: number;
    /** Ammeter reading in SI (A). */
    readonly measuredCurrentA: number;
    /** U / I (Ω); null when I = 0 (undefined ratio). */
    readonly calculatedResistanceOhm: number | null;
    readonly realisticMeters: boolean;
    readonly timestamp: number;
}

export interface OhmsLawStep {
    readonly stepIndex: number;
    readonly titleEn: string;
    readonly titleVi: string;
    readonly instructionEn: string;
    readonly instructionVi: string;
    readonly hintEn: string;
    readonly hintVi: string;
    /** Conductor that must be on the board during this step. */
    readonly targetConductor: ConductorId;
}

/** Five distinct nonzero source settings per conductor, in this order. */
export const TARGET_VOLTAGE_POINTS = [2.0, 4.0, 6.0, 8.0, 10.0] as const;
export const POINTS_PER_SERIES = TARGET_VOLTAGE_POINTS.length;
/** A source setting matches a planned value within this band (V). */
export const VOLTAGE_MATCH_TOLERANCE_V = 0.05;

export const GUIDED_STEP_COUNT = 6;

export const OHMS_LAW_STEPS: readonly OhmsLawStep[] = [
    {
        stepIndex: 1,
        titleEn: 'Wire the circuit with conductor X',
        titleVi: 'Mắc mạch điện với vật dẫn X',
        instructionEn:
            'Keep switch K open and the source at 0 V. Connect the source, switch, ammeter in series with conductor X (20 Ω), and the voltmeter across X.',
        instructionVi:
            'Giữ khóa K mở và nguồn ở 0 V. Nối nguồn, khóa K, ampe kế mắc nối tiếp với vật dẫn X (20 Ω), và vôn kế mắc song song với X.',
        hintEn: 'Click two terminals to connect a wire. "Auto-wire" builds the standard diagram.',
        hintVi: 'Nhấp lần lượt 2 chốt để nối dây. Nút "Nối dây mẫu" lắp sẵn sơ đồ chuẩn.',
        targetConductor: 'X',
    },
    {
        stepIndex: 2,
        titleEn: 'Check the circuit and close switch K',
        titleVi: 'Kiểm tra mạch và đóng khóa K',
        instructionEn:
            'The circuit check must pass before the switch can close. Close switch K; the source is still at 0 V.',
        instructionVi:
            'Mạch phải đạt kiểm tra thì mới đóng được khóa K. Đóng khóa K; nguồn vẫn đang ở 0 V.',
        hintEn: 'If closing is refused, read the circuit check list and fix the wiring.',
        hintVi: 'Nếu không đóng được, xem danh sách kiểm tra mạch và sửa lại dây nối.',
        targetConductor: 'X',
    },
    {
        stepIndex: 3,
        titleEn: 'Measure conductor X at 2, 4, 6, 8, 10 V',
        titleVi: 'Đo vật dẫn X ở 2, 4, 6, 8, 10 V',
        instructionEn:
            'Set the source to the next planned value, read U and I, then select Record and Confirm the provisional row. Repeat until all five settings are confirmed.',
        instructionVi:
            'Chỉnh nguồn đến mức kế tiếp trong kế hoạch, đọc U và I, bấm "Ghi số liệu" rồi "Xác nhận" dòng tạm. Lặp lại đến khi đủ 5 mức.',
        hintEn: 'Only the next planned setting can be recorded. "Measure again" discards the provisional row; confirmed rows stay.',
        hintVi: 'Chỉ ghi được ở mức kế tiếp. "Đo lại" bỏ dòng tạm; các dòng đã xác nhận được giữ nguyên.',
        targetConductor: 'X',
    },
    {
        stepIndex: 4,
        titleEn: 'Open K, return to 0 V and change to conductor Y',
        titleVi: 'Ngắt khóa K, đưa nguồn về 0 V và đổi sang vật dẫn Y',
        instructionEn:
            'For safety, open switch K and return the source to 0 V before replacing X with conductor Y (100 Ω). Check the wiring again.',
        instructionVi:
            'Để an toàn, ngắt khóa K và đưa nguồn về 0 V trước khi thay X bằng vật dẫn Y (100 Ω). Kiểm tra lại dây nối.',
        hintEn: 'The conductor can only be changed while K is open and the source is at 0 V.',
        hintVi: 'Chỉ đổi được vật dẫn khi khóa K mở và nguồn ở 0 V.',
        targetConductor: 'Y',
    },
    {
        stepIndex: 5,
        titleEn: 'Measure conductor Y at 2, 4, 6, 8, 10 V',
        titleVi: 'Đo vật dẫn Y ở 2, 4, 6, 8, 10 V',
        instructionEn:
            'Close switch K again, then record and confirm the five planned settings for conductor Y.',
        instructionVi:
            'Đóng lại khóa K, rồi ghi và xác nhận số liệu ở 5 mức điện áp trong kế hoạch cho vật dẫn Y.',
        hintEn: 'Compare the current with conductor X at the same voltage.',
        hintVi: 'So sánh cường độ dòng điện với vật dẫn X ở cùng một hiệu điện thế.',
        targetConductor: 'Y',
    },
    {
        stepIndex: 6,
        titleEn: 'Open K and go to results & conclusions',
        titleVi: 'Ngắt khóa K và chuyển sang kết quả, kết luận',
        instructionEn:
            'Open switch K to finish measuring. Then review the two I–U graphs and answer the conclusion questions.',
        instructionVi:
            'Ngắt khóa K để kết thúc phép đo. Sau đó xem hai đồ thị I–U và trả lời các câu hỏi kết luận.',
        hintEn: 'Your Guided attempt is only complete after the conclusions are assessed.',
        hintVi: 'Bài thực hành chỉ hoàn thành sau khi phần kết luận được chấm đạt.',
        targetConductor: 'Y',
    },
];

/** Readiness of the wired circuit for closing the switch / measuring. */
export type CircuitIssue =
    | 'SHORT_CIRCUIT'
    | 'BYPASS'
    | 'INCOMPLETE'
    | 'AMMETER_NOT_SERIES'
    | 'VOLTMETER_NOT_PARALLEL'
    | 'VOLTMETER_REVERSED';

export interface CircuitReadiness {
    readonly ready: boolean;
    /** First blocking issue, in the order a student should fix them. */
    readonly issue: CircuitIssue | null;
    readonly checks: {
        readonly noShortCircuit: boolean;
        readonly loopComplete: boolean;
        readonly ammeterInSeries: boolean;
        readonly voltmeterInParallel: boolean;
        readonly polarityCorrect: boolean;
    };
}

export function evaluateCircuitReadiness(topology: CircuitTopology): CircuitReadiness {
    const checks = {
        noShortCircuit: !topology.supplyShorted && !topology.bypassed,
        loopComplete: topology.loopComplete,
        ammeterInSeries: topology.ammeterInSeries,
        voltmeterInParallel: topology.voltmeterInParallel,
        polarityCorrect: topology.voltmeterInParallel && !topology.voltmeterReversed,
    };
    const issue: CircuitIssue | null = topology.supplyShorted
        ? 'SHORT_CIRCUIT'
        : topology.bypassed
          ? 'BYPASS'
          : !topology.loopComplete
            ? 'INCOMPLETE'
            : !topology.ammeterInSeries
              ? 'AMMETER_NOT_SERIES'
              : !topology.voltmeterInParallel
                ? 'VOLTMETER_NOT_PARALLEL'
                : topology.voltmeterReversed
                  ? 'VOLTMETER_REVERSED'
                  : null;
    return { ready: issue === null, issue, checks };
}

export function matchesVoltage(actualV: number, targetV: number): boolean {
    return Math.abs(actualV - targetV) <= VOLTAGE_MATCH_TOLERANCE_V;
}

/** Points of one Guided series, in recording order. */
export function seriesPoints(
    points: readonly OhmsLawTrialPoint[],
    conductor: ConductorId,
): readonly OhmsLawTrialPoint[] {
    return points.filter((p) => p.conductor === conductor);
}

/** Next planned source setting for a conductor, or null when its series is complete. */
export function nextTargetVoltage(
    points: readonly OhmsLawTrialPoint[],
    conductor: ConductorId,
): number | null {
    const count = seriesPoints(points, conductor).length;
    return count < POINTS_PER_SERIES ? TARGET_VOLTAGE_POINTS[count] : null;
}

/** State needed to decide Guided step completion. */
export interface GuidedStepState {
    readonly conductor: ConductorId;
    readonly switchClosed: boolean;
    readonly voltageSupplyV: number;
    readonly readiness: CircuitReadiness;
    readonly guidedPoints: readonly OhmsLawTrialPoint[];
}

/** Whether the mandatory work of a Guided step is done (gates "Next step"). */
export function isStepCompleted(stepIndex: number, state: GuidedStepState): boolean {
    const countX = seriesPoints(state.guidedPoints, 'X').length;
    const countY = seriesPoints(state.guidedPoints, 'Y').length;
    const sourceSafe = matchesVoltage(state.voltageSupplyV, 0);
    switch (stepIndex) {
        case 1:
            return (
                state.conductor === 'X' &&
                !state.switchClosed &&
                sourceSafe &&
                state.readiness.ready
            );
        case 2:
            return state.conductor === 'X' && state.switchClosed && state.readiness.ready;
        case 3:
            return countX >= POINTS_PER_SERIES;
        case 4:
            return (
                state.conductor === 'Y' &&
                !state.switchClosed &&
                sourceSafe &&
                state.readiness.ready
            );
        case 5:
            return countY >= POINTS_PER_SERIES;
        case 6:
            return (
                !state.switchClosed && countX >= POINTS_PER_SERIES && countY >= POINTS_PER_SERIES
            );
        default:
            return false;
    }
}

/** Why the current step is not complete yet — first unmet condition. */
export type StepRequirement =
    | 'OPEN_SWITCH'
    | 'CLOSE_SWITCH'
    | 'SOURCE_TO_ZERO'
    | 'SELECT_X'
    | 'SELECT_Y'
    | 'FIX_CIRCUIT'
    | 'RECORD_X'
    | 'RECORD_Y';

export function pendingRequirement(
    stepIndex: number,
    state: GuidedStepState,
): StepRequirement | null {
    if (isStepCompleted(stepIndex, state)) return null;
    const sourceSafe = matchesVoltage(state.voltageSupplyV, 0);
    switch (stepIndex) {
        case 1:
            if (state.switchClosed) return 'OPEN_SWITCH';
            if (state.conductor !== 'X') return 'SELECT_X';
            if (!state.readiness.ready) return 'FIX_CIRCUIT';
            return 'SOURCE_TO_ZERO';
        case 2:
            if (!state.readiness.ready) return 'FIX_CIRCUIT';
            return 'CLOSE_SWITCH';
        case 3:
            return 'RECORD_X';
        case 4:
            if (state.switchClosed) return 'OPEN_SWITCH';
            if (!sourceSafe) return 'SOURCE_TO_ZERO';
            if (state.conductor !== 'Y') return 'SELECT_Y';
            return 'FIX_CIRCUIT';
        case 5:
            return 'RECORD_Y';
        case 6:
            return 'OPEN_SWITCH';
        default:
            return null;
    }
}
