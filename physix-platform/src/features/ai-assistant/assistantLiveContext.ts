/**
 * Live context and suggestion rules of the contextual AI assistant
 * (SCRUM-94; SAD v2.7.1 §4.4.5, Tables AI-A, AI-B and AI-C).
 *
 * buildContext: copies the fields of Table AI-A from the experiment state as
 * displayed. It never computes, estimates or completes a measurement, and an
 * Open Lab context never carries a Guided step.
 *
 * validateSuggestion: the safety barrier. A suggested change is applied only
 * after the learner confirms it AND it passes the allow-list, the parameter
 * bounds, the lock state and the Guided step gate against the live state. The
 * change then goes through the experiment's normal command (the same one the
 * learner's own input uses), so the simulation validates it once more.
 */
import {
    FAULT_DESCRIPTIONS,
    GUIDED_STEP_COUNT,
    OHMS_LAW_STEPS,
    type OhmsLawSnapshot,
    type OhmsLawTrialPoint,
    POINTS_PER_SERIES,
    seriesPoints,
} from '@/experiments/ohms-law';
import {
    GUIDED_OSCILLATION_COUNT,
    GUIDED_TRIAL_PLAN,
    kilogramsToGrams,
    type LabMode,
    type PendulumSnapshot,
    type PendulumTrialRecord,
    radToDeg,
    type TrialPhase,
} from '@/experiments/simple-pendulum';
import {
    type AssistantLocale,
    type LiveAssistantContext,
    type SuggestedAction,
    withRevision,
} from '@/services/aiAssistantService';

/** Version of the experiment definitions the context describes (traceability of answers). */
export const PENDULUM_CONTEXT_VERSION = 'simple-pendulum@1.1';
export const OHMS_LAW_CONTEXT_VERSION = 'ohms-law@1.1';

export type SuggestionCheck =
    | { readonly ok: true }
    | {
          readonly ok: false;
          readonly code: 'LOCKED' | 'STALE' | 'INVALID_SUGGESTION';
          readonly reason: string;
      };

const fail = (
    code: 'LOCKED' | 'STALE' | 'INVALID_SUGGESTION',
    reason: string,
): SuggestionCheck => ({
    ok: false,
    code,
    reason,
});

const pick = (locale: AssistantLocale) => (en: string, vi: string) => (locale === 'vi' ? vi : en);

const round = (value: number, digits: number) => Number(value.toFixed(digits));

function staleOrForeign(
    action: SuggestedAction,
    experimentId: SuggestedAction['experimentId'],
    revision: number,
    tr: (en: string, vi: string) => string,
): SuggestionCheck | null {
    if (action.experimentId !== experimentId)
        return fail(
            'INVALID_SUGGESTION',
            tr('it belongs to another experiment.', 'gợi ý thuộc thí nghiệm khác.'),
        );
    if (action.contextRevision !== revision)
        return fail(
            'STALE',
            tr(
                'the experiment has changed since this answer. Ask again for an up-to-date suggestion.',
                'thí nghiệm đã thay đổi sau câu trả lời này. Hãy hỏi lại để nhận gợi ý mới.',
            ),
        );
    return null;
}

// ---------------------------------------------------------------------------
// Simple Pendulum
// ---------------------------------------------------------------------------

export interface PendulumAssistantState {
    readonly mode: LabMode;
    readonly snapshot: PendulumSnapshot;
    readonly phase: TrialPhase;
    /** Confirmed rows of the current mode. */
    readonly records: readonly PendulumTrialRecord[];
    /** Guided attempt submitted (assessment exists). */
    readonly submitted: boolean;
    readonly locale: AssistantLocale;
}

function pendulumRow(record: PendulumTrialRecord) {
    return {
        trial: record.trial,
        lengthM: round(record.lengthM, 2),
        massG: round(kilogramsToGrams(record.massKg), 0),
        releaseAngleDeg: round(Math.abs(radToDeg(record.releaseAngleRad)), 1),
        oscillations: record.oscillationCount,
        timeS: round(record.elapsedS, 3),
        periodS: round(record.elapsedS / record.oscillationCount, 3),
    };
}

