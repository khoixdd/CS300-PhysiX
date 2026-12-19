// SCRUM-94: GPT-4o mini integration through the custom proxy (SAD v2.7.1
// §4.4.5, Tables AI-A to AI-C, T-AI-01 … T-AI-15). The OpenAI endpoint is
// replaced by a local stub server that speaks the Chat Completions format, so
// the tests are deterministic and need no key or network.
import assert from 'node:assert/strict';
import { createServer as createHttpServer } from 'node:http';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';

import {
    buildSystemPrompt,
    buildUserPrompt,
    parseProviderContent,
    requestAi,
    sanitizeSuggestion,
} from '../src/ai.js';
import { loadConfig } from '../src/config.js';
import { createServer } from '../src/index.js';
import { validateAssistantBody } from '../src/validation.js';

const KEY = 'sk-test-physix-0000';

/** Live context of a Guided Pendulum with two confirmed trials (T-AI-05). */
function pendulumBody(overrides = {}) {
    return {
        experimentId: 'simple-pendulum',
        experimentVersion: 'simple-pendulum@1',
        labMode: 'guided',
        guidedStep: { index: 3, title: 'Trial 3 of 6 – 0.80 m, 50 g' },
        settings: { lengthM: 0.8, massG: 50 },
        readings: {},
        pendingReading: null,
        confirmedTrials: [
            { trial: 1, lengthM: 0.5, massG: 100, oscillations: 10, timeS: 14.21, periodS: 1.421 },
            { trial: 2, lengthM: 1.0, massG: 100, oscillations: 10, timeS: 20.11, periodS: 2.011 },
        ],
        interactionState: { phase: 'setup', locked: false },
        contextRevision: 7,
        locale: 'en',
        question: 'Why did the period change?',
        ...overrides,
    };
}

function ohmBody(overrides = {}) {
    return {
        experimentId: 'ohms-law',
        experimentVersion: 'ohms-law@1',
        labMode: 'guided',
        guidedStep: { index: 3, title: 'Measure conductor X at 2, 4, 6, 8, 10 V' },
        settings: {
            conductor: 'X',
            sourceVoltageV: 6,
            switchK: 'closed',
            wiring: 'complete',
            meters: 'realistic',
        },
        readings: { voltmeterV: 5.99, ammeterA: 0.2994 },
        pendingReading: null,
        confirmedTrials: [
            { conductor: 'X', sourceV: 2, U_V: 2.0, I_A: 0.0998 },
            { conductor: 'X', sourceV: 4, U_V: 3.99, I_A: 0.1996 },
            { conductor: 'X', sourceV: 6, U_V: 5.99, I_A: 0.2994 },
        ],
        interactionState: {
            pendingRow: false,
            switchClosed: true,
            guidedComplete: false,
            locked: false,
        },
        contextRevision: 12,
        locale: 'vi',
        question: 'Bước tiếp theo là gì?',
        ...overrides,
    };
}

// ---------------------------------------------------------------------------
// Stub of the OpenAI Chat Completions endpoint
// ---------------------------------------------------------------------------

let provider;
let providerUrl;
let lastProviderRequest = null;
let providerBehaviour = {
    status: 200,
    content: '{"answer":"ok","suggestedAction":null}',
    delayMs: 0,
};
let directory;

before(async () => {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'physix-ai-live-'));
    provider = createHttpServer((req, res) => {
        let body = '';
        req.on('data', (chunk) => (body += chunk));
        req.on('end', () => {
            lastProviderRequest = { headers: req.headers, body: JSON.parse(body) };
            const { status, content, delayMs } = providerBehaviour;
            setTimeout(() => {
                res.writeHead(status, { 'content-type': 'application/json' });
                res.end(
                    JSON.stringify(
                        status === 200
                            ? { choices: [{ message: { role: 'assistant', content } }] }
                            : { error: { message: 'upstream failure' } },
                    ),
                );
            }, delayMs);
        });
    });
    await new Promise((resolve) => provider.listen(0, '127.0.0.1', resolve));
    providerUrl = `http://127.0.0.1:${provider.address().port}/v1/chat/completions`;
});

