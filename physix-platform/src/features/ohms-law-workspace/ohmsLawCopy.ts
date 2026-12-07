/**
 * Localized feedback copy for the Ohm's Law workspace and results.
 * Domain code returns codes only; every sentence a student reads lives here.
 */
import type {
    CircuitIssue,
    CircuitPart,
    OhmsNotice,
    OhmsSubmitBlock,
    PortId,
    StepRequirement,
    WiringProblem,
} from '@/experiments/ohms-law';

type Copy = readonly [en: string, vi: string];

const pick = ([en, vi]: Copy, isVi: boolean) => (isVi ? vi : en);

const ISSUE: Record<CircuitIssue, Copy> = {
    SHORT_CIRCUIT: [
        'the supply terminals are short-circuited',
        'hai cực nguồn đang bị nối tắt (đoản mạch)',
    ],
    BYPASS: [
        'a wire bypasses the conductor, the ammeter or the switch',
        'có dây nối tắt qua vật dẫn, ampe kế hoặc khóa K',
    ],
    INCOMPLETE: [
        'the main loop source → K → ammeter → conductor → source is not closed',
        'mạch chính nguồn → khóa K → ampe kế → vật dẫn → nguồn chưa khép kín',
    ],
    AMMETER_NOT_SERIES: [
        'the ammeter is not in series with the conductor',
        'ampe kế chưa mắc nối tiếp với vật dẫn',
    ],
    VOLTMETER_NOT_PARALLEL: [
        'the voltmeter is not connected across the conductor',
        'vôn kế chưa mắc song song với hai đầu vật dẫn',
    ],
    VOLTMETER_REVERSED: [
        'the voltmeter terminals are reversed (red + must face the positive side)',
        'vôn kế mắc ngược cực (chốt + màu đỏ phải về phía cực dương)',
    ],
    AMMETER_PARALLEL: [
        'the ammeter is connected in parallel instead of in series',
        'ampe kế đang mắc song song thay vì nối tiếp',
    ],
    VOLTMETER_IN_SERIES: [
        'the voltmeter is in the main loop instead of across the conductor',
        'vôn kế đang nằm trong mạch chính thay vì mắc song song với vật dẫn',
    ],
    AMMETER_REVERSED: [
        'current enters the ammeter at its black (−) terminal',
        'dòng điện đi vào ampe kế từ chốt âm (−, màu đen)',
    ],
    SOURCE_REVERSED: ['the two source leads are swapped', 'hai dây nối ở nguồn đang bị đổi chỗ'],
};

export function issueText(issue: CircuitIssue | null | undefined, isVi: boolean): string {
    return issue ? pick(ISSUE[issue], isVi) : '';
}

/* ------------------------------------------------- specific wiring feedback */

const TERMINAL: Record<PortId, Copy> = {
    ps_pos: ['the source’s red (+) terminal', 'chốt dương (+, đỏ) của nguồn'],
    ps_neg: ['the source’s black (−) terminal', 'chốt âm (−, đen) của nguồn'],
    sw_in: ['switch K’s left terminal', 'chốt bên trái của khóa K'],
    sw_out: ['switch K’s right terminal', 'chốt bên phải của khóa K'],
    amm_pos: ['the ammeter’s red (+) terminal', 'chốt dương (+, đỏ) của ampe kế'],
    amm_neg: ['the ammeter’s black (−) terminal', 'chốt âm (−, đen) của ampe kế'],
    res_in: ['the conductor’s right-hand terminal', 'chốt bên phải của vật dẫn'],
    res_out: ['the conductor’s left-hand terminal', 'chốt bên trái của vật dẫn'],
    volt_pos: ['the voltmeter’s red (+) terminal', 'chốt dương (+, đỏ) của vôn kế'],
    volt_neg: ['the voltmeter’s black (−) terminal', 'chốt âm (−, đen) của vôn kế'],
};