export function buildPendulumContext(state: PendulumAssistantState): LiveAssistantContext {
    const { mode, snapshot, phase, records, submitted, locale } = state;
    const tr = pick(locale);
    const guided = mode === 'guided';
    const complete = guided && (records.length >= GUIDED_TRIAL_PLAN.length || submitted);
    const target = GUIDED_TRIAL_PLAN[Math.min(records.length, GUIDED_TRIAL_PLAN.length - 1)];
    const released = snapshot.releaseAngleRad !== null;
    const reading = snapshot.stopwatch.readingS;
    return withRevision({
        experimentId: 'simple-pendulum',
        experimentVersion: PENDULUM_CONTEXT_VERSION,
        labMode: guided ? 'guided' : 'open-lab',
        ...(guided
            ? {
                  guidedStep: complete
                      ? {
                            index: GUIDED_TRIAL_PLAN.length,
                            title: tr(
                                'All six trials confirmed – conclusions and results',
                                'Đã ghi đủ sáu lượt đo – kết luận và kết quả',
                            ),
                        }
                      : {
                            index: target.trial,
                            title: tr(
                                `Trial ${target.trial} of 6 – ${target.lengthM.toFixed(2)} m, ${kilogramsToGrams(target.massKg).toFixed(0)} g, release ${target.releaseAngleDeg}°`,
                                `Lượt ${target.trial}/6 – ${target.lengthM.toFixed(2)} m, ${kilogramsToGrams(target.massKg).toFixed(0)} g, góc thả ${target.releaseAngleDeg}°`,
                            ),
                            detail: tr(
                                `Time ${GUIDED_OSCILLATION_COUNT} complete oscillations with the manual stopwatch.`,
                                `Tự bấm giờ cho ${GUIDED_OSCILLATION_COUNT} dao động toàn phần.`,
                            ),
                        },
              }
            : {}),
        settings: {
            lengthM: round(snapshot.parameters.lengthM, 2),
            massG: round(kilogramsToGrams(snapshot.parameters.massKg), 0),
            ...(released
                ? { releaseAngleDeg: round(Math.abs(radToDeg(snapshot.releaseAngleRad ?? 0)), 1) }
                : {}),
        },
        // Only what an instrument shows right now; no simulated period is ever sent.
        readings:
            phase === 'released' || phase === 'timing'
                ? { stopwatchS: round(reading, 2), stopwatch: snapshot.stopwatch.state }
                : {},
        pendingReading:
            phase === 'provisional'
                ? {
                      status: 'provisional – not confirmed',
                      timeS: round(reading, 3),
                      oscillations: GUIDED_OSCILLATION_COUNT,
                  }
                : null,
        confirmedTrials: records.map(pendulumRow),
        interactionState: {
            phase,
            locked: phase === 'armed' || phase === 'released' || phase === 'timing',
            confirmedTrials: records.length,
            guidedComplete: complete,
        },
        locale,
    });
}

/** Table AI-B and AI-C for the Simple Pendulum. */
export function validatePendulumSuggestion(
    action: SuggestedAction,
    state: PendulumAssistantState,
    revision: number,
): SuggestionCheck {
    const tr = pick(state.locale);
    const foreign = staleOrForeign(action, 'simple-pendulum', revision, tr);
    if (foreign) return foreign;
    const { phase, mode, records, submitted } = state;
    if (phase === 'armed' || phase === 'released' || phase === 'timing')
        return fail(
            'LOCKED',
            tr(
                'Measurement in progress. The assistant is available again after you stop the stopwatch.',
                'Đang đo. Trợ lí dùng lại được sau khi em dừng đồng hồ.',
            ),
        );
    if (phase === 'provisional')
        return fail(
            'LOCKED',
            tr(
                'Confirm or retry the current reading first.',
                'Hãy ghi nhận hoặc đo lại số liệu hiện tại trước.',
            ),
        );
    if (phase !== 'setup')
        return fail(
            'LOCKED',
            tr('Settings cannot be changed right now.', 'Lúc này không thể đổi thông số.'),
        );
    const guided = mode === 'guided';
    if (guided && (submitted || records.length >= GUIDED_TRIAL_PLAN.length))
        return fail(
            'LOCKED',
            tr(
                'The Guided procedure is complete; confirmed records are not changed.',
                'Phần có hướng dẫn đã hoàn thành; số liệu đã ghi không thay đổi.',
            ),
        );
    const value = action.value;
    if (typeof value !== 'number')
        return fail(
            'INVALID_SUGGESTION',
            tr('the value is not a number.', 'giá trị không phải là số.'),
        );
    const target = GUIDED_TRIAL_PLAN[Math.min(records.length, GUIDED_TRIAL_PLAN.length - 1)];
    if (action.parameterKey === 'lengthM') {
        if (value < 0.2 - 1e-9 || value > 1.5 + 1e-9)
            return fail(
                'INVALID_SUGGESTION',
                tr('Allowed range: 0.20–1.50 m.', 'Phạm vi cho phép: 0,20–1,50 m.'),
            );
        if (guided && Math.abs(value - target.lengthM) > 1e-9)
            return fail(
                'INVALID_SUGGESTION',
                tr(
                    `trial ${target.trial} uses a length of ${target.lengthM.toFixed(2)} m.`,
                    `lượt ${target.trial} dùng chiều dài ${target.lengthM.toFixed(2)} m.`,
                ),
            );
        return { ok: true };
    }
    if (action.parameterKey === 'massKg') {
        if (value < 0.05 - 1e-9 || value > 0.2 + 1e-9)
            return fail(
                'INVALID_SUGGESTION',
                tr('Allowed range: 50–200 g.', 'Phạm vi cho phép: 50–200 g.'),
            );
        if (guided && Math.abs(value - target.massKg) > 1e-9)
            return fail(
                'INVALID_SUGGESTION',
                tr(
                    `trial ${target.trial} uses a mass of ${kilogramsToGrams(target.massKg).toFixed(0)} g.`,
                    `lượt ${target.trial} dùng khối lượng ${kilogramsToGrams(target.massKg).toFixed(0)} g.`,
                ),
            );
        return { ok: true };
    }
    return fail(
        'INVALID_SUGGESTION',
        tr('the assistant cannot change this setting.', 'trợ lí không được đổi thông số này.'),
    );
}

