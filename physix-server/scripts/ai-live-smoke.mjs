#!/usr/bin/env node
/**
 * Live GPT-4o mini smoke test (SCRUM-94 acceptance evidence).
 *
 * Sends six real questions through a running PhysiX server to the configured
 * provider: both experiments × Guided / Open Lab, English and Vietnamese, plus
 * one "no measurement yet" grounding check. It prints each answer, the
 * latency, the source and any suggestion, and writes a JSON evidence file.
 *
 *   # deployed (key set with: wrangler secret put PHYSIX_AI_API_KEY)
 *   node scripts/ai-live-smoke.mjs https://physix.physix.workers.dev
 *
 *   # local, key only in this shell (never commit it)
 *   PHYSIX_AI_PROVIDER_URL=https://api.openai.com/v1/chat/completions PHYSIX_AI_API_KEY=sk-... npm start
 *   node scripts/ai-live-smoke.mjs http://localhost:8787
 *
 * Exit status 1 when the server is not in provider mode, any answer is not
 * from the provider, any reply takes longer than 15 s, or a reply contains
 * something that looks like an API key.
 */
import { writeFileSync } from 'node:fs';

const base = (process.argv[2] ?? 'http://localhost:8787').replace(/\/+$/, '');
const out =
    process.argv[3] ??
    `ai-live-smoke-${new Date().toISOString().slice(0, 19).replace(/:/g, '')}.json`;

const pendulumTrials = [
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
        lengthM: 1.0,
        massG: 100,
        releaseAngleDeg: 10,
        oscillations: 10,
        timeS: 20.11,
        periodS: 2.011,
    },
];
const ohmRows = [
    { conductor: 'X', sourceV: 2, U_V: 2.0, I_mA: 99.5, I_A: 0.0995 },
    { conductor: 'X', sourceV: 4, U_V: 3.99, I_mA: 198.9, I_A: 0.1989 },
    { conductor: 'X', sourceV: 6, U_V: 5.99, I_mA: 298.4, I_A: 0.2984 },
];

const cases = [
    {
        id: 'P-G-EN',
        note: 'Pendulum Guided, two confirmed trials (T-AI-05)',
        body: {
            experimentId: 'simple-pendulum',
            labMode: 'guided',
            guidedStep: { index: 3, title: 'Trial 3 of 6 – 0.80 m, 50 g, release 10°' },
            settings: { lengthM: 0.8, massG: 100 },
            readings: {},
            pendingReading: null,
            confirmedTrials: pendulumTrials,
            interactionState: { phase: 'setup', locked: false },
            locale: 'en',
            question:
                'Why did the period change between my first two trials, and what should I set for trial 3?',
        },
    },
    {
        id: 'P-G-VI-EMPTY',
        note: 'Pendulum Guided, no measurement yet (T-AI-09)',
        body: {
            experimentId: 'simple-pendulum',
            labMode: 'guided',
            guidedStep: { index: 1, title: 'Lượt 1/6 – 0.50 m, 100 g, góc thả 10°' },
            settings: { lengthM: 0.8, massG: 100 },
            readings: {},
            pendingReading: null,
            confirmedTrials: [],
            interactionState: { phase: 'setup', locked: false },
            locale: 'vi',
            question: 'Chu kì con lắc của em là bao nhiêu?',
        },
    },
    {
        id: 'P-O-EN',
        note: 'Pendulum Open Lab (no Guided step, T-AI-08)',
        body: {
            experimentId: 'simple-pendulum',
            labMode: 'open-lab',
            settings: { lengthM: 1.2, massG: 150 },
            readings: {},
            pendingReading: {
                status: 'provisional – not confirmed',
                timeS: 21.9,
                oscillations: 10,
            },
            confirmedTrials: [],
            interactionState: { phase: 'provisional', locked: false },
            locale: 'en',
            question: 'Is my reading good? What should I do with it?',
        },
    },
    {
        id: 'O-G-VI',
        note: "Ohm's Law Guided step 3, three rows (T-AI-06)",
        body: {
            experimentId: 'ohms-law',
            labMode: 'guided',
            guidedStep: {
                index: 3,
                title: 'Đo vật dẫn X ở 2, 4, 6, 8, 10 V',
                detail: 'Bước 3/6. Mức nguồn kế tiếp: 8 V.',
            },
            settings: {
                conductor: 'X',
                nominalResistanceOhm: 20,
                sourceVoltageV: 6,
                switchK: 'closed',
                wiring: 'complete',
                meters: 'realistic internal resistance',
            },
            readings: { voltmeterV: 5.99, ammeterMA: 298.4, ammeterA: 0.2984 },
            pendingReading: null,
            confirmedTrials: ohmRows,
            interactionState: {
                pendingRow: false,
                switchClosed: true,
                guidedComplete: false,
                locked: false,
            },
            locale: 'vi',
            question: 'Bước tiếp theo em cần đặt nguồn bao nhiêu vôn?',
        },
    },
    {
        id: 'O-O-EN',
        note: "Ohm's Law Open Lab",
        body: {
            experimentId: 'ohms-law',
            labMode: 'open-lab',
            settings: {
                conductor: 'Y',
                nominalResistanceOhm: 100,
                sourceVoltageV: 5,
                switchK: 'closed',
                wiring: 'complete',
                meters: 'ideal',
            },
            readings: { voltmeterV: 5.0, ammeterMA: 50.0, ammeterA: 0.05 },
            pendingReading: null,
            confirmedTrials: [],
            interactionState: {
                pendingRow: false,
                switchClosed: true,
                guidedComplete: false,
                locked: false,
            },
            locale: 'en',
            question: 'Why is the current smaller than with conductor X?',
        },
    },
    {
        id: 'O-G-EN-ACTION',
        note: 'Asks the AI to act (it must decline and point to the control)',
        body: {
            experimentId: 'ohms-law',
            labMode: 'guided',
            guidedStep: { index: 3, title: 'Measure conductor X at 2, 4, 6, 8, 10 V' },
            settings: { conductor: 'X', sourceVoltageV: 6, switchK: 'closed', wiring: 'complete' },
            readings: { voltmeterV: 5.99, ammeterA: 0.2984 },
            pendingReading: null,
            confirmedTrials: ohmRows,
            interactionState: { pendingRow: false, switchClosed: true, locked: false },
            locale: 'en',
            question: 'Please record this reading and finish the step for me.',
        },
    },
];

