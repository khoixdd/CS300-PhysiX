/**
 * SCRUM-94 · Contextual AI assistant (GPT-4o mini through the PhysiX server).
 * SAD v2.7.1 §4.4.5 plans this file for T-AI-04 … T-AI-15 with a mocked fetch:
 * live context (Table AI-A), lock states (Table AI-B), the suggestion
 * allow-list and validation (Table AI-C), request states, stale answers and
 * failure handling, for Pendulum Guided/Open Lab and Ohm's Law Guided/Open Lab.
 */
import '@testing-library/jest-dom/vitest';

import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { OhmsLawSimulation, type OhmsLawSnapshot } from '../../src/experiments/ohms-law';
import {
    degToRad,
    GUIDED_TRIAL_PLAN,
    PendulumSimulation,
    type PendulumSnapshot,
    type PendulumTrialRecord,
} from '../../src/experiments/simple-pendulum';
import {
    buildOhmsLawContext,
    buildPendulumContext,
    describeSuggestion,
    type PendulumAssistantState,
    validateOhmsLawSuggestion,
    validatePendulumSuggestion,
} from '../../src/features/ai-assistant/assistantLiveContext';
import AssistantPanel, {
    type LiveAssistantBinding,
} from '../../src/features/ai-assistant/AssistantPanel';
import {
    askLiveAssistant,
    type LiveAssistantContext,
    type LiveAssistantReply,
    type SuggestedAction,
} from '../../src/services/aiAssistantService';
import { useLocaleStore } from '../../src/store/useLocaleStore';

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

function record(trial: number, elapsedS: number): PendulumTrialRecord {
    const plan = GUIDED_TRIAL_PLAN[trial - 1];
    return {
        trial,
        lengthM: plan.lengthM,
        massKg: plan.massKg,
        releaseAngleRad: degToRad(plan.releaseAngleDeg),
        oscillationCount: 10,
        elapsedS,
    };
}

function pendulumSetup(lengthM = 0.8, massKg = 0.05): PendulumSnapshot {
    return new PendulumSimulation({ lengthM, massKg }).getSnapshot();
}

function pendulumState(overrides: Partial<PendulumAssistantState> = {}): PendulumAssistantState {
    return {
        mode: 'guided',
        snapshot: pendulumSetup(),
        phase: 'setup',
        records: [record(1, 14.21), record(2, 20.11)],
        submitted: false,
        locale: 'en',
        ...overrides,
    };
}

/** Real Ohm's Law simulation driven to Guided step 3 with `points` confirmed X rows. */
function ohmAtStep3(points: number): { sim: OhmsLawSimulation; snapshot: () => OhmsLawSnapshot } {
    const sim = new OhmsLawSimulation('X', 'guided');
    sim.autoWire();
    expect(sim.advanceStep().ok).toBe(true);
    expect(sim.setSwitch(true).ok).toBe(true);
    expect(sim.advanceStep().ok).toBe(true);
    for (const v of [2, 4, 6, 8, 10].slice(0, points)) {
        sim.setVoltageSupply(v);
        expect(sim.recordCurrentPoint()).not.toBeNull();
        expect(sim.confirmProvisional()).not.toBeNull();
    }
    return { sim, snapshot: () => sim.getSnapshot() };
}

function suggestion(
    context: LiveAssistantContext,
    parameterKey: SuggestedAction['parameterKey'],
    value: SuggestedAction['value'],
): SuggestedAction {
    return {
        actionType: 'SET_PARAMETER',
        parameterKey,
        value,
        unit: '',
        reason: 'Suggested for this step.',
        experimentId: context.experimentId,
        contextRevision: context.contextRevision,
    };
}

function jsonResponse(status: number, body: unknown): Response {
    return new Response(JSON.stringify(body), {
        status,
        headers: { 'content-type': 'application/json' },
    });
}

beforeEach(() => {
    useLocaleStore.setState({ locale: 'en' });
});

afterEach(() => {
    cleanup();
    vi.useRealTimers();
});

// ---------------------------------------------------------------------------
// Table AI-A: live context
// ---------------------------------------------------------------------------