// ---------------------------------------------------------------------------
// Ohm's Law
// ---------------------------------------------------------------------------

export interface OhmsAssistantState {
    readonly snapshot: OhmsLawSnapshot;
    readonly guided: boolean;
    readonly locale: AssistantLocale;
}

function ohmRow(point: OhmsLawTrialPoint) {
    return {
        conductor: point.conductor,
        sourceV: round(point.targetVoltageV, 1),
        U_V: round(point.measuredVoltageV, 2),
        I_mA: round(point.measuredCurrentMA, 1),
        I_A: round(point.measuredCurrentA, 4),
    };
}

export function buildOhmsLawContext({
    snapshot,
    guided,
    locale,
}: OhmsAssistantState): LiveAssistantContext {
    const tr = pick(locale);
    const { analysis } = snapshot;
    const step = OHMS_LAW_STEPS[snapshot.guidedStep - 1] ?? OHMS_LAW_STEPS[0];
    const fault = FAULT_DESCRIPTIONS[analysis.faultCode];
    const live = snapshot.switchClosed && analysis.isValid;
    const recorded = (id: 'X' | 'Y') => seriesPoints(snapshot.recordedPoints, id).length;
    return withRevision({
        experimentId: 'ohms-law',
        experimentVersion: OHMS_LAW_CONTEXT_VERSION,
        labMode: guided ? 'guided' : 'open-lab',
        ...(guided
            ? {
                  guidedStep: {
                      index: snapshot.guidedStep,
                      title: tr(step.titleEn, step.titleVi),
                      detail: tr(
                          `Step ${snapshot.guidedStep} of ${GUIDED_STEP_COUNT}. Confirmed points: X ${recorded('X')}/${POINTS_PER_SERIES}, Y ${recorded('Y')}/${POINTS_PER_SERIES}.${snapshot.nextTargetVoltageV !== null ? ` Next planned source setting: ${snapshot.nextTargetVoltageV} V.` : ''}`,
                          `Bước ${snapshot.guidedStep}/${GUIDED_STEP_COUNT}. Số điểm đã xác nhận: X ${recorded('X')}/${POINTS_PER_SERIES}, Y ${recorded('Y')}/${POINTS_PER_SERIES}.${snapshot.nextTargetVoltageV !== null ? ` Mức nguồn kế tiếp: ${snapshot.nextTargetVoltageV} V.` : ''}`,
                      ),
                  },
              }
            : {}),
        settings: {
            conductor: snapshot.conductor,
            nominalResistanceOhm: snapshot.conductor === 'X' ? 20 : 100,
            sourceVoltageV: round(snapshot.voltageSupplyV, 1),
            switchK: snapshot.switchClosed ? 'closed' : 'open',
            wiring:
                analysis.faultCode !== 'NONE' && analysis.faultCode !== 'SWITCH_OPEN'
                    ? tr(fault.titleEn, fault.titleVi)
                    : snapshot.readiness.ready
                      ? 'complete'
                      : 'incomplete',
            meters: snapshot.realisticMeters ? 'realistic internal resistance' : 'ideal',
        },
        // Meter readings only while the circuit is closed and valid, as displayed.
        readings: live
            ? {
                  voltmeterV: round(analysis.voltageV, 2),
                  ammeterMA: round(analysis.currentMA, 1),
                  ammeterA: round(analysis.currentA, 4),
              }
            : {},
        pendingReading: snapshot.provisionalPoint
            ? { status: 'provisional – not confirmed', ...ohmRow(snapshot.provisionalPoint) }
            : null,
        confirmedTrials: snapshot.recordedPoints.map(ohmRow),
        interactionState: {
            pendingRow: snapshot.provisionalPoint !== null,
            switchClosed: snapshot.switchClosed,
            guidedComplete: snapshot.guidedLocked,
            stepCompleted: snapshot.stepCompleted,
            locked: false,
        },
        locale,
    });
}

