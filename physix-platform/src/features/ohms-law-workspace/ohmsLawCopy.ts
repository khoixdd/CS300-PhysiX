/**
 * Localized feedback copy for the Ohm's Law workspace and results.
 * Domain code returns codes only; every sentence a student reads lives here.
 */
import type {
    CircuitIssue,
    OhmsNotice,
    OhmsSubmitBlock,
    StepRequirement,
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
};

export function issueText(issue: CircuitIssue | null | undefined, isVi: boolean): string {
    return issue ? pick(ISSUE[issue], isVi) : '';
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
        case 'CIRCUIT_NOT_READY':
            return isVi
                ? `Chưa đóng được khóa K: ${issueText(notice.issue, true)}.`
                : `Switch K cannot close: ${issueText(notice.issue, false)}.`;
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
