import { useLocale } from '@/content/localize';
import {
    FAULT_DESCRIPTIONS,
    GUIDED_STEP_COUNT,
    OHMS_LAW_STEPS,
    type OhmsLawSnapshot,
    POINTS_PER_SERIES,
    seriesPoints,
} from '@/experiments/ohms-law';

import {
    buildOhmsLawContext,
    describeSuggestion,
    type OhmsAssistantState,
    validateOhmsLawSuggestion,
} from './assistantLiveContext';
import AssistantPanel, { type LiveAssistantBinding } from './AssistantPanel';

/**
 * Ohm's Law assistant (Level 2 AI requirement for both demos). It reads the
 * authoritative snapshot (Guided step, wiring check, switch, source, conductor,
 * provisional and confirmed rows). Suggested topics answer from built-in
 * guidance; typed questions go with that live context to GPT-4o mini through
 * the PhysiX server (SCRUM-94).
 *
 * It is advisory only: it never wires, switches, sets the source, records,
 * confirms or deletes readings, completes a step or unlocks Open Lab. Those
 * actions stay with the learner and the experiment's own validation (the AI
 * restrictions of SCRUM-94 and Use-Case Specification v3.0). The only changes
 * it may propose are the source voltage and the conductor (Table AI-C); they
 * are applied through the simulation's own commands after Apply.
 */