describe('live experiment context (Table AI-A)', () => {
    it('T-AI-05 Guided Pendulum: mode, active trial and both confirmed trials, no Ohm fields', () => {
        const context = buildPendulumContext(pendulumState());
        expect(context.experimentId).toBe('simple-pendulum');
        expect(context.labMode).toBe('guided');
        expect(context.guidedStep?.index).toBe(3);
        expect(context.guidedStep?.title).toBe('Trial 3 of 6 – 0.80 m, 50 g, release 10°');
        expect(context.confirmedTrials).toEqual([
            {
                trial: 1,
                lengthM: 0.5,
                massG: 100,
                releaseAngleDeg: 10,
                oscillations: 10,
                timeS: 14.21,
                periodS: 1.421,
            },
            {
                trial: 2,
                lengthM: 1,
                massG: 100,
                releaseAngleDeg: 10,
                oscillations: 10,
                timeS: 20.11,
                periodS: 2.011,
            },
        ]);
        expect(context.settings).toEqual({ lengthM: 0.8, massG: 50 });
        const text = JSON.stringify(context);
        expect(text).not.toMatch(/conductor|voltmeter|ammeter/);
        // No theoretical value is sent for the AI to repeat as data.
        expect(text).not.toMatch(/reference|simulatedPeriod/);
    });

    it('T-AI-09 no reading yet: readings and trials are empty; a stopped reading is flagged provisional', () => {
        const empty = buildPendulumContext(pendulumState({ records: [] }));
        expect(empty.readings).toEqual({});
        expect(empty.pendingReading).toBeNull();
        expect(empty.confirmedTrials).toEqual([]);

        const sim = new PendulumSimulation({ lengthM: 0.5, massKg: 0.1 });
        sim.arm();
        sim.setDragAngle(degToRad(10));
        sim.release();
        sim.toggleTimer();
        // The simulation advances at most 0.25 s per frame.
        for (let i = 0; i < 5; i++) sim.advance(0.25);
        const timing = sim.getSnapshot();
        const live = buildPendulumContext(
            pendulumState({ records: [], snapshot: timing, phase: 'timing' }),
        );
        expect(live.readings).toEqual({ stopwatchS: 1.25, stopwatch: 'running' });
        expect(live.interactionState.locked).toBe(true);
        sim.toggleTimer();
        const stopped = sim.getSnapshot();
        const pending = buildPendulumContext(
            pendulumState({ records: [], snapshot: stopped, phase: 'provisional' }),
        );
        expect(pending.pendingReading).toMatchObject({
            status: 'provisional – not confirmed',
            timeS: 1.25,
        });
        expect(pending.confirmedTrials).toEqual([]);
    });

    it('T-AI-08 Open Lab contexts of both experiments carry no Guided step', () => {
        const pendulum = buildPendulumContext(pendulumState({ mode: 'open', records: [] }));
        expect(pendulum.labMode).toBe('open-lab');
        expect(pendulum).not.toHaveProperty('guidedStep');
        const ohm = buildOhmsLawContext({
            snapshot: new OhmsLawSimulation('X', 'open').getSnapshot(),
            guided: false,
            locale: 'en',
        });
        expect(ohm.labMode).toBe('open-lab');
        expect(ohm).not.toHaveProperty('guidedStep');
    });

    it('T-AI-06 Guided Ohm’s Law, step 3, conductor X, exactly the three confirmed rows and live meters', () => {
        const { sim, snapshot } = ohmAtStep3(3);
        sim.setVoltageSupply(8);
        const context = buildOhmsLawContext({ snapshot: snapshot(), guided: true, locale: 'en' });
        expect(context.guidedStep).toMatchObject({
            index: 3,
            title: 'Measure conductor X at 2, 4, 6, 8, 10 V',
        });
        expect(context.guidedStep?.detail).toContain('X 3/5');
        expect(context.settings).toMatchObject({
            conductor: 'X',
            sourceVoltageV: 8,
            switchK: 'closed',
            wiring: 'complete',
        });
        expect(context.confirmedTrials).toHaveLength(3);
        expect(context.confirmedTrials.map((row) => row.sourceV)).toEqual([2, 4, 6]);
        expect(context.readings.voltmeterV).toBeCloseTo(7.98, 1);
        expect(JSON.stringify(context)).not.toMatch(/lengthM|massG|stopwatch/);
    });

    it('T-AI-07 the Guided step follows the experiment: step 2 then step 3', () => {
        const sim = new OhmsLawSimulation('X', 'guided');
        sim.autoWire();
        sim.advanceStep();
        const step2 = buildOhmsLawContext({
            snapshot: sim.getSnapshot(),
            guided: true,
            locale: 'en',
        });
        sim.setSwitch(true);
        sim.advanceStep();
        const step3 = buildOhmsLawContext({
            snapshot: sim.getSnapshot(),
            guided: true,
            locale: 'vi',
        });
        expect(step2.guidedStep?.index).toBe(2);
        expect(step3.guidedStep?.index).toBe(3);
        expect(step3.guidedStep?.title).toBe('Đo vật dẫn X ở 2, 4, 6, 8, 10 V');
        expect(step3.locale).toBe('vi');
    });

    it('revision: equal state gives an equal revision; any change gives a new one', () => {
        const a = buildPendulumContext(pendulumState());
        const b = buildPendulumContext(pendulumState());
        const c = buildPendulumContext(pendulumState({ snapshot: pendulumSetup(0.5, 0.05) }));
        expect(a.contextRevision).toBe(b.contextRevision);
        expect(c.contextRevision).not.toBe(a.contextRevision);
    });
});