after(async () => {
    provider.closeAllConnections?.();
    await new Promise((resolve) => provider.close(resolve));
    await fs.rm(directory, { recursive: true, force: true });
});

async function withProxy(env, run) {
    const config = loadConfig({
        PHYSIX_DATA_DIR: directory,
        PHYSIX_AI_PROVIDER_URL: providerUrl,
        PHYSIX_AI_API_KEY: KEY,
        ...env,
    });
    const server = createServer({ config });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const url = `http://127.0.0.1:${server.address().port}`;
    try {
        await run(
            (body) =>
                fetch(`${url}/api/ai/assist`, {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json',
                        'x-physix-client': crypto.randomUUID(),
                    },
                    body: JSON.stringify(body),
                }),
            url,
        );
    } finally {
        server.closeAllConnections?.();
        await new Promise((resolve) => server.close(resolve));
    }
}

// ---------------------------------------------------------------------------
// Request contract (Table AI-A)
// ---------------------------------------------------------------------------

describe('live context contract', () => {
    test('[normal] a Guided Pendulum context is accepted with its step and trials (T-AI-05)', () => {
        const parsed = validateAssistantBody(pendulumBody());
        assert.equal(parsed.ok, true, parsed.error);
        assert.equal(parsed.value.contract, 'live');
        assert.equal(parsed.value.context.guidedStep.index, 3);
        assert.equal(parsed.value.context.confirmedTrials.length, 2);
        assert.equal(parsed.value.stepIndex, 2);
    });

    test('[normal] an Open Lab context without guidedStep is accepted for both experiments', () => {
        for (const body of [pendulumBody(), ohmBody()]) {
            const { guidedStep, ...rest } = body;
            assert.ok(guidedStep);
            const parsed = validateAssistantBody({ ...rest, labMode: 'open-lab' });
            assert.equal(parsed.ok, true, parsed.error);
            assert.equal('guidedStep' in parsed.value.context, false);
        }
    });

    test('[error] an Open Lab request that carries a Guided step is INVALID_REQUEST (T-AI-08)', () => {
        const parsed = validateAssistantBody(pendulumBody({ labMode: 'open-lab' }));
        assert.equal(parsed.ok, false);
        assert.equal(parsed.code, 'INVALID_REQUEST');
        assert.match(parsed.error, /Open Lab/);
    });

    test('[error] a Guided request without its step, an unknown mode or locale is refused', () => {
        assert.equal(validateAssistantBody(pendulumBody({ guidedStep: undefined })).ok, false);
        assert.equal(
            validateAssistantBody(pendulumBody({ guidedStep: { index: 0, title: 'x' } })).ok,
            false,
        );
        assert.equal(validateAssistantBody(pendulumBody({ labMode: 'free' })).ok, false);
        assert.equal(validateAssistantBody(pendulumBody({ locale: 'fr' })).ok, false);
        assert.equal(validateAssistantBody(pendulumBody({ contextRevision: -1 })).ok, false);
        assert.equal(validateAssistantBody(pendulumBody({ contextRevision: 1.5 })).ok, false);
        assert.equal(validateAssistantBody(pendulumBody({ settings: [] })).ok, false);
        assert.equal(validateAssistantBody(pendulumBody({ confirmedTrials: {} })).ok, false);
    });

    test('[boundary] question 500 accepted, 501 refused; context above 16 KB refused', () => {
        assert.equal(validateAssistantBody(pendulumBody({ question: 'q'.repeat(500) })).ok, true);
        assert.equal(validateAssistantBody(pendulumBody({ question: 'q'.repeat(501) })).ok, false);
        const big = pendulumBody({ settings: { note: 'x'.repeat(16 * 1024) } });
        const parsed = validateAssistantBody(big);
        assert.equal(parsed.ok, false);
        assert.match(parsed.error, /16 KB/);
    });

    test('[boundary] at most 60 confirmed rows are forwarded', () => {
        const row = { conductor: 'X', U_V: 2, I_A: 0.1 };
        assert.equal(
            validateAssistantBody(ohmBody({ confirmedTrials: Array(60).fill(row) })).ok,
            true,
        );
        assert.equal(
            validateAssistantBody(ohmBody({ confirmedTrials: Array(61).fill(row) })).ok,
            false,
        );
    });
});