export default function OhmsLawAssistant({
    snapshot,
    guided,
    onClose,
    onSetVoltage,
    onSetConductor,
}: {
    snapshot: OhmsLawSnapshot;
    guided: boolean;
    onClose: () => void;
    /** The workspace's normal commands; return false when the simulation refuses. */
    onSetVoltage?: (volts: number) => boolean;
    onSetConductor?: (conductor: 'X' | 'Y') => boolean;
}) {
    const { locale } = useLocale();
    const state: OhmsAssistantState = { snapshot, guided, locale };
    const context = buildOhmsLawContext(state);
    const live: LiveAssistantBinding = {
        context,
        questionLock: null, // Table AI-B: questions are always allowed in Ohm's Law.
        validate: (action) => validateOhmsLawSuggestion(action, state, context.contextRevision),
        apply: (action) =>
            action.parameterKey === 'sourceVoltageV' && typeof action.value === 'number'
                ? (onSetVoltage?.(action.value) ?? false)
                : action.parameterKey === 'conductor' &&
                    (action.value === 'X' || action.value === 'Y')
                  ? (onSetConductor?.(action.value) ?? false)
                  : false,
        describe: (action) => describeSuggestion(action, context.settings, locale),
    };
    const vi = locale === 'vi';
    const tr = (en: string, viText: string) => (vi ? viText : en);

    const step = OHMS_LAW_STEPS[snapshot.guidedStep - 1] ?? OHMS_LAW_STEPS[0];
    const fault = FAULT_DESCRIPTIONS[snapshot.analysis.faultCode];
    const confirmed = (id: 'X' | 'Y') => seriesPoints(snapshot.recordedPoints, id).length;

    const topicNext = tr('What should I do next?', 'Tiếp theo em cần làm gì?');
    const topicMeters = tr('How do I connect the meters?', 'Mắc ampe kế và vôn kế thế nào?');
    const topicReading = tr(
        'Why is my reading not exactly U/R?',
        'Vì sao số đo không đúng bằng U/R?',
    );
    const topicGraph = tr('What should the I–U graph show?', 'Đồ thị I–U cho biết điều gì?');

    const nextStep = (): string => {
        if (snapshot.provisionalPoint)
            return tr(
                'Your reading is provisional. Check U and I, then select Confirm to store it, or Measure again to discard only this row. The bench stays locked until you choose.',
                'Số liệu vừa ghi đang ở trạng thái tạm. Kiểm tra U và I, chọn Xác nhận để lưu hoặc Đo lại để bỏ riêng dòng này. Bàn thí nghiệm bị khóa cho đến khi em chọn.',
            );
        if (snapshot.analysis.faultCode !== 'NONE' && snapshot.analysis.faultCode !== 'SWITCH_OPEN')
            return `${vi ? fault.titleVi : fault.titleEn}. ${vi ? fault.remediationVi : fault.remediationEn}`;
        if (!guided)
            return tr(
                'In Open Lab you choose the wiring, source voltage and conductor within the supported range. Open switch K before changing wires, then record readings to build your own I–U table.',
                'Trong phòng thí nghiệm mở, em tự chọn cách mắc, điện áp nguồn và vật dẫn trong phạm vi hỗ trợ. Mở khóa K trước khi đổi dây, rồi ghi số liệu để lập bảng I–U của riêng em.',
            );
        const instruction = vi ? step.instructionVi : step.instructionEn;
        const progress =
            snapshot.nextTargetVoltageV !== null
                ? tr(
                      ` Next planned setting: ${snapshot.nextTargetVoltageV} V (conductor ${snapshot.conductor}: ${confirmed(snapshot.conductor)}/${POINTS_PER_SERIES} confirmed).`,
                      ` Mức điện áp kế tiếp: ${snapshot.nextTargetVoltageV} V (vật dẫn ${snapshot.conductor}: đã xác nhận ${confirmed(snapshot.conductor)}/${POINTS_PER_SERIES}).`,
                  )
                : '';
        return `${tr('Step', 'Bước')} ${snapshot.guidedStep}/${GUIDED_STEP_COUNT}: ${instruction}${progress}`;
    };

    const answerFor = (topic: string): string => {
        if (topic === topicMeters)
            return tr(
                'Put the ammeter in series, so the same current flows through it and the conductor. Put the voltmeter in parallel across the conductor, with its + terminal toward the + side of the source. Open switch K before changing any wire.',
                'Mắc ampe kế nối tiếp để cùng dòng điện chạy qua ampe kế và vật dẫn. Mắc vôn kế song song với vật dẫn, chốt + hướng về cực + của nguồn. Mở khóa K trước khi thay đổi dây nối.',
            );
        if (topic === topicReading)
            return tr(
                'With "Realistic meter internal resistance" on, the ammeter (0.05 Ω) and the wires add a small series resistance and the voltmeter (10 MΩ) draws a tiny current, so U/I differs from the nominal 20 Ω or 100 Ω by well under 1 %. A larger difference usually means a wiring or setting problem. Compare the slope of your confirmed points rather than single readings.',
                'Khi bật "Mô phỏng điện trở trong thực tế của đồng hồ", ampe kế (0,05 Ω) và dây nối thêm một điện trở nhỏ nối tiếp, vôn kế (10 MΩ) có dòng rất nhỏ chạy qua, nên U/I lệch khỏi 20 Ω hoặc 100 Ω danh định dưới 1 %. Nếu lệch nhiều hơn, thường là do cách mắc hoặc mức điện áp chưa đúng. Hãy so sánh độ dốc của các điểm đã xác nhận thay vì từng số đo riêng lẻ.',
            );
        if (topic === topicGraph)
            return tr(
                'For a metallic conductor at constant temperature, the points lie close to a straight line through the origin: I is proportional to U. The steeper line belongs to the smaller resistance. Draw the conclusion from your recorded points.',
                'Với vật dẫn kim loại ở nhiệt độ không đổi, các điểm nằm gần một đường thẳng đi qua gốc tọa độ: I tỉ lệ thuận với U. Đường dốc hơn ứng với điện trở nhỏ hơn. Hãy rút ra kết luận từ chính các điểm em đã ghi.',
            );
        return nextStep();
    };

    return (
        <AssistantPanel
            contextLine={
                guided
                    ? tr(
                          `Ohm’s Law · Guided · Step ${snapshot.guidedStep}/${GUIDED_STEP_COUNT}`,
                          `Định luật Ohm · Có hướng dẫn · Bước ${snapshot.guidedStep}/${GUIDED_STEP_COUNT}`,
                      )
                    : tr('Ohm’s Law · Open Lab', 'Định luật Ohm · Phòng thí nghiệm mở')
            }
            topics={[topicNext, topicMeters, topicReading, topicGraph]}
            answerFor={answerFor}
            onClose={onClose}
            live={live}
        />
    );
}