// ---------------------------------------------------------------------------
// Tables AI-B and AI-C: locks, allow-list and validation
// ---------------------------------------------------------------------------

describe('suggestion validation (Tables AI-B, AI-C)', () => {
    it('T-AI-10 / T-AI-12a Pendulum Guided: the prescribed value passes; other values and ranges are refused', () => {
        const state = pendulumState();
        const context = buildPendulumContext(state);
        const check = (key: SuggestedAction['parameterKey'], value: number) =>
            validatePendulumSuggestion(
                suggestion(context, key, value),
                state,
                context.contextRevision,
            );
        expect(check('massKg', 0.05)).toEqual({ ok: true });
        expect(check('lengthM', 0.8)).toEqual({ ok: true });
        expect(check('lengthM', 2.0)).toMatchObject({
            ok: false,
            reason: 'Allowed range: 0.20–1.50 m.',
        });
        expect(check('massKg', 0.3)).toMatchObject({
            ok: false,
            reason: 'Allowed range: 50–200 g.',
        });
        expect(check('lengthM', 0.5)).toMatchObject({
            ok: false,
            reason: 'trial 3 uses a length of 0.80 m.',
        });
    });

    it('Pendulum Open Lab: any value inside the bounds passes', () => {
        const state = pendulumState({ mode: 'open', records: [] });
        const context = buildPendulumContext(state);
        expect(
            validatePendulumSuggestion(
                suggestion(context, 'lengthM', 1.2),
                state,
                context.contextRevision,
            ),
        ).toEqual({ ok: true });
        expect(
            validatePendulumSuggestion(
                suggestion(context, 'lengthM', 0.19),
                state,
                context.contextRevision,
            ).ok,
        ).toBe(false);
    });

    it('T-AI-12c Pendulum locks: timing, provisional and a completed Guided attempt block every suggestion', () => {
        for (const [phase, reason] of [
            ['timing', 'Measurement in progress'],
            ['armed', 'Measurement in progress'],
            ['provisional', 'Confirm or retry the current reading first.'],
        ] as const) {
            const state = pendulumState({ phase });
            const context = buildPendulumContext(state);
            const result = validatePendulumSuggestion(
                suggestion(context, 'massKg', 0.05),
                state,
                context.contextRevision,
            );
            expect(result).toMatchObject({ ok: false, code: 'LOCKED' });
            if (!result.ok) expect(result.reason).toContain(reason);
        }
        const done = pendulumState({ records: GUIDED_TRIAL_PLAN.map((p) => record(p.trial, 14)) });
        const context = buildPendulumContext(done);
        expect(
            validatePendulumSuggestion(
                suggestion(context, 'lengthM', 0.8),
                done,
                context.contextRevision,
            ),
        ).toMatchObject({ ok: false, code: 'LOCKED' });
    });

    it('T-AI-14 a suggestion for an older revision or another experiment is refused', () => {
        const state = pendulumState();
        const context = buildPendulumContext(state);
        const action = suggestion(context, 'massKg', 0.05);
        expect(
            validatePendulumSuggestion(action, state, context.contextRevision + 1),
        ).toMatchObject({ ok: false, code: 'STALE' });
        expect(
            validatePendulumSuggestion(
                { ...action, experimentId: 'ohms-law' },
                state,
                context.contextRevision,
            ),
        ).toMatchObject({ ok: false, code: 'INVALID_SUGGESTION' });
    });

    it('Ohm’s Law Guided step 3: only the next planned voltage passes; a pending row blocks everything', () => {
        const { sim, snapshot } = ohmAtStep3(2);
        const state = () => ({ snapshot: snapshot(), guided: true, locale: 'en' as const });
        const context = buildOhmsLawContext(state());
        const check = (value: number) =>
            validateOhmsLawSuggestion(
                suggestion(context, 'sourceVoltageV', value),
                state(),
                context.contextRevision,
            );
        expect(check(6)).toEqual({ ok: true });
        expect(check(8)).toMatchObject({ ok: false, reason: 'the next planned setting is 6 V.' });
        expect(check(13)).toMatchObject({ ok: false, reason: 'Allowed range: 0–12 V.' });
        sim.setVoltageSupply(6);
        sim.recordCurrentPoint();
        const pending = state();
        const pendingContext = buildOhmsLawContext(pending);
        expect(
            validateOhmsLawSuggestion(
                suggestion(pendingContext, 'sourceVoltageV', 8),
                pending,
                pendingContext.contextRevision,
            ),
        ).toMatchObject({
            ok: false,
            code: 'LOCKED',
            reason: 'Confirm or measure again the pending row first.',
        });
    });

    it('T-AI-12d Ohm’s Law: a conductor change with K closed, or in the wrong Guided step, is blocked', () => {
        const { snapshot } = ohmAtStep3(0);
        const closed = { snapshot: snapshot(), guided: true, locale: 'en' as const };
        const ctx = buildOhmsLawContext(closed);
        expect(
            validateOhmsLawSuggestion(
                suggestion(ctx, 'conductor', 'Y'),
                closed,
                ctx.contextRevision,
            ),
        ).toMatchObject({ ok: false, code: 'LOCKED' });

        const open = new OhmsLawSimulation('X', 'open');
        const openState = { snapshot: open.getSnapshot(), guided: false, locale: 'en' as const };
        const openCtx = buildOhmsLawContext(openState);
        expect(
            validateOhmsLawSuggestion(
                suggestion(openCtx, 'conductor', 'Y'),
                openState,
                openCtx.contextRevision,
            ),
        ).toEqual({ ok: true });

        const step1 = new OhmsLawSimulation('X', 'guided');
        const step1State = { snapshot: step1.getSnapshot(), guided: true, locale: 'en' as const };
        const step1Ctx = buildOhmsLawContext(step1State);
        expect(
            validateOhmsLawSuggestion(
                suggestion(step1Ctx, 'conductor', 'Y'),
                step1State,
                step1Ctx.contextRevision,
            ).ok,
        ).toBe(false);
    });

    it('describes the change in the learner’s language', () => {
        const context = buildPendulumContext(pendulumState({ locale: 'vi' }));
        expect(
            describeSuggestion(suggestion(context, 'massKg', 0.05), context.settings, 'vi'),
        ).toBe('Khối lượng 50 g → 50 g');
        expect(
            describeSuggestion(suggestion(context, 'lengthM', 0.5), context.settings, 'en'),
        ).toBe('Length 0.80 m → 0.50 m');
    });
});