// ---------------------------------------------------------------------------
// Prompt and grounding (SAD "Grounding Rules Against Fabricated Values")
// ---------------------------------------------------------------------------

describe('prompt assembly', () => {
    test('[normal] the system prompt names the experiment, mode, language and allow-list', () => {
        const guided = buildSystemPrompt({
            experimentId: 'simple-pendulum',
            labMode: 'guided',
            locale: 'en',
        });
        assert.match(guided, /Simple Pendulum experiment, Guided mode/);
        assert.match(guided, /Answer in English/);
        assert.match(guided, /lengthM \(m\), massKg \(kg\)/);
        assert.match(guided, /not been measured yet/);
        assert.match(guided, /never start or stop the stopwatch/);
        const open = buildSystemPrompt({
            experimentId: 'ohms-law',
            labMode: 'open-lab',
            locale: 'vi',
        });
        assert.match(open, /Open Lab – no Guided step/);
        assert.match(open, /Vietnamese/);
        assert.match(open, /sourceVoltageV \(V\), conductor \("X" or "Y"\)/);
    });

    test('[normal] the user prompt carries the context exactly and flags an empty measurement set (T-AI-09)', () => {
        const parsed = validateAssistantBody(
            pendulumBody({ confirmedTrials: [], question: 'What is my period?' }),
        );
        const prompt = buildUserPrompt(parsed.value);
        assert.match(prompt, /no measurement yet/);
        const withData = buildUserPrompt(validateAssistantBody(pendulumBody()).value);
        assert.match(withData, /"timeS":14.21/);
        assert.doesNotMatch(withData, /no measurement yet/);
    });

    test('[error] personal data in the question or context is scrubbed before it leaves the server', () => {
        const parsed = validateAssistantBody(
            pendulumBody({
                question: 'I am an@school.edu.vn, why?',
                settings: { note: 'call 0903 123 456' },
            }),
        );
        const prompt = buildUserPrompt(parsed.value);
        assert.doesNotMatch(prompt, /an@school/);
        assert.doesNotMatch(prompt, /0903 123 456/);
        assert.match(prompt, /\[email\]/);
        assert.match(prompt, /\[phone\]/);
    });
});

// ---------------------------------------------------------------------------
// Suggestion allow-list (Table AI-C) and model output parsing
// ---------------------------------------------------------------------------