/** Table AI-B and AI-C for Ohm's Law. */
export function validateOhmsLawSuggestion(
    action: SuggestedAction,
    { snapshot, guided, locale }: OhmsAssistantState,
    revision: number,
): SuggestionCheck {
    const tr = pick(locale);
    const foreign = staleOrForeign(action, 'ohms-law', revision, tr);
    if (foreign) return foreign;
    if (snapshot.provisionalPoint)
        return fail(
            'LOCKED',
            tr(
                'Confirm or measure again the pending row first.',
                'Hãy xác nhận hoặc đo lại dòng đang chờ trước.',
            ),
        );
    if (guided && snapshot.guidedLocked)
        return fail(
            'LOCKED',
            tr(
                'The Guided procedure is complete; confirmed records are not changed.',
                'Phần có hướng dẫn đã hoàn thành; số liệu đã ghi không thay đổi.',
            ),
        );
    if (action.parameterKey === 'sourceVoltageV') {
        const value = action.value;
        if (typeof value !== 'number')
            return fail(
                'INVALID_SUGGESTION',
                tr('the value is not a number.', 'giá trị không phải là số.'),
            );
        if (value < 0 || value > 12)
            return fail(
                'INVALID_SUGGESTION',
                tr('Allowed range: 0–12 V.', 'Phạm vi cho phép: 0–12 V.'),
            );
        if (guided) {
            if (snapshot.guidedStep !== 3 && snapshot.guidedStep !== 5)
                return fail(
                    'INVALID_SUGGESTION',
                    tr(
                        'the source voltage is set only in Guided steps 3 and 5.',
                        'điện áp nguồn chỉ được đặt ở bước 3 và bước 5.',
                    ),
                );
            const next = snapshot.nextTargetVoltageV;
            if (next === null || Math.abs(value - next) > 0.05)
                return fail(
                    'INVALID_SUGGESTION',
                    next === null
                        ? tr('this series is already complete.', 'dãy đo này đã đủ điểm.')
                        : tr(
                              `the next planned setting is ${next} V.`,
                              `mức điện áp kế tiếp là ${next} V.`,
                          ),
                );
        }
        return { ok: true };
    }
    if (action.parameterKey === 'conductor') {
        if (action.value !== 'X' && action.value !== 'Y')
            return fail('INVALID_SUGGESTION', tr('unknown conductor.', 'vật dẫn không hợp lệ.'));
        if (snapshot.switchClosed)
            return fail(
                'LOCKED',
                tr(
                    'Open switch K before changing the conductor.',
                    'Mở khóa K trước khi đổi vật dẫn.',
                ),
            );
        if (guided) {
            const allowed =
                (snapshot.guidedStep === 1 && action.value === 'X') ||
                (snapshot.guidedStep === 4 && action.value === 'Y');
            if (!allowed)
                return fail(
                    'INVALID_SUGGESTION',
                    tr(
                        'in the Guided procedure conductor X is used in step 1 and conductor Y from step 4.',
                        'trong phần có hướng dẫn, vật dẫn X dùng ở bước 1 và vật dẫn Y từ bước 4.',
                    ),
                );
        }
        return { ok: true };
    }
    return fail(
        'INVALID_SUGGESTION',
        tr('the assistant cannot change this setting.', 'trợ lí không được đổi thông số này.'),
    );
}

/** "Length 0.80 m → 0.50 m" for the suggestion card. */
export function describeSuggestion(
    action: SuggestedAction,
    current: Readonly<Record<string, string | number | boolean | null>>,
    locale: AssistantLocale,
): string {
    const tr = pick(locale);
    switch (action.parameterKey) {
        case 'lengthM':
            return `${tr('Length', 'Chiều dài')} ${Number(current.lengthM).toFixed(2)} m → ${Number(action.value).toFixed(2)} m`;
        case 'massKg':
            return `${tr('Mass', 'Khối lượng')} ${current.massG} g → ${kilogramsToGrams(Number(action.value)).toFixed(0)} g`;
        case 'sourceVoltageV':
            return `${tr('Source voltage', 'Điện áp nguồn')} ${Number(current.sourceVoltageV).toFixed(1)} V → ${Number(action.value).toFixed(1)} V`;
        case 'conductor':
            return `${tr('Conductor', 'Vật dẫn')} ${current.conductor} → ${action.value} (${action.value === 'X' ? '20 Ω' : '100 Ω'})`;
    }
}
