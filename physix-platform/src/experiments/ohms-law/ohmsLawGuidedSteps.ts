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

import type { WiringProblem } from '@/simulation-core/solvers/electrical/circuitDiagnosis';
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
    /** Detailed guide: what to do, where, the expected result, common mistakes. */
    readonly guide: { readonly en: OhmsStepGuide; readonly vi: OhmsStepGuide };
}

export interface OhmsStepGuide {
    readonly steps: readonly string[];
    readonly where: string;
    readonly expect: string;
    readonly mistakes: readonly string[];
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
        guide: {
            en: {
                steps: [
                    'Keep switch K open and the source at 0 V.',
                    'Click one terminal, then a second terminal, to lay a wire between them. Click a wire to remove it.',
                    'Build the main loop in series: source + (red) → switch K → ammeter + (red) … ammeter − (black) → conductor → source − (black).',
                    'Connect the voltmeter across conductor X only: red (+) to the conductor end on the ammeter side, black (−) to the other end.',
                    'When every item of the circuit check is ticked, select Next step.',
                ],
                where: 'The binding posts on the 3D bench. "Auto-wire" in this panel lays the standard diagram for you.',
                expect: 'Every circuit-check item is ticked and the status above the bench says the wiring is correct and switch K is open.',
                mistakes: [
                    'Ammeter across the conductor (in parallel): it short-circuits the conductor. An ammeter always goes in series.',
                    'Voltmeter inside the loop (in series): almost no current flows. A voltmeter always goes across the conductor.',
                    'A meter’s red (+) terminal facing the source’s − side: the needle would turn below zero.',
                    'A terminal left free: the status names the terminal that still needs a wire.',
                ],
            },
            vi: {
                steps: [
                    'Giữ khóa K mở và nguồn ở 0 V.',
                    'Nhấp một chốt, rồi nhấp chốt thứ hai để nối dây giữa chúng. Nhấp vào dây để gỡ dây.',
                    'Mắc mạch chính nối tiếp: nguồn + (đỏ) → khóa K → ampe kế + (đỏ) … ampe kế − (đen) → vật dẫn → nguồn − (đen).',
                    'Mắc vôn kế song song với riêng vật dẫn X: chốt + (đỏ) nối với đầu vật dẫn ở phía ampe kế, chốt − (đen) nối với đầu còn lại.',
                    'Khi mọi mục trong phần kiểm tra mạch đều được đánh dấu, bấm "Tiếp theo".',
                ],
                where: 'Các chốt cắm trên bàn thí nghiệm 3D. Nút "Nối dây mẫu" trong bảng này lắp sẵn sơ đồ chuẩn.',
                expect: 'Mọi mục kiểm tra mạch đều được đánh dấu và thông báo trên bàn cho biết mạch đúng, khóa K đang mở.',
                mistakes: [
                    'Mắc ampe kế song song với vật dẫn: ampe kế nối tắt vật dẫn. Ampe kế luôn mắc nối tiếp.',
                    'Mắc vôn kế vào mạch chính (nối tiếp): gần như không có dòng điện. Vôn kế luôn mắc song song với vật dẫn.',
                    'Chốt + (đỏ) của đồng hồ quay về phía cực − của nguồn: kim sẽ lệch dưới số 0.',
                    'Còn chốt chưa nối: thông báo sẽ chỉ rõ chốt nào cần nối thêm.',
                ],
            },
        },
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
        guide: {
            en: {
                steps: [
                    'Check that the circuit check is fully ticked.',
                    'Close switch K: click the knife switch on the bench, or select Close Switch in the controls panel.',
                    'Select Next step.',
                ],
                where: 'The knife switch on the bench, or Close Switch in the controls panel.',
                expect: 'Switch K shows "closed". The source is still at 0 V, so both meters read 0.',
                mistakes: [
                    'If K refuses to close, the message names the exact wiring fault and how to fix it. K is still open, so you can rewire straight away.',
                ],
            },
            vi: {
                steps: [
                    'Kiểm tra mọi mục kiểm tra mạch đều đã được đánh dấu.',
                    'Đóng khóa K: nhấp vào cầu dao trên bàn hoặc bấm "Đóng khóa K" trong bảng điều khiển.',
                    'Bấm "Tiếp theo".',
                ],
                where: 'Cầu dao trên bàn thí nghiệm, hoặc nút "Đóng khóa K" trong bảng điều khiển.',
                expect: 'Khóa K hiển thị "đóng". Nguồn vẫn ở 0 V nên cả hai đồng hồ đều chỉ 0.',
                mistakes: [
                    'Nếu không đóng được K, thông báo sẽ nêu đúng lỗi nối dây và cách sửa. Khóa K vẫn đang mở nên có thể sửa dây ngay.',
                ],
            },
        },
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
        guide: {
            en: {
                steps: [
                    'Select the next planned voltage (start with 2V) in the voltage buttons.',
                    'Read U on the voltmeter and I on the ammeter (also shown under Live readings).',
                    'Select Record trial, check the provisional row, then select Confirm — or Measure again to discard only that row.',
                    'Repeat for 4, 6, 8 and 10 V, then select Next step.',
                ],
                where: 'Voltage buttons and Record trial in the controls panel; the meters on the bench.',
                expect: 'I grows in proportion to U, and U / I stays close to 20 Ω for conductor X. Five confirmed rows appear in the table.',
                mistakes: [
                    'Recording a voltage other than the next planned one: Record stays disabled and the panel shows the value to set.',
                    'Changing the voltage or the apparatus while a provisional row is waiting: Confirm it or select Measure again first.',
                ],
            },
            vi: {
                steps: [
                    'Chọn mức điện áp kế tiếp trong kế hoạch (bắt đầu với 2V) ở các nút điện áp.',
                    'Đọc U trên vôn kế và I trên ampe kế (cũng hiển thị ở phần số liệu đo trực tiếp).',
                    'Bấm "Ghi số liệu", kiểm tra dòng số liệu tạm rồi bấm "Xác nhận" — hoặc "Đo lại" để chỉ bỏ dòng đó.',
                    'Lặp lại với 4, 6, 8 và 10 V, rồi bấm "Tiếp theo".',
                ],
                where: 'Các nút điện áp và nút "Ghi số liệu" trong bảng điều khiển; các đồng hồ trên bàn.',
                expect: 'I tăng tỉ lệ với U, tỉ số U / I luôn xấp xỉ 20 Ω với vật dẫn X. Bảng có 5 dòng đã xác nhận.',
                mistakes: [
                    'Ghi ở mức điện áp khác mức kế tiếp: nút "Ghi số liệu" bị khóa và bảng điều khiển cho biết mức cần chỉnh.',
                    'Đổi điện áp hoặc dụng cụ khi đang có dòng số liệu tạm: hãy bấm "Xác nhận" hoặc "Đo lại" trước.',
                ],
            },
        },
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
        guide: {
            en: {
                steps: [
                    'Open switch K.',
                    'Set the source to 0 V.',
                    'Click the conductor on the bench (or the conductor button in the controls panel) to replace X with Y.',
                    'Keep the same wiring and check that the circuit check is still fully ticked, then select Next step.',
                ],
                where: 'The knife switch, the 0V voltage button, and the conductor on the bench or in the controls panel.',
                expect: 'The bench label reads "Conductor Y · 100 Ω" and every circuit-check item is still ticked.',
                mistakes: [
                    'Changing the conductor with K closed or the source above 0 V: it is refused for safety, and the message says which to fix first.',
                ],
            },
            vi: {
                steps: [
                    'Ngắt khóa K.',
                    'Đưa nguồn về 0 V.',
                    'Nhấp vào vật dẫn trên bàn (hoặc nút vật dẫn trong bảng điều khiển) để thay X bằng Y.',
                    'Giữ nguyên dây nối, kiểm tra mọi mục kiểm tra mạch vẫn được đánh dấu rồi bấm "Tiếp theo".',
                ],
                where: 'Cầu dao, nút điện áp 0V, và vật dẫn trên bàn hoặc trong bảng điều khiển.',
                expect: 'Nhãn trên bàn hiển thị "Vật dẫn Y · 100 Ω" và mọi mục kiểm tra mạch vẫn được đánh dấu.',
                mistakes: [
                    'Đổi vật dẫn khi khóa K đóng hoặc nguồn khác 0 V: thao tác bị từ chối để an toàn, thông báo cho biết cần sửa gì trước.',
                ],
            },
        },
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
        guide: {
            en: {
                steps: [
                    'Close switch K.',
                    'Record and confirm the five planned settings 2, 4, 6, 8 and 10 V for conductor Y.',
                    'Select Next step.',
                ],
                where: 'Close Switch, the voltage buttons and Record trial in the controls panel.',
                expect: 'At the same voltage, I is about five times smaller than for conductor X, because R_Y ≈ 100 Ω.',
                mistakes: [
                    'Recording a voltage other than the next planned one: Record stays disabled and the panel shows the value to set.',
                    'Changing the voltage or the apparatus while a provisional row is waiting: Confirm it or select Measure again first.',
                ],
            },
            vi: {
                steps: [
                    'Đóng khóa K.',
                    'Ghi và xác nhận 5 mức điện áp 2, 4, 6, 8 và 10 V cho vật dẫn Y.',
                    'Bấm "Tiếp theo".',
                ],
                where: 'Nút "Đóng khóa K", các nút điện áp và nút "Ghi số liệu" trong bảng điều khiển.',
                expect: 'Ở cùng một hiệu điện thế, I nhỏ hơn khoảng 5 lần so với vật dẫn X vì R_Y ≈ 100 Ω.',
                mistakes: [
                    'Ghi ở mức điện áp khác mức kế tiếp: nút "Ghi số liệu" bị khóa và bảng điều khiển cho biết mức cần chỉnh.',
                    'Đổi điện áp hoặc dụng cụ khi đang có dòng số liệu tạm: hãy bấm "Xác nhận" hoặc "Đo lại" trước.',
                ],
            },
        },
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
        guide: {
            en: {
                steps: ['Open switch K.', 'Select Results & conclusions.'],
                where: 'The knife switch, then the button in the bar under the bench.',
                expect: 'Both I–U graphs are straight lines through the origin; the steeper line belongs to the smaller resistance.',
                mistakes: ['Results stay locked while switch K is closed.'],
            },
            vi: {
                steps: ['Ngắt khóa K.', 'Bấm "Xem kết quả & kết luận".'],
                where: 'Cầu dao, rồi nút ở thanh dưới bàn thí nghiệm.',
                expect: 'Hai đồ thị I–U là các đường thẳng đi qua gốc tọa độ; đường dốc hơn ứng với điện trở nhỏ hơn.',
                mistakes: ['Chưa xem được kết quả khi khóa K còn đóng.'],
            },
        },
        targetConductor: 'Y',
    },
];