describe('suggestion allow-list', () => {
    test('[normal] allowed keys are kept with their SI unit', () => {
        assert.deepEqual(
            sanitizeSuggestion(
                {
                    actionType: 'SET_PARAMETER',
                    parameterKey: 'lengthM',
                    value: 0.8,
                    reason: 'Trial 3',
                },
                'simple-pendulum',
            ),
            {
                actionType: 'SET_PARAMETER',
                parameterKey: 'lengthM',
                value: 0.8,
                unit: 'm',
                reason: 'Trial 3',
            },
        );
        assert.equal(
            sanitizeSuggestion(
                { actionType: 'SET_PARAMETER', parameterKey: 'conductor', value: 'Y' },
                'ohms-law',
            ).value,
            'Y',
        );
        assert.equal(
            sanitizeSuggestion(
                { actionType: 'SET_PARAMETER', parameterKey: 'sourceVoltageV', value: '8' },
                'ohms-law',
            ).value,
            8,
        );
    });

    test('[boundary] an out-of-range value of an allowed key is kept for the browser to reject (T-AI-02b)', () => {
        assert.equal(
            sanitizeSuggestion(
                { actionType: 'SET_PARAMETER', parameterKey: 'lengthM', value: 2.0 },
                'simple-pendulum',
            ).value,
            2,
        );
    });

    test('[error] other actions, keys of the other experiment and malformed values are removed (T-AI-12b)', () => {
        for (const raw of [
            { actionType: 'RECORD', parameterKey: 'lengthM', value: 0.5 },
            { actionType: 'SET_PARAMETER', parameterKey: 'releaseAngleDeg', value: 5 },
            { actionType: 'SET_PARAMETER', parameterKey: 'switchClosed', value: true },
            { actionType: 'SET_PARAMETER', parameterKey: 'sourceVoltageV', value: 4 },
            { actionType: 'SET_PARAMETER', parameterKey: 'lengthM', value: 'long' },
            { actionType: 'SET_PARAMETER', parameterKey: 'lengthM', value: Number.NaN },
            [],
            null,
        ])
            assert.equal(sanitizeSuggestion(raw, 'simple-pendulum'), null, JSON.stringify(raw));
        assert.equal(
            sanitizeSuggestion(
                { actionType: 'SET_PARAMETER', parameterKey: 'conductor', value: 'Z' },
                'ohms-law',
            ),
            null,
        );
    });

    test('[normal] JSON output, fenced JSON and plain text are all read; empty output is rejected', () => {
        assert.deepEqual(
            parseProviderContent('{"answer":"Hi","suggestedAction":null}', 'ohms-law'),
            { answer: 'Hi', suggestedAction: null },
        );
        assert.equal(
            parseProviderContent('```json\n{"answer":"Fenced"}\n```', 'ohms-law').answer,
            'Fenced',
        );
        assert.deepEqual(parseProviderContent('Plain text answer', 'ohms-law'), {
            answer: 'Plain text answer',
            suggestedAction: null,
        });
        assert.equal(parseProviderContent('', 'ohms-law'), null);
        assert.equal(parseProviderContent('{"answer":""}', 'ohms-law'), null);
        assert.equal(parseProviderContent('x'.repeat(2500), 'ohms-law').answer.length, 2000);
    });
});

// ---------------------------------------------------------------------------
// End to end through the HTTP proxy and the stub provider
// ---------------------------------------------------------------------------

