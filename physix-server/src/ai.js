// Contextual Level 2 assistant. The provider call is optional: without a
// configured key the server returns deterministic built-in guidance, so the
// lab stays usable offline. The backend is advisory only — it never returns a
// state mutation and never computes physics values for the client.
import { scrubPii } from './pii.js';

export function builtInAnswer({ experimentId, stepIndex, question }) {
    const text = question.toLowerCase();
    if (experimentId === 'ohms-law') {
        if (text.includes('resist') || text.includes('conductor'))
            return 'Conductor X is 20 Ω and conductor Y is 100 Ω. Compare the slope of your U–I graph with those values; realistic meters add a small series resistance.';
        if (text.includes('meter') || text.includes('ampe') || text.includes('volt'))
            return 'The ammeter belongs in series and the voltmeter in parallel with the conductor. Open the switch before changing the wiring or the conductor.';
        return `For Ohm's Law, work through the current guided step (${stepIndex + 1}), record at least five U–I pairs, then compare the two conductors. Ask about resistance or meter connections for a more specific hint.`;
    }
    if (text.includes('period') || text.includes('chu kì') || text.includes('chu ky'))
        return 'For small angles the period is T = 2π√(l/g). Length changes the period; bob mass does not within the supported range. Use your own six timed trials to check the ratio.';
    if (text.includes('timer') || text.includes('đồng hồ') || text.includes('dong ho'))
        return 'Run arms the release. Start the stopwatch yourself with T or Start timer, count ten complete oscillations, then stop with T or Stop timer.';
    return `Follow the current guided step (${stepIndex + 1}) and your recorded observations. The built-in guidance stays available even when the AI provider is offline.`;
}

// AbortSignal.timeout is standard in Node 22 and Workers; keep a fallback for
// runtimes that lack the static helper.
function timeoutSignal(ms) {
    if (typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms);
    const controller = new AbortController();
    setTimeout(() => controller.abort(new Error('timeout')), ms);
    return controller.signal;
}

function safeText(value) {
    return typeof value === 'string' ? value.slice(0, 2000) : '';
}

export async function requestAi(context, config) {
    const { providerUrl, apiKey, model, timeoutMs } = config.ai;
    if (!providerUrl || !apiKey)
        return { answer: builtInAnswer(context), source: 'built-in', degraded: false };

    try {
        const response = await fetch(providerUrl, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model,
                messages: [
                    {
                        role: 'system',
                        content:
                            'You are a Grade 11 Physics lab assistant. Give pedagogical guidance only. Never invent measurements, never change physics state, and keep answers under 200 words.',
                    },
                    {
                        role: 'user',
                        content: `Experiment: ${context.experimentId}. Guided step: ${context.stepIndex + 1}. Verified state summary: ${JSON.stringify(scrubPii(JSON.stringify(context.verifiedStateSummary ?? {})))}. Question: ${scrubPii(context.question)}`,
                    },
                ],
            }),
            signal: timeoutSignal(timeoutMs),
        });
        if (!response.ok) throw new Error(`provider status ${response.status}`);
        const payload = await response.json();
        const answer = safeText(payload?.choices?.[0]?.message?.content);
        if (!answer) throw new Error('provider returned no content');
        return { answer, source: 'provider', degraded: false };
    } catch {
        // Provider failure must never block the experiment.
        return { answer: builtInAnswer(context), source: 'built-in', degraded: true };
    }
}