/** Readiness of the wired circuit for closing the switch / measuring. */
export type CircuitIssue =
    | 'SHORT_CIRCUIT'
    | 'BYPASS'
    | 'AMMETER_PARALLEL'
    | 'VOLTMETER_IN_SERIES'
    | 'INCOMPLETE'
    | 'AMMETER_NOT_SERIES'
    | 'SOURCE_REVERSED'
    | 'AMMETER_REVERSED'
    | 'VOLTMETER_NOT_PARALLEL'
    | 'VOLTMETER_REVERSED';

export interface CircuitReadiness {
    readonly ready: boolean;
    /** First blocking issue, in the order a student should fix them. */
    readonly issue: CircuitIssue | null;
    /** The specific wiring problem behind `issue` (parts and terminals involved). */
    readonly problem: WiringProblem | null;
    /** Every wiring problem found, in fixing order. */
    readonly problems: readonly WiringProblem[];
    readonly checks: {
        readonly noShortCircuit: boolean;
        readonly loopComplete: boolean;
        readonly ammeterInSeries: boolean;
        readonly ammeterPolarityCorrect: boolean;
        readonly voltmeterInParallel: boolean;
        readonly polarityCorrect: boolean;
    };
}

/** Readiness category of one wiring problem. */
export function issueOfProblem(problem: WiringProblem): CircuitIssue {
    switch (problem.code) {
        case 'SOURCE_SHORTED':
        case 'AMMETER_ACROSS_SOURCE':
            return 'SHORT_CIRCUIT';
        case 'PART_BYPASSED':
            return 'BYPASS';
        case 'AMMETER_PARALLEL':
            return 'AMMETER_PARALLEL';
        case 'VOLTMETER_IN_SERIES':
            return 'VOLTMETER_IN_SERIES';
        case 'PART_NOT_IN_LOOP':
            return problem.part === 'ammeter' ? 'AMMETER_NOT_SERIES' : 'INCOMPLETE';
        case 'TERMINAL_UNCONNECTED':
        case 'LOOP_BRANCHED':
            return 'INCOMPLETE';
        case 'SOURCE_REVERSED':
            return 'SOURCE_REVERSED';
        case 'AMMETER_REVERSED':
            return 'AMMETER_REVERSED';
        case 'VOLTMETER_UNCONNECTED':
        case 'VOLTMETER_MISPLACED':
            return 'VOLTMETER_NOT_PARALLEL';
        case 'VOLTMETER_REVERSED':
            return 'VOLTMETER_REVERSED';
    }
}

export function evaluateCircuitReadiness(topology: CircuitTopology): CircuitReadiness {
    const problem = topology.problems[0] ?? null;
    const sourceReversed = topology.problems.some((p) => p.code === 'SOURCE_REVERSED');
    const checks = {
        noShortCircuit: !topology.supplyShorted && !topology.bypassed && !topology.ammeterParallel,
        loopComplete: topology.loopComplete,
        ammeterInSeries: topology.ammeterInSeries,
        ammeterPolarityCorrect: topology.ammeterInSeries && !topology.ammeterReversed,
        voltmeterInParallel: topology.voltmeterInParallel,
        polarityCorrect:
            topology.voltmeterInParallel && !topology.voltmeterReversed && !sourceReversed,
    };
    return {
        ready: problem === null,
        issue: problem ? issueOfProblem(problem) : null,
        problem,
        problems: topology.problems,
        checks,
    };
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
