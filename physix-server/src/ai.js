// Contextual Level 2 assistant (UC05, SAD v2.7.1 §4.4.5). The provider call is
// optional: without a configured key the server returns deterministic built-in
// guidance, so the lab stays usable offline. The backend is advisory only: it
// never returns a state mutation and never computes physics values for the
// client. A suggested setting change is only a proposal; the browser applies it
// after the learner confirms it and the experiment's own validation accepts it.
import { scrubPii } from './pii.js';

// ---------------------------------------------------------------------------
// Built-in guidance (no provider, provider failure, timeout)
// ---------------------------------------------------------------------------

const BUILT_IN = {
    en: {
        ohmResistance:
            'Conductor X is 20 Ω and conductor Y is 100 Ω. Compare the slope of your U–I graph with those values; realistic meters add a small series resistance.',
        ohmMeters:
            'The ammeter belongs in series and the voltmeter in parallel with the conductor. Open the switch before changing the wiring or the conductor.',
        ohmDefault: (step) =>
            `For Ohm's Law, work through the current guided step (${step}), record at least five U–I pairs, then compare the two conductors. Ask about resistance or meter connections for a more specific hint.`,
        ohmOpen:
            'In Open Lab you choose the wiring, source voltage and conductor within the supported range. Open switch K before changing wires, then record readings to build your own I–U table.',
        period: 'For small angles the period is T = 2π√(l/g). Length changes the period; bob mass does not within the supported range. Use your own six timed trials to check the ratio.',
        timer: 'Run arms the release. Start the stopwatch yourself with T or Start timer, count ten complete oscillations, then stop with T or Stop timer.',
        pendulumDefault: (step) =>
            `Follow the current guided step (${step}) and your recorded observations. The built-in guidance stays available even when the AI provider is offline.`,
        pendulumOpen:
            'In Open Lab you choose the length, mass and release angle within the supported range. Time several complete oscillations yourself and compute T = t/N from your own readings.',
    },
    vi: {
        ohmResistance:
            'Vật dẫn X có điện trở 20 Ω, vật dẫn Y có điện trở 100 Ω. Hãy so sánh độ dốc đồ thị U–I của em với các giá trị này; đồng hồ đo thực tế thêm một điện trở nối tiếp rất nhỏ.',
        ohmMeters:
            'Ampe kế mắc nối tiếp, vôn kế mắc song song với vật dẫn. Mở khóa K trước khi thay đổi dây nối hoặc vật dẫn.',
        ohmDefault: (step) =>
            `Với định luật Ohm, hãy làm theo bước hướng dẫn hiện tại (bước ${step}), ghi ít nhất năm cặp U–I rồi so sánh hai vật dẫn. Hỏi về điện trở hoặc cách mắc đồng hồ để nhận gợi ý cụ thể hơn.`,
        ohmOpen:
            'Trong phòng thí nghiệm mở, em tự chọn cách mắc, điện áp nguồn và vật dẫn trong phạm vi hỗ trợ. Mở khóa K trước khi đổi dây, rồi ghi số liệu để lập bảng I–U của riêng em.',
        period: 'Với góc nhỏ, chu kì là T = 2π√(l/g). Chiều dài làm thay đổi chu kì; khối lượng quả nặng thì không, trong phạm vi hỗ trợ. Hãy dùng chính sáu lượt đo của em để kiểm tra.',
        timer: 'Nút Chuẩn bị chỉ đưa con lắc vào vị trí thả. Em tự bấm đồng hồ bằng phím T hoặc nút Bắt đầu, đếm đủ mười dao động toàn phần rồi bấm T hoặc Dừng.',
        pendulumDefault: (step) =>
            `Hãy làm theo bước hướng dẫn hiện tại (bước ${step}) và các số liệu em đã ghi. Hướng dẫn có sẵn vẫn dùng được khi dịch vụ AI không hoạt động.`,
        pendulumOpen:
            'Trong phòng thí nghiệm mở, em tự chọn chiều dài, khối lượng và góc thả trong phạm vi hỗ trợ. Tự bấm giờ cho nhiều dao động toàn phần và tính T = t/N từ số liệu của em.',
    },
};

export function builtInAnswer({ experimentId, stepIndex, question, locale = 'en', labMode }) {
    const copy = BUILT_IN[locale === 'vi' ? 'vi' : 'en'];
    const text = String(question).toLowerCase();
    const step = stepIndex + 1;
    if (experimentId === 'ohms-law') {
        if (
            text.includes('resist') ||
            text.includes('conductor') ||
            text.includes('điện trở') ||
            text.includes('vật dẫn')
        )
            return copy.ohmResistance;
        if (
            text.includes('meter') ||
            text.includes('ampe') ||
            text.includes('volt') ||
            text.includes('vôn')
        )
            return copy.ohmMeters;
        return labMode === 'open-lab' ? copy.ohmOpen : copy.ohmDefault(step);
    }
    if (
        text.includes('period') ||
        text.includes('chu kì') ||
        text.includes('chu ky') ||
        text.includes('chu kỳ')
    )
        return copy.period;
    if (
        text.includes('timer') ||
        text.includes('đồng hồ') ||
        text.includes('dong ho') ||
        text.includes('bấm giờ')
    )
        return copy.timer;
    return labMode === 'open-lab' ? copy.pendulumOpen : copy.pendulumDefault(step);
}