describe('proxy to the provider', () => {
    test('[normal] a real provider answer with a suggestion returns through the proxy; the key stays server-side (T-AI-01, T-AI-02)', async () => {
        providerBehaviour = {
            status: 200,
            delayMs: 0,
            content: JSON.stringify({
                answer: 'Length changed from 0.50 m to 1.00 m, so the period grew. Set trial 3 next.',
                suggestedAction: {
                    actionType: 'SET_PARAMETER',
                    parameterKey: 'massKg',
                    value: 0.05,
                    reason: 'Trial 3 uses 50 g.',
                },
            }),
        };
        await withProxy({}, async (ask) => {
            const response = await ask(pendulumBody());
            assert.equal(response.status, 200);
            const reply = await response.json();
            assert.equal(reply.source, 'provider');
            assert.equal(reply.degraded, false);
            assert.equal(reply.error, null);
            assert.equal(reply.contextRevision, 7);
            assert.equal(reply.experimentId, 'simple-pendulum');
            assert.deepEqual(reply.suggestedAction, {
                actionType: 'SET_PARAMETER',
                parameterKey: 'massKg',
                value: 0.05,
                unit: 'kg',
                reason: 'Trial 3 uses 50 g.',
            });
            assert.equal(reply.suggestedActions.length, 1);
            assert.doesNotMatch(JSON.stringify(reply), new RegExp(KEY));
        });
        // What the provider received: the configured model, JSON mode, low temperature and the bearer key.
        assert.equal(lastProviderRequest.headers.authorization, `Bearer ${KEY}`);
        assert.equal(lastProviderRequest.body.model, 'gpt-4o-mini');
        assert.equal(lastProviderRequest.body.temperature, 0.2);
        assert.deepEqual(lastProviderRequest.body.response_format, { type: 'json_object' });
        const userPrompt = lastProviderRequest.body.messages[1].content;
        assert.match(userPrompt, /"confirmedTrials":\[\{"trial":1/);
        assert.doesNotMatch(userPrompt, /ohms-law|voltmeter/);
    });

    test('[normal] an Ohm’s Law Guided question goes out in Vietnamese with exactly the three rows (T-AI-06)', async () => {
        providerBehaviour = {
            status: 200,
            delayMs: 0,
            content:
                '{"answer":"Em đặt nguồn 8 V rồi ghi số liệu.","suggestedAction":{"actionType":"SET_PARAMETER","parameterKey":"sourceVoltageV","value":8,"reason":"Mức tiếp theo"}}',
        };
        await withProxy({}, async (ask) => {
            const reply = await (await ask(ohmBody())).json();
            assert.equal(reply.source, 'provider');
            assert.equal(reply.suggestedAction.parameterKey, 'sourceVoltageV');
            assert.equal(reply.suggestedAction.unit, 'V');
        });
        assert.match(lastProviderRequest.body.messages[0].content, /Vietnamese/);
        const context = JSON.parse(lastProviderRequest.body.messages[1].content.split('\n')[1]);
        assert.equal(context.confirmedTrials.length, 3);
        assert.equal(context.guidedStep.index, 3);
        assert.equal(context.settings.conductor, 'X');
        assert.equal('lengthM' in context.settings, false);
    });

    test('[error] a suggestion outside the allow-list is dropped but the answer is kept (T-AI-12b)', async () => {
        providerBehaviour = {
            status: 200,
            delayMs: 0,
            content: '{"answer":"Record now.","suggestedAction":{"actionType":"RECORD"}}',
        };
        await withProxy({}, async (ask) => {
            const reply = await (await ask(ohmBody())).json();
            assert.equal(reply.answer, 'Record now.');
            assert.equal(reply.suggestedAction, null);
            assert.deepEqual(reply.suggestedActions, []);
        });
    });

    test('[error] provider HTTP 500 falls back to built-in guidance in the learner’s language (T-AI-13)', async () => {
        providerBehaviour = { status: 500, delayMs: 0, content: '' };
        await withProxy({}, async (ask) => {
            const reply = await (await ask(ohmBody({ question: 'Điện trở của vật dẫn?' }))).json();
            assert.equal(reply.source, 'built-in');
            assert.equal(reply.degraded, true);
            assert.equal(reply.error, 'PROVIDER_ERROR');
            assert.match(reply.answer, /Vật dẫn X có điện trở 20 Ω/);
            assert.equal(reply.suggestedAction, null);
        });
    });

    test('[error] a provider slower than the timeout returns TIMEOUT with built-in guidance (T-AI-03)', async () => {
        providerBehaviour = { status: 200, delayMs: 1500, content: '{"answer":"late"}' };
        const started = Date.now();
        await withProxy({ PHYSIX_AI_TIMEOUT_MS: '300' }, async (ask) => {
            const reply = await (
                await ask(
                    pendulumBody({
                        labMode: 'open-lab',
                        guidedStep: undefined,
                        question: 'What can I try?',
                    }),
                )
            ).json();
            assert.equal(reply.error, 'TIMEOUT');
            assert.equal(reply.degraded, true);
            assert.match(reply.answer, /Open Lab/);
        });
        assert.ok(Date.now() - started < 1400, 'the proxy must not wait for the late provider');
    });

    test('[error] an Open Lab request with a Guided step is answered 400 INVALID_REQUEST without calling the provider', async () => {
        lastProviderRequest = null;
        await withProxy({}, async (ask) => {
            const response = await ask(ohmBody({ labMode: 'open-lab' }));
            assert.equal(response.status, 400);
            assert.equal((await response.json()).code, 'INVALID_REQUEST');
        });
        assert.equal(lastProviderRequest, null);
    });

    test('[boundary] the rate limit answers 429 RATE_LIMITED after the allowance', async () => {
        providerBehaviour = { status: 200, delayMs: 0, content: '{"answer":"ok"}' };
        await withProxy({ PHYSIX_AI_RATE_MAX: '2' }, async (_ask, url) => {
            const send = () =>
                fetch(`${url}/api/ai/assist`, {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json',
                        'x-physix-client': 'tab-aaaaaaaa',
                    },
                    body: JSON.stringify(pendulumBody()),
                });
            assert.equal((await send()).status, 200);
            assert.equal((await send()).status, 200);
            const limited = await send();
            assert.equal(limited.status, 429);
            assert.equal((await limited.json()).code, 'RATE_LIMITED');
        });
    });

    test('[normal] health reports provider mode and the model, never the key', async () => {
        await withProxy({}, async (_ask, url) => {
            const health = await (await fetch(`${url}/api/health`)).json();
            assert.equal(health.ai, 'provider');
            assert.equal(health.aiModel, 'gpt-4o-mini');
            assert.doesNotMatch(JSON.stringify(health), /sk-/);
        });
    });
});

describe('Gemini Helium provider', () => {
    const config = loadConfig({
        PHYSIX_AI_PROVIDER: 'gemini',
        PHYSIX_AI_API_KEY: 'gemini-test-key',
    });
    const context = validateAssistantBody(pendulumBody()).value;

    test('sends Gemini JSON with current lab context and validates the suggestion', async () => {
        let outbound;
        const reply = await requestAi(context, config, async (url, options) => {
            outbound = { url, headers: options.headers, body: JSON.parse(options.body), redirect: options.redirect };
            return Response.json({
                candidates: [
                    {
                        finishReason: 'STOP',
                        content: {
                            parts: [
                                { thought: true, text: 'Internal reasoning' },
                                {
                                    text: JSON.stringify({
                                        answer: 'Compare the recorded periods for the two lengths.',
                                        suggestedAction: {
                                            actionType: 'SET_PARAMETER',
                                            parameterKey: 'massKg',
                                            value: 0.05,
                                            reason: 'Trial 3 uses 50 g.',
                                        },
                                    }),
                                },
                            ],
                        },
                    },
                ],
            });
        });
        assert.equal(outbound.url, 'https://generativelanguage.googleapis.com/v1beta/models/gemini-helium:generateContent');
        assert.equal(outbound.headers['x-goog-api-key'], 'gemini-test-key');
        assert.equal(outbound.headers.authorization, undefined);
        assert.equal(outbound.redirect, 'manual');
        assert.equal(outbound.body.systemInstruction.parts[0].text, buildSystemPrompt(context));
        assert.equal(outbound.body.contents[0].parts[0].text, buildUserPrompt(context));
        assert.equal(outbound.body.generationConfig.responseMimeType, 'application/json');
        assert.equal(reply.source, 'provider');
        assert.equal(reply.answer, 'Compare the recorded periods for the two lengths.');
        assert.equal(reply.suggestedAction.parameterKey, 'massKg');
        assert.equal(reply.suggestedAction.value, 0.05);
        assert.equal(reply.suggestedAction.unit, 'kg');
        assert.equal(reply.contextRevision, context.contextRevision);
    });

    test('quota failures preserve the built-in guidance', async () => {
        const reply = await requestAi(context, config, async () => new Response(null, { status: 429 }));
        assert.equal(reply.source, 'built-in');
        assert.equal(reply.degraded, true);
        assert.equal(reply.error, 'PROVIDER_ERROR');
    });

    test('provider redirects are rejected without forwarding the credential', async () => {
        const reply = await requestAi(context, config, async () =>
            Response.redirect('https://example.invalid/redirect', 307),
        );
        assert.equal(reply.source, 'built-in');
        assert.equal(reply.degraded, true);
        assert.equal(reply.error, 'PROVIDER_ERROR');
    });
});

describe('requestAi without a provider', () => {
    test('[normal] no key: deterministic built-in guidance, not degraded, per language and mode', async () => {
        const config = loadConfig({});
        const en = await requestAi(
            validateAssistantBody(pendulumBody({ question: 'How does the timer work?' })).value,
            config,
        );
        assert.equal(en.source, 'built-in');
        assert.equal(en.degraded, false);
        assert.match(en.answer, /Start the stopwatch yourself/);
        const vi = await requestAi(
            validateAssistantBody(
                ohmBody({ labMode: 'open-lab', guidedStep: undefined, question: 'Làm gì?' }),
            ).value,
            config,
        );
        assert.match(vi.answer, /phòng thí nghiệm mở/);
        assert.equal(vi.contextRevision, 12);
    });
});