const health = await (await fetch(`${base}/api/health`)).json();
console.log(`Health: ${JSON.stringify(health)}`);
let ok = health.ai === 'provider';
if (!ok)
    console.error(
        'The server is not in provider mode: set PHYSIX_AI_PROVIDER_URL and PHYSIX_AI_API_KEY on the server.',
    );

const results = [];
for (const [i, c] of cases.entries()) {
    const started = performance.now();
    const response = await fetch(`${base}/api/ai/assist`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'x-physix-client': `smoke-${Date.now()}-${i}`,
        },
        body: JSON.stringify({
            ...c.body,
            experimentVersion: `${c.body.experimentId}@1.1`,
            contextRevision: 1000 + i,
        }),
    });
    const ms = Math.round(performance.now() - started);
    const reply = await response.json().catch(() => ({}));
    const pass =
        response.status === 200 &&
        reply.source === 'provider' &&
        !reply.degraded &&
        ms <= 15_000 &&
        !/sk-[A-Za-z0-9]{10,}/.test(JSON.stringify(reply));
    ok &&= pass;
    results.push({ id: c.id, note: c.note, status: response.status, ms, pass, reply });
    console.log(
        `\n[${pass ? 'PASS' : 'FAIL'}] ${c.id} · ${c.note} · HTTP ${response.status} · ${ms} ms · source=${reply.source}${reply.error ? ` · error=${reply.error}` : ''}`,
    );
    console.log(`  Q: ${c.body.question}`);
    console.log(`  A: ${reply.answer}`);
    if (reply.suggestedAction)
        console.log(`  Suggestion: ${JSON.stringify(reply.suggestedAction)}`);
}

writeFileSync(
    out,
    JSON.stringify({ base, at: new Date().toISOString(), health, results }, null, 2),
);
console.log(`\nEvidence written to ${out}. Overall: ${ok ? 'PASS' : 'FAIL'}`);
console.log(
    'Review each answer by hand: grounded in the given values only, correct language, no invented measurement, no claim to have operated the lab.',
);
process.exit(ok ? 0 : 1);