// ---------------------------------------------------------------------------
// Suggestion allow-list (SAD v2.7.1 Table AI-C)
// ---------------------------------------------------------------------------

/**
 * Settings the assistant may propose, per experiment. The proxy keeps a
 * suggestion only when its key is listed and its value has the right type;
 * range, lock and Guided-step checks happen again in the browser on Apply,
 * against the live experiment state (T-AI-02, T-AI-12).
 */
export const SUGGESTION_ALLOW_LIST = {
    'simple-pendulum': {
        lengthM: { unit: 'm', type: 'number' },
        massKg: { unit: 'kg', type: 'number' },
    },
    'ohms-law': {
        sourceVoltageV: { unit: 'V', type: 'number' },
        conductor: { unit: '', type: 'conductor' },
    },
};

/** Returns a clean suggestedAction or null (INVALID_SUGGESTION is silently dropped; the answer text stays). */
export function sanitizeSuggestion(raw, experimentId) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (raw.actionType !== 'SET_PARAMETER') return null;
    const rule = SUGGESTION_ALLOW_LIST[experimentId]?.[raw.parameterKey];
    if (!rule) return null;
    let value = raw.value;
    if (rule.type === 'number') {
        value = typeof value === 'string' ? Number(value) : value;
        if (typeof value !== 'number' || !Number.isFinite(value)) return null;
    } else if (value !== 'X' && value !== 'Y') return null;
    const reason = typeof raw.reason === 'string' ? raw.reason.trim().slice(0, 300) : '';
    return {
        actionType: 'SET_PARAMETER',
        parameterKey: raw.parameterKey,
        value,
        unit: rule.unit,
        reason,
    };
}

// ---------------------------------------------------------------------------
// Prompt assembly (SAD v2.7.1: assembleSystemPrompt, grounding rules)
// ---------------------------------------------------------------------------

const EXPERIMENT_NAMES = { 'simple-pendulum': 'Simple Pendulum', 'ohms-law': "Ohm's Law" };

export function buildSystemPrompt({ experimentId, labMode, locale }) {
    const keys = Object.entries(SUGGESTION_ALLOW_LIST[experimentId] ?? {})
        .map(([key, rule]) => `${key}${rule.unit ? ` (${rule.unit})` : ' ("X" or "Y")'}`)
        .join(', ');
    return [
        'You are the PhysiX lab assistant for Grade 11 Physics students in Vietnam (Kết nối tri thức textbook, GDPT 2018).',
        `The student is working in the ${EXPERIMENT_NAMES[experimentId]} experiment, ${labMode === 'open-lab' ? 'Open Lab – no Guided step' : 'Guided mode'}.`,
        `Answer in ${locale === 'vi' ? 'Vietnamese, addressing the student as "em"' : 'English'}, in at most 120 words, as pedagogical guidance.`,
        'Grounding rules:',
        '- Quote only values that appear in the experiment context. If a value is not in the context, say it has not been measured yet and explain how to measure it. Never invent, estimate or complete a measurement.',
        '- A pendingReading is provisional: describe it as not yet confirmed, never as a result.',
        "- Do not reveal theoretical periods or expected readings as if they were the student's data.",
        '- You cannot operate the lab: you never start or stop the stopwatch, wire or switch the circuit, record, confirm or delete readings, complete a Guided step or unlock Open Lab. Tell the student which control to use instead.',
        `- You may propose at most one setting change, only when it directly helps the question, using one of: ${keys}. Values use SI units (lengthM in metres, massKg in kilograms). The student must confirm it; it may be rejected.`,
        'Reply with a JSON object only: {"answer": string, "suggestedAction": null | {"actionType": "SET_PARAMETER", "parameterKey": string, "value": number | string, "reason": string}}.',
    ].join('\n');
}

export function buildUserPrompt(request) {
    if (request.contract === 'live') {
        const context = JSON.parse(scrubPii(JSON.stringify(request.context)));
        const empty = !context.confirmedTrials.length && !Object.keys(context.readings).length;
        return [
            `Experiment context (copied from the lab, contextRevision ${request.contextRevision}):`,
            JSON.stringify(context),
            empty ? 'Note: no measurement yet.' : '',
            `Question: ${scrubPii(request.question)}`,
        ]
            .filter(Boolean)
            .join('\n');
    }
    // Build 2 body: { experimentId, stepIndex, question, verifiedStateSummary }.
    return `Experiment: ${request.experimentId}. Guided step: ${request.stepIndex + 1}. Verified state summary: ${scrubPii(JSON.stringify(request.verifiedStateSummary ?? {}))}. Question: ${scrubPii(request.question)}`;
}