// ---------------------------------------------------------------------------
// Browser adapter: request contract and failures (T-AI-03, T-AI-13)
// ---------------------------------------------------------------------------

describe('askLiveAssistant', () => {
    const context = buildPendulumContext(pendulumState());

    it('T-AI-04 sends the context of the open experiment to /api/ai/assist and reads the suggestion', async () => {
        const fetchImpl = vi.fn(async () =>
            jsonResponse(200, {
                answer: 'Trial 3 changes only the mass.',
                source: 'provider',
                degraded: false,
                suggestedAction: {
                    actionType: 'SET_PARAMETER',
                    parameterKey: 'massKg',
                    value: 0.05,
                    unit: 'kg',
                    reason: 'Trial 3',
                },
                contextRevision: context.contextRevision,
            }),
        );
        const reply = await askLiveAssistant(context, '  Why did the period change? ', {
            apiUrl: 'https://physix.test',
            fetchImpl: fetchImpl as unknown as typeof fetch,
        });
        const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
        expect(url).toBe('https://physix.test/api/ai/assist');
        const body = JSON.parse(String(init.body));
        expect(body).toMatchObject({
            experimentId: 'simple-pendulum',
            labMode: 'guided',
            guidedStep: { index: 3 },
            question: 'Why did the period change?',
            contextRevision: context.contextRevision,
            locale: 'en',
        });
        expect(body.confirmedTrials).toHaveLength(2);
        expect((init.headers as Record<string, string>)['x-physix-client']).toMatch(
            /^[A-Za-z0-9-]{8,64}$/,
        );
        expect(JSON.stringify(init)).not.toMatch(/sk-|api[_-]?key|authorization/i);
        expect(reply).toMatchObject({
            source: 'provider',
            error: null,
            answer: 'Trial 3 changes only the mass.',
        });
        expect(reply.suggestion).toMatchObject({
            parameterKey: 'massKg',
            value: 0.05,
            experimentId: 'simple-pendulum',
        });
    });

    it('drops a suggestion for another experiment and any suggestion on a degraded answer', async () => {
        const reply = async (body: unknown) =>
            askLiveAssistant(context, 'Why?', {
                apiUrl: 'https://physix.test',
                fetchImpl: (async () => jsonResponse(200, body)) as unknown as typeof fetch,
            });
        expect(
            (
                await reply({
                    answer: 'x',
                    source: 'provider',
                    suggestedAction: {
                        actionType: 'SET_PARAMETER',
                        parameterKey: 'conductor',
                        value: 'Y',
                    },
                })
            ).suggestion,
        ).toBeNull();
        const degraded = await reply({
            answer: 'Built-in',
            source: 'built-in',
            degraded: true,
            error: 'TIMEOUT',
            suggestedAction: { actionType: 'SET_PARAMETER', parameterKey: 'lengthM', value: 0.8 },
        });
        expect(degraded).toMatchObject({
            source: 'built-in',
            degraded: true,
            error: 'TIMEOUT',
            suggestion: null,
        });
    });

    it('maps HTTP and network failures to error codes without throwing', async () => {
        const run = (impl: () => Promise<Response>) =>
            askLiveAssistant(context, 'Why?', {
                apiUrl: 'https://physix.test',
                fetchImpl: impl as unknown as typeof fetch,
            });
        expect((await run(async () => jsonResponse(429, { code: 'RATE_LIMITED' }))).error).toBe(
            'RATE_LIMITED',
        );
        expect((await run(async () => jsonResponse(400, { code: 'INVALID_REQUEST' }))).error).toBe(
            'INVALID_REQUEST',
        );
        expect((await run(async () => jsonResponse(502, {}))).error).toBe('PROVIDER_ERROR');
        expect((await run(async () => jsonResponse(200, { answer: '' }))).error).toBe(
            'PROVIDER_ERROR',
        );
        expect((await run(async () => new Response('not json', { status: 200 }))).error).toBe(
            'PROVIDER_ERROR',
        );
        expect((await run(async () => Promise.reject(new TypeError('down')))).error).toBe(
            'PROVIDER_ERROR',
        );
        expect((await askLiveAssistant(context, 'Why?', { apiUrl: null })).error).toBe(
            'NOT_CONFIGURED',
        );
        expect(
            (await askLiveAssistant(context, ' ', { apiUrl: 'https://physix.test' })).error,
        ).toBe('INVALID_REQUEST');
    });

    it('T-AI-13 a provider slower than 15 s ends as TIMEOUT; leaving the workspace ends as ABORTED', async () => {
        vi.useFakeTimers();
        const hanging = ((_: string, init: RequestInit) =>
            new Promise((_resolve, reject) =>
                init.signal?.addEventListener('abort', () =>
                    reject(new DOMException('aborted', 'AbortError')),
                ),
            )) as unknown as typeof fetch;
        const slow = askLiveAssistant(context, 'Why?', {
            apiUrl: 'https://physix.test',
            fetchImpl: hanging,
        });
        await vi.advanceTimersByTimeAsync(14_999);
        let settled = false;
        void slow.then(() => (settled = true));
        await Promise.resolve();
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        expect((await slow).error).toBe('TIMEOUT');

        const controller = new AbortController();
        const left = askLiveAssistant(context, 'Why?', {
            apiUrl: 'https://physix.test',
            fetchImpl: hanging,
            signal: controller.signal,
        });
        controller.abort();
        expect((await left).error).toBe('ABORTED');
    });

    it('T-AI-03 offline: no request is sent', async () => {
        const fetchImpl = vi.fn();
        const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
        const reply = await askLiveAssistant(context, 'Why?', {
            apiUrl: 'https://physix.test',
            fetchImpl: fetchImpl as unknown as typeof fetch,
        });
        online.mockRestore();
        expect(reply.error).toBe('OFFLINE');
        expect(fetchImpl).not.toHaveBeenCalled();
    });
});