const PART: Record<CircuitPart, Copy> = {
    source: ['the source', 'nguồn điện'],
    switch: ['switch K', 'khóa K'],
    ammeter: ['the ammeter', 'ampe kế'],
    conductor: ['the conductor', 'vật dẫn'],
    voltmeter: ['the voltmeter', 'vôn kế'],
};

export function terminalName(port: PortId, isVi: boolean): string {
    return pick(TERMINAL[port], isVi);
}

const LOOP_ORDER: Copy = [
    'Loop order: source + → switch K → ammeter (red + in, black − out) → conductor → source −.',
    'Thứ tự mạch chính: nguồn (+) → khóa K → ampe kế (vào chốt + đỏ, ra chốt − đen) → vật dẫn → nguồn (−).',
];

const VOLTMETER_RULE: Copy = [
    'Connect the voltmeter across the conductor only: red (+) to the conductor terminal on the ammeter side, black (−) to the other conductor terminal.',
    'Mắc vôn kế song song với riêng vật dẫn: chốt + (đỏ) nối với đầu vật dẫn ở phía ampe kế, chốt − (đen) nối với đầu còn lại của vật dẫn.',
];

export interface ProblemCopy {
    readonly title: string;
    /** What is wrong and why it matters physically. */
    readonly explanation: string;
    /** What to do on the bench to fix it. */
    readonly fix: string;
    readonly severity: 'danger' | 'warning' | 'info';
}