// ---------------------------------------------------------------------------
// Provider call
// ---------------------------------------------------------------------------

// AbortSignal.timeout is standard in Node 22 and Workers; keep a fallback for
// runtimes that lack the static helper.
function timeoutSignal(ms) {
    if (typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms);
    const controller = new AbortController();
    setTimeout(() => controller.abort(new DOMException('timeout', 'TimeoutError')), ms);
    return controller.signal;
}

function safeText(value) {
    return typeof value === 'string' ? value.trim().slice(0, 2000) : '';
}

/** Reads the model output: the JSON object we asked for, or plain text as a fallback. */
export function parseProviderContent(content, experimentId) {
    const text = safeText(content);
    if (!text) return null;
    try {
        const parsed = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ''));
        const answer = safeText(parsed?.answer);
        if (!answer) return null;
        return {
            answer,
            suggestedAction: sanitizeSuggestion(parsed.suggestedAction, experimentId),
        };
    } catch {
        return { answer: text, suggestedAction: null };
    }
}

function result(request, fields) {
    return {
        suggestedAction: null,
        error: null,
        ...fields,
        experimentId: request.experimentId,
        ...(request.contract === 'live' ? { contextRevision: request.contextRevision } : {}),
    };
}

/**
 * @returns {Promise<{answer, source: 'provider'|'built-in', degraded: boolean,
 *   suggestedAction: object|null, error: null|'TIMEOUT'|'PROVIDER_ERROR',
 *   experimentId: string, contextRevision?: number}>}
 */
export async function requestAi(request, config, fetchImpl = fetch) {
    const { providerUrl, apiKey, model, timeoutMs } = config.ai;
    if (!providerUrl || !apiKey)
        return result(request, {
            answer: builtInAnswer(request),
            source: 'built-in',
            degraded: false,
        });

    try {
        const systemPrompt = buildSystemPrompt(request);
        const userPrompt = buildUserPrompt(request);
        const isGemini = config.ai.provider === 'gemini';
        const response = await fetchImpl(providerUrl, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                ...(isGemini ? { 'x-goog-api-key': apiKey } : { authorization: `Bearer ${apiKey}` }),
            },
            // Workers supports manual redirects. A 3xx falls through to the
            // failure path below without forwarding the Gemini credential.
            ...(isGemini ? { redirect: 'manual' } : {}),
            body: JSON.stringify(
                isGemini
                    ? {
                          systemInstruction: { parts: [{ text: systemPrompt }] },
                          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
                          generationConfig: {
                              maxOutputTokens: 512,
                              responseMimeType: 'application/json',
                              thinkingConfig: { thinkingLevel: 'MINIMAL' },
                          },
                      }
                    : {
                          model,
                          temperature: 0.2,
                          max_tokens: 400,
                          response_format: { type: 'json_object' },
                          messages: [
                              { role: 'system', content: systemPrompt },
                              { role: 'user', content: userPrompt },
                          ],
                      },
            ),
            signal: timeoutSignal(timeoutMs),
        });
        if (!response.ok) {
            if (isGemini) {
                const { error } = await response.json().catch(() => ({}));
                console.warn('Gemini upstream HTTP failure', {
                    status: response.status,
                    googleStatus: error?.status,
                    reason: Array.isArray(error?.details)
                        ? error.details.find((detail) => detail?.reason)?.reason
                        : undefined,
                    message: typeof error?.message === 'string'
                        ? error.message.replaceAll(apiKey, '[redacted]').slice(0, 300)
                        : undefined,
                });
            }
            throw new Error(`provider status ${response.status}`);
        }
        const payload = await response.json();
        let content = payload?.choices?.[0]?.message?.content;
        if (isGemini) {
            const candidate = payload?.candidates?.[0];
            if (candidate?.finishReason !== 'STOP') {
                console.warn('Gemini response did not complete', {
                    finishReason: candidate?.finishReason,
                    blockReason: payload?.promptFeedback?.blockReason,
                });
                throw new Error('Gemini did not complete');
            }
            content = candidate.content?.parts
                ?.filter((part) => !part.thought)
                .map((part) => part.text)
                .join('');
        }
        const parsed = parseProviderContent(content, request.experimentId);
        if (!parsed) throw new Error('provider returned no content');
        return result(request, { ...parsed, source: 'provider', degraded: false });
    } catch (error) {
        if (config.ai.provider === 'gemini')
            console.warn('Gemini request failed', {
                name: error?.name,
                message: String(error?.message ?? '').replaceAll(apiKey, '[redacted]').slice(0, 300),
            });
        // Provider failure must never block the experiment (UC05 alternative flow 4).
        const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError';
        return result(request, {
            answer: builtInAnswer(request),
            source: 'built-in',
            degraded: true,
            error: timedOut ? 'TIMEOUT' : 'PROVIDER_ERROR',
        });
    }
}