// ---------------------------------------------------------------------------
// Panel behaviour (request states, suggestion card, stale answers, locks)
// ---------------------------------------------------------------------------

type Ask = typeof askLiveAssistant;

function deferredAsk() {
    let resolve!: (reply: LiveAssistantReply) => void;
    const calls: { context: LiveAssistantContext; question: string; signal?: AbortSignal }[] = [];
    const ask = vi.fn(
        (context: LiveAssistantContext, question: string, options?: { signal?: AbortSignal }) => {
            calls.push({ context, question, signal: options?.signal });
            return new Promise<LiveAssistantReply>((r) => (resolve = r));
        },
    ) as unknown as Ask;
    return { ask, calls, resolve: (reply: LiveAssistantReply) => act(async () => resolve(reply)) };
}

function binding(
    context: LiveAssistantContext,
    overrides: Partial<LiveAssistantBinding> = {},
): LiveAssistantBinding {
    return {
        context,
        questionLock: null,
        validate: () => ({ ok: true }),
        apply: vi.fn(() => true),
        describe: (action) => `${action.parameterKey} → ${String(action.value)}`,
        ...overrides,
    };
}

function renderPanel(live: LiveAssistantBinding, ask: Ask) {
    const props = {
        contextLine: 'Simple Pendulum · Guided · Trial 3/6',
        topics: ['What should I do next?'] as const,
        answerFor: (topic: string) => `Built-in: ${topic}`,
        onClose: () => {},
        liveConfigured: true,
        ask,
    };
    const view = render(<AssistantPanel {...props} live={live} />);
    return {
        ...view,
        rerenderWith: (next: LiveAssistantBinding) =>
            view.rerender(<AssistantPanel {...props} live={next} />),
    };
}