function sentenceCase(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Specific, actionable wording for one wiring problem. */
export function problemCopy(problem: WiringProblem, isVi: boolean): ProblemCopy {
    const t = (en: string, vi: string) => (isVi ? vi : en);
    const part = problem.part ? pick(PART[problem.part], isVi) : '';
    const terminals = (problem.terminals ?? []).map((port) => terminalName(port, isVi));
    switch (problem.code) {
        case 'SOURCE_SHORTED':
            return {
                severity: 'danger',
                title: t(
                    'Short circuit: the source terminals are joined',
                    'Đoản mạch: hai cực của nguồn bị nối tắt',
                ),
                explanation: t(
                    'A wire path connects the source’s + and − terminals without passing through the conductor. The current would be very large and could damage the source.',
                    'Có đường dây nối thẳng cực + với cực − của nguồn mà không đi qua vật dẫn. Dòng điện sẽ rất lớn và có thể làm hỏng nguồn.',
                ),
                fix: t(
                    'Remove the wire (or chain of wires) between the two source terminals. Each source terminal connects to exactly one part of the loop.',
                    'Tháo dây (hoặc chuỗi dây) nối giữa hai cực nguồn. Mỗi cực của nguồn chỉ nối với đúng một dụng cụ trong mạch.',
                ),
            };
        case 'AMMETER_ACROSS_SOURCE':
            return {
                severity: 'danger',
                title: t(
                    'Ammeter connected straight across the source',
                    'Ampe kế bị mắc thẳng vào hai cực nguồn',
                ),
                explanation: t(
                    'An ammeter has almost no resistance (0.05 Ω). Connected directly across the source it short-circuits it.',
                    'Ampe kế có điện trở rất nhỏ (0,05 Ω). Mắc thẳng vào hai cực nguồn sẽ gây đoản mạch.',
                ),
                fix: `${t('Put the ammeter inside the loop, in series with the conductor.', 'Đưa ampe kế vào trong mạch chính, mắc nối tiếp với vật dẫn.')} ${pick(LOOP_ORDER, isVi)}`,
            };
        case 'PART_BYPASSED':
            return {
                severity: problem.part === 'conductor' ? 'danger' : 'warning',
                title: t(`A wire bypasses ${part}`, `Có dây nối tắt qua ${part}`),
                explanation: t(
                    `Both terminals of ${part} are joined by a wire, so the current flows around it instead of through it.`,
                    `Hai chốt của ${part} đang được nối với nhau bằng dây, nên dòng điện đi vòng qua dây đó thay vì đi qua ${part}.`,
                ),
                fix: t(
                    `Remove the wire that joins ${terminals.join(' and ')}.`,
                    `Tháo dây nối giữa ${terminals.join(' và ')}.`,
                ),
            };
        case 'AMMETER_PARALLEL':
            return {
                severity: 'danger',
                title: t('Ammeter connected in parallel', 'Ampe kế bị mắc song song'),
                explanation: t(
                    `The ammeter is connected across ${problem.across === 'switch' ? 'switch K' : 'the conductor'}. Its resistance is almost zero, so it short-circuits that part and its reading is meaningless.`,
                    `Ampe kế đang mắc song song với ${problem.across === 'switch' ? 'khóa K' : 'vật dẫn'}. Điện trở của ampe kế gần bằng 0 nên nó nối tắt dụng cụ đó và số chỉ không còn ý nghĩa.`,
                ),
                fix: `${t('An ammeter must be in series: open the loop at one point and insert the ammeter there.', 'Ampe kế phải mắc nối tiếp: tách mạch chính tại một điểm và lắp ampe kế vào chỗ đó.')} ${pick(LOOP_ORDER, isVi)}`,
            };
        case 'VOLTMETER_IN_SERIES':
            return {
                severity: 'warning',
                title: t('Voltmeter connected in series', 'Vôn kế bị mắc nối tiếp'),
                explanation: t(
                    'The current path goes through the voltmeter. Its resistance is about 10 MΩ, so almost no current flows (I ≈ 0) and U is not the voltage across the conductor.',
                    'Dòng điện phải đi qua vôn kế. Điện trở vôn kế khoảng 10 MΩ nên gần như không có dòng điện (I ≈ 0) và số chỉ không phải hiệu điện thế giữa hai đầu vật dẫn.',
                ),
                fix: `${t('Take the voltmeter out of the loop and put the ammeter in its place.', 'Tháo vôn kế ra khỏi mạch chính và lắp ampe kế vào vị trí đó.')} ${pick(VOLTMETER_RULE, isVi)}`,
            };
        case 'TERMINAL_UNCONNECTED': {
            const [first, ...rest] = terminals;
            // Every loop terminal free means nothing is wired yet: say so plainly.
            if (rest.length >= 7)
                return {
                    severity: 'info',
                    title: t('No wires connected yet', 'Chưa nối dây nào'),
                    explanation: t(
                        'Build the main loop first, then connect the voltmeter across the conductor.',
                        'Hãy mắc mạch chính trước, sau đó mắc vôn kế song song với vật dẫn.',
                    ),
                    fix: `${t(`Start at ${first}.`, `Bắt đầu từ ${first}.`)} ${pick(LOOP_ORDER, isVi)}`,
                };
            const others =
                rest.length > 2
                    ? t(
                          `${rest.slice(0, 2).join(', ')} and ${rest.length - 2} more`,
                          `${rest.slice(0, 2).join(', ')} và ${rest.length - 2} chốt khác`,
                      )
                    : rest.join(t(' and ', ' và '));
            return {
                severity: 'info',
                title: t('The main loop is not closed yet', 'Mạch chính chưa khép kín'),
                explanation: rest.length
                    ? t(
                          `Current cannot flow: ${first} is not connected to the next part. Still free: ${others}.`,
                          `Dòng điện chưa chạy được: ${first} chưa được nối với dụng cụ kế tiếp. Các chốt còn trống: ${others}.`,
                      )
                    : t(
                          `Current cannot flow: ${first} is not connected to the next part.`,
                          `Dòng điện chưa chạy được: ${first} chưa được nối với dụng cụ kế tiếp.`,
                      ),
                fix: `${t(`Connect ${first} to the next part of the loop.`, `Nối ${first} với dụng cụ kế tiếp trong mạch.`)} ${pick(LOOP_ORDER, isVi)}`,
            };
        }
        case 'LOOP_BRANCHED':
            return {
                severity: 'warning',
                title: t('The loop splits into two paths', 'Mạch chính bị rẽ nhánh'),
                explanation: t(
                    `At ${terminals[0]} three or more terminals are joined, so the parts are not one after another in a single loop.`,
                    `Tại ${terminals[0]} có từ ba chốt trở lên nối chung, nên các dụng cụ không còn nối tiếp nhau trong một mạch kín duy nhất.`,
                ),
                fix: `${t(`Remove the extra wire at ${terminals[0]}.`, `Tháo dây thừa tại ${terminals[0]}.`)} ${pick(LOOP_ORDER, isVi)}`,
            };
        case 'PART_NOT_IN_LOOP':
            return {
                severity: 'warning',
                title: t(
                    `${sentenceCase(part)} is not in the loop`,
                    `${sentenceCase(part)} chưa nằm trong mạch chính`,
                ),
                explanation:
                    problem.part === 'switch'
                        ? t(
                              'The loop closes without passing through switch K, so the current could not be switched off.',
                              'Mạch khép kín mà không đi qua khóa K, nên không thể ngắt dòng điện.',
                          )
                        : problem.part === 'ammeter'
                          ? t(
                                'The current does not pass through the ammeter, so it would read 0 mA.',
                                'Dòng điện không đi qua ampe kế nên ampe kế sẽ chỉ 0 mA.',
                            )
                          : t(
                                'The current does not pass through the conductor, so you would not be measuring it.',
                                'Dòng điện không đi qua vật dẫn nên phép đo không phải của vật dẫn.',
                            ),
                fix: `${t(`Open the loop at one point and insert ${part} there.`, `Tách mạch chính tại một điểm và lắp ${part} vào đó.`)} ${pick(LOOP_ORDER, isVi)}`,
            };
        case 'SOURCE_REVERSED':
            return {
                severity: 'warning',
                title: t('Source leads swapped', 'Hai dây ở nguồn bị đổi chỗ'),
                explanation: t(
                    'Current reaches both meters from the wrong side, so both needles would deflect below zero.',
                    'Dòng điện đi vào cả hai đồng hồ từ phía ngược lại, nên cả hai kim sẽ lệch về phía dưới số 0.',
                ),
                fix: t(
                    'Swap the two wires on the source: the red (+) terminal leads to switch K, the black (−) terminal to the conductor.',
                    'Đổi chỗ hai dây ở nguồn: chốt + (đỏ) nối tới khóa K, chốt − (đen) nối tới vật dẫn.',
                ),
            };
        case 'AMMETER_REVERSED':
            return {
                severity: 'warning',
                title: t('Ammeter connected backwards', 'Ampe kế mắc ngược cực'),
                explanation: t(
                    'Current enters the ammeter at its black (−) terminal, so the needle would deflect below zero.',
                    'Dòng điện đi vào ampe kế từ chốt − (đen), nên kim sẽ lệch về phía dưới số 0.',
                ),
                fix: t(
                    'Swap the two wires on the ammeter: the wire coming from the source + side (switch K) goes to the red (+) terminal, the black (−) terminal goes towards the conductor.',
                    'Đổi chỗ hai dây ở ampe kế: dây đi từ phía cực + của nguồn (khóa K) cắm vào chốt + (đỏ), chốt − (đen) nối về phía vật dẫn.',
                ),
            };
        case 'VOLTMETER_UNCONNECTED':
            return {
                severity: 'info',
                title: t('Voltmeter not connected yet', 'Vôn kế chưa được nối'),
                explanation: t(
                    `${sentenceCase(terminals.join(' and '))} ${terminals.length > 1 ? 'have' : 'has'} no wire, so U cannot be measured.`,
                    `${sentenceCase(terminals.join(' và '))} chưa có dây nối, nên chưa đo được U.`,
                ),
                fix: pick(VOLTMETER_RULE, isVi),
            };
        case 'VOLTMETER_MISPLACED': {
            const across =
                problem.across === 'nothing'
                    ? t(
                          'a single point (both terminals are joined)',
                          'một điểm duy nhất (hai chốt bị nối chung)',
                      )
                    : problem.across === 'ammeter+conductor'
                      ? t('the ammeter and the conductor together', 'cả ampe kế và vật dẫn')
                      : pick(PART[problem.across as CircuitPart], isVi);
            return {
                severity: 'warning',
                title: t('Voltmeter in the wrong place', 'Vôn kế mắc sai vị trí'),
                explanation: t(
                    `The voltmeter is connected across ${across}, so it does not measure the voltage U across the conductor.`,
                    `Vôn kế đang mắc vào hai đầu ${across}, nên không đo hiệu điện thế U giữa hai đầu vật dẫn.`,
                ),
                fix: pick(VOLTMETER_RULE, isVi),
            };
        }
        case 'VOLTMETER_REVERSED':
            return {
                severity: 'warning',
                title: t('Voltmeter connected backwards', 'Vôn kế mắc ngược cực'),
                explanation: t(
                    'Its red (+) terminal is on the conductor’s lower-potential side, so the needle would deflect below zero.',
                    'Chốt + (đỏ) đang nối với đầu có điện thế thấp của vật dẫn, nên kim sẽ lệch về phía dưới số 0.',
                ),
                fix: t('Swap the two wires on the voltmeter.', 'Đổi chỗ hai dây cắm ở vôn kế.'),
            };
    }
}

const REQUIREMENT: Record<StepRequirement, Copy> = {
    OPEN_SWITCH: ['Open switch K.', 'Hãy ngắt khóa K.'],
    CLOSE_SWITCH: ['Close switch K.', 'Hãy đóng khóa K.'],
    SOURCE_TO_ZERO: ['Return the source to 0 V.', 'Hãy đưa nguồn về 0 V.'],
    SELECT_X: ['Put conductor X on the board.', 'Hãy chọn vật dẫn X.'],
    SELECT_Y: ['Replace X with conductor Y.', 'Hãy thay bằng vật dẫn Y.'],
    FIX_CIRCUIT: [
        'Finish the wiring so that the circuit check passes.',
        'Hãy nối dây cho đúng để mạch đạt kiểm tra.',
    ],
    RECORD_X: [
        'Record all five settings for conductor X.',
        'Hãy ghi đủ 5 mức điện áp cho vật dẫn X.',
    ],
    RECORD_Y: [
        'Record all five settings for conductor Y.',
        'Hãy ghi đủ 5 mức điện áp cho vật dẫn Y.',
    ],
};

export function requirementText(req: StepRequirement | null | undefined, isVi: boolean): string {
    return req ? pick(REQUIREMENT[req], isVi) : '';
}

export function noticeText(notice: OhmsNotice, isVi: boolean): string {
    const v = notice.targetVoltageV?.toFixed(0);
    switch (notice.code) {
        case 'SWITCH_MUST_BE_OPEN':
            return isVi
                ? 'Ngắt khóa K trước khi nối/tháo dây hoặc đổi vật dẫn.'
                : 'Open switch K before changing wires or the conductor.';
        case 'SOURCE_MUST_BE_ZERO':
            return isVi
                ? 'Đưa nguồn về 0 V trước khi đổi vật dẫn.'
                : 'Return the source to 0 V before changing the conductor.';
        case 'CONDUCTOR_LOCKED':
            return isVi
                ? `Ở bước này phải dùng vật dẫn ${notice.conductor}. Làm xong bước hiện tại trước.`
                : `This step uses conductor ${notice.conductor}. Finish the current step first.`;
        case 'CIRCUIT_NOT_READY': {
            // Name the exact problem and its fix, not just "the circuit is not ready".
            const detail = notice.problem ? problemCopy(notice.problem, isVi) : null;
            if (detail)
                return isVi
                    ? `Chưa đóng được khóa K — ${detail.title}. ${detail.fix}`
                    : `Switch K cannot close — ${detail.title}. ${detail.fix}`;
            return isVi
                ? `Chưa đóng được khóa K: ${issueText(notice.issue, true)}.`
                : `Switch K cannot close: ${issueText(notice.issue, false)}.`;
        }
        case 'SWITCH_NOT_IN_THIS_STEP':
            return isVi
                ? `Chưa được đóng khóa K ở bước này. ${requirementText(notice.requirement, true)} Rồi bấm "Tiếp theo".`
                : `Switch K stays open in this step. ${requirementText(notice.requirement, false)} Then select Next step.`;
        case 'RECORD_NOT_IN_THIS_STEP':
            return isVi
                ? 'Chỉ ghi số liệu ở bước đo vật dẫn X (bước 3) và vật dẫn Y (bước 5).'
                : 'Readings are recorded only in the measuring steps (3 for X, 5 for Y).';
        case 'RECORD_SWITCH_OPEN':
            return isVi
                ? 'Khóa K đang mở nên chưa có dòng điện. Đóng khóa K để đo.'
                : 'Switch K is open, so no current flows. Close it to measure.';
        case 'RECORD_INVALID_READING':
            return isVi
                ? 'Số chỉ chưa hợp lệ (U = 0 hoặc I = 0). Tăng nguồn đến mức cần đo.'
                : 'The reading is not valid yet (U = 0 or I = 0). Raise the source to the planned setting.';
        case 'WRONG_VOLTAGE':
            return isVi
                ? `Mức điện áp kế tiếp là ${v} V. Chỉnh nguồn đúng ${v} V rồi mới ghi.`
                : `The next planned setting is ${v} V. Set the source to ${v} V before recording.`;
        case 'SERIES_COMPLETE':
            return isVi
                ? `Đã đủ 5 mức cho vật dẫn ${notice.conductor}. Bấm "Tiếp theo".`
                : `All five settings for conductor ${notice.conductor} are recorded. Select Next step.`;
        case 'PROVISIONAL_PENDING':
            return isVi
                ? 'Đang có một dòng số liệu tạm. Bấm "Xác nhận" hoặc "Đo lại" trước khi thay đổi dụng cụ hoặc ghi tiếp.'
                : 'A provisional reading is waiting. Select Confirm or Measure again before changing the apparatus or recording another reading.';
        case 'NO_PROVISIONAL':
            return isVi ? 'Không có dòng số liệu tạm nào.' : 'There is no provisional reading.';
        case 'STEP_INCOMPLETE':
            return isVi
                ? `Bước này chưa xong. ${requirementText(notice.requirement, true)}`
                : `This step is not complete. ${requirementText(notice.requirement, false)}`;
        case 'ALREADY_ASSESSED':
            return isVi
                ? 'Bài thực hành đã được chấm đạt; số liệu được giữ nguyên.'
                : 'This Guided attempt has passed; its readings are kept unchanged.';
    }
}

export function submitBlockText(block: OhmsSubmitBlock, missing: number, isVi: boolean): string {
    switch (block) {
        case 'SERIES_X_INCOMPLETE':
            return isVi
                ? 'Chưa đủ 5 mức điện áp cho vật dẫn X. Quay lại bàn thí nghiệm để đo tiếp.'
                : 'Conductor X does not have all five settings yet. Return to the bench to finish it.';
        case 'SERIES_Y_INCOMPLETE':
            return isVi
                ? 'Chưa đủ 5 mức điện áp cho vật dẫn Y. Quay lại bàn thí nghiệm để đo tiếp.'
                : 'Conductor Y does not have all five settings yet. Return to the bench to finish it.';
        case 'CONCLUSIONS_MISSING':
            return isVi
                ? `Còn ${missing} câu chưa trả lời.`
                : `${missing} ${missing === 1 ? 'answer is' : 'answers are'} still missing.`;
    }
}