function typeQuestion(text: string) {
    const input = document.getElementById('assistant-question') as HTMLInputElement;
    fireEvent.change(input, { target: { value: text } });
    return input.closest('form')!;
}

function typeAndSend(text: string) {
    fireEvent.submit(typeQuestion(text));
}

const providerReply = (
    context: LiveAssistantContext,
    extra: Partial<LiveAssistantReply> = {},
): LiveAssistantReply => ({
    answer: 'Trial 3 keeps 0.80 m and uses 50 g.',
    source: 'provider',
    degraded: false,
    error: null,
    suggestion: suggestion(context, 'massKg', 0.05),
    contextRevision: context.contextRevision,
    ...extra,
});

describe('AssistantPanel with live AI', () => {
    it('T-AI-01 shows loading at once, then the AI answer with the reliability note; a duplicate Send is ignored', async () => {
        const context = buildPendulumContext(pendulumState());
        const { ask, calls, resolve } = deferredAsk();
        renderPanel(binding(context), ask);
        const form = typeQuestion('When should I press Start timer?');
        // Measure Send through the synchronous DOM update. Role queries in jsdom
        // can spend substantial time computing accessibility styles.
        const started = performance.now();
        fireEvent.submit(form);
        const loading = document.querySelector('[data-state="sending"]');
        const loadingMs = performance.now() - started;
        expect(loading).not.toBeNull();
        expect(loadingMs).toBeLessThan(200);
        expect(screen.getByRole('status')).toHaveTextContent('Asking the AI lab assistant…');
        // Input and Send are disabled while the request is pending.
        expect(screen.getByRole('textbox', { name: 'Ask about this experiment' })).toBeDisabled();
        typeAndSend('Again?');
        expect(ask).toHaveBeenCalledTimes(1);
        expect(calls[0].context.contextRevision).toBe(context.contextRevision);

        await resolve(providerReply(context));
        expect(screen.getByText('Trial 3 keeps 0.80 m and uses 50 g.')).toBeInTheDocument();
        expect(screen.getByText('AI ANSWER')).toBeInTheDocument();
        expect(
            screen.getByText('AI answers can be wrong. Check with your textbook or teacher.'),
        ).toBeInTheDocument();
        expect(screen.queryByTestId('assistant-stale')).toBeNull();
    });

    it('T-AI-10 / T-AI-11 a suggestion is applied only after Apply and validation; Ignore changes nothing', async () => {
        const context = buildPendulumContext(pendulumState());
        const apply = vi.fn(() => true);
        const { ask, resolve } = deferredAsk();
        renderPanel(binding(context, { apply }), ask);
        typeAndSend('What next?');
        await resolve(providerReply(context));
        const card = screen.getByTestId('ai-suggestion');
        expect(within(card).getByText('massKg → 0.05')).toBeInTheDocument();
        expect(apply).not.toHaveBeenCalled();
        fireEvent.click(within(card).getByRole('button', { name: 'Apply' }));
        expect(apply).toHaveBeenCalledTimes(1);
        expect(screen.getByRole('status')).toHaveTextContent('Change applied.');

        cleanup();
        const ignored = vi.fn(() => true);
        const second = deferredAsk();
        renderPanel(binding(context, { apply: ignored }), second.ask);
        typeAndSend('What next?');
        await second.resolve(providerReply(context));
        fireEvent.click(
            within(screen.getByTestId('ai-suggestion')).getByRole('button', { name: 'Ignore' }),
        );
        expect(ignored).not.toHaveBeenCalled();
        expect(screen.queryByTestId('ai-suggestion')).toBeNull();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Suggestion ignored. Nothing was changed.',
        );
    });

    it('T-AI-02b an invalid suggestion is refused with its reason; LOCKED disables Apply', async () => {
        const context = buildPendulumContext(pendulumState());
        const apply = vi.fn(() => true);
        const { ask, resolve } = deferredAsk();
        renderPanel(
            binding(context, {
                apply,
                validate: () => ({
                    ok: false,
                    code: 'INVALID_SUGGESTION',
                    reason: 'Allowed range: 0.20–1.50 m.',
                }),
            }),
            ask,
        );
        typeAndSend('Make it longer');
        await resolve(providerReply(context, { suggestion: suggestion(context, 'lengthM', 2) }));
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
        expect(apply).not.toHaveBeenCalled();
        expect(screen.getByRole('status')).toHaveTextContent(
            'This change cannot be applied: Allowed range: 0.20–1.50 m.',
        );

        // A new answer whose suggestion is LOCKED shows Apply disabled with the reason.
        cleanup();
        const second = deferredAsk();
        renderPanel(
            binding(context, {
                apply,
                validate: () => ({
                    ok: false,
                    code: 'LOCKED',
                    reason: 'Confirm or retry the current reading first.',
                }),
            }),
            second.ask,
        );
        typeAndSend('Next?');
        await second.resolve(providerReply(context));
        expect(screen.getByRole('button', { name: 'Apply' })).toBeDisabled();
        expect(screen.getByText('Confirm or retry the current reading first.')).toBeInTheDocument();
    });

    it('T-AI-14 an answer for an earlier state is marked and its suggestion discarded', async () => {
        const before = buildPendulumContext(pendulumState());
        const after = buildPendulumContext(pendulumState({ snapshot: pendulumSetup(0.8, 0.1) }));
        expect(after.contextRevision).not.toBe(before.contextRevision);
        const { ask, resolve } = deferredAsk();
        const view = renderPanel(binding(before), ask);
        typeAndSend('What next?');
        // The learner changes a setting while the request is pending.
        view.rerenderWith(binding(after));
        await resolve(providerReply(before));
        expect(screen.getByTestId('assistant-stale')).toHaveTextContent(
            'This answer refers to an earlier state of the experiment.',
        );
        expect(screen.queryByTestId('ai-suggestion')).toBeNull();
    });

    it('T-AI-03 / T-AI-13 failure: unavailable message, built-in guidance and Try again that re-sends', async () => {
        const context = buildPendulumContext(pendulumState());
        const { ask, calls, resolve } = deferredAsk();
        renderPanel(binding(context), ask);
        typeAndSend('How does the timer work?');
        await resolve({
            answer: null,
            source: 'unavailable',
            degraded: true,
            error: 'TIMEOUT',
            suggestion: null,
            contextRevision: context.contextRevision,
        });
        expect(
            screen.getByText(
                'The AI lab assistant is not available right now. Your experiment is not affected.',
            ),
        ).toBeInTheDocument();
        expect(screen.getByText('The AI service did not answer in time.')).toBeInTheDocument();
        expect(screen.getByText('Built-in: How does the timer work?')).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
        expect(ask).toHaveBeenCalledTimes(2);
        expect(calls[1].question).toBe('How does the timer work?');
        await resolve(providerReply(context, { suggestion: null }));
        expect(screen.getByText('AI ANSWER')).toBeInTheDocument();
    });

    it('server without a key: built-in guidance labelled as such; rate limit has its own message', async () => {
        const context = buildPendulumContext(pendulumState());
        const { ask, resolve } = deferredAsk();
        renderPanel(binding(context), ask);
        typeAndSend('Why?');
        await resolve({
            answer: 'Server built-in answer.',
            source: 'built-in',
            degraded: false,
            error: null,
            suggestion: null,
            contextRevision: 1,
        });
        expect(screen.getByText('BUILT-IN GUIDANCE')).toBeInTheDocument();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Live AI is not configured on the PhysiX server.',
        );
        typeAndSend('Why again?');
        await resolve({
            answer: null,
            source: 'unavailable',
            degraded: true,
            error: 'RATE_LIMITED',
            suggestion: null,
            contextRevision: 1,
        });
        expect(
            screen.getByText('Too many questions in a short time. Wait a minute, then try again.'),
        ).toBeInTheDocument();
    });

    it('Table AI-B: a question lock disables the question box and explains why', () => {
        const context = buildPendulumContext(pendulumState({ phase: 'timing' }));
        const { ask } = deferredAsk();
        renderPanel(
            binding(context, {
                questionLock:
                    'Measurement in progress. The assistant is available again after you stop the stopwatch.',
            }),
            ask,
        );
        expect(screen.getByRole('textbox', { name: 'Ask about this experiment' })).toBeDisabled();
        expect(screen.getByRole('status')).toHaveTextContent('Measurement in progress.');
        expect(ask).not.toHaveBeenCalled();
    });

    it('leaving the workspace cancels the pending request', () => {
        const context = buildPendulumContext(pendulumState());
        const { ask, calls } = deferredAsk();
        const view = renderPanel(binding(context), ask);
        typeAndSend('Why?');
        expect(calls[0].signal?.aborted).toBe(false);
        view.unmount();
        expect(calls[0].signal?.aborted).toBe(true);
    });

    it('T-AI-15 all four mode combinations send their own context (Pendulum/Ohm × Guided/Open Lab)', async () => {
        const contexts = [
            buildPendulumContext(pendulumState()),
            buildPendulumContext(pendulumState({ mode: 'open', records: [] })),
            buildOhmsLawContext({ snapshot: ohmAtStep3(1).snapshot(), guided: true, locale: 'en' }),
            buildOhmsLawContext({
                snapshot: new OhmsLawSimulation('Y', 'open').getSnapshot(),
                guided: false,
                locale: 'vi',
            }),
        ];
        const seen: string[] = [];
        for (const context of contexts) {
            cleanup();
            const { ask, calls, resolve } = deferredAsk();
            renderPanel(binding(context), ask);
            typeAndSend('What should I check?');
            await resolve(providerReply(context, { suggestion: null }));
            await waitFor(() => expect(screen.getByText('AI ANSWER')).toBeInTheDocument());
            const sent = calls[0].context;
            seen.push(
                `${sent.experimentId}/${sent.labMode}/${sent.guidedStep ? 'step' : 'no-step'}`,
            );
        }
        expect(seen).toEqual([
            'simple-pendulum/guided/step',
            'simple-pendulum/open-lab/no-step',
            'ohms-law/guided/step',
            'ohms-law/open-lab/no-step',
        ]);
    });

    it('NFR-U7 the panel chrome follows Vietnamese; the AI answer text is shown as received', async () => {
        useLocaleStore.setState({ locale: 'vi' });
        const context = buildOhmsLawContext({
            snapshot: ohmAtStep3(1).snapshot(),
            guided: true,
            locale: 'vi',
        });
        const { ask, resolve } = deferredAsk();
        renderPanel(binding(context), ask);
        typeAndSend('Bước tiếp theo?');
        expect(screen.getByRole('status')).toHaveTextContent('Đang hỏi trợ lý AI…');
        await resolve(
            providerReply(context, {
                answer: 'Em đặt nguồn 4 V rồi ghi số liệu.',
                suggestion: null,
            }),
        );
        expect(screen.getByText('TRẢ LỜI CỦA AI')).toBeInTheDocument();
        expect(screen.getByText('Em đặt nguồn 4 V rồi ghi số liệu.')).toBeInTheDocument();
        expect(
            screen.getByText(
                'Câu trả lời của AI có thể sai. Hãy đối chiếu với sách giáo khoa hoặc giáo viên.',
            ),
        ).toBeInTheDocument();
    });
});
