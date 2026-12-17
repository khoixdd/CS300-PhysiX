#!/usr/bin/env node
/**
 * Local stand-in for the OpenAI Chat Completions endpoint (SCRUM-94).
 *
 * Automated system tests and offline demonstrations use it instead of the real
 * GPT-4o mini, so they are deterministic, free and need no key. It accepts the
 * same request as https://api.openai.com/v1/chat/completions and answers in
 * the JSON format the PhysiX prompt asks for. The answer quotes the context it
 * received, so a test can prove that the live experiment context travelled
 * browser → PhysiX server → provider.
 *
 * Markers in the question select a behaviour:
 *   [fail]                  HTTP 500 (provider error)
 *   [slow]                  answers after 30 s (longer than the server timeout)
 *   [delay=ms]              answers after the given delay
 *   [suggest:key=value]     adds a suggestedAction, e.g. [suggest:massKg=0.05] or [suggest:conductor=Y]
 *   [plain]                 answers with plain text instead of JSON
 *
 * Usage:  node scripts/stub-openai.mjs [port]   (default 8790)
 * Then:   PHYSIX_AI_PROVIDER_URL=http://127.0.0.1:8790/v1/chat/completions PHYSIX_AI_API_KEY=stub npm start
 */
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';

function contextFrom(userPrompt) {
    const line = String(userPrompt).split('\n')[1] ?? '{}';
    try {
        return JSON.parse(line);
    } catch {
        return {};
    }
}

export function stubAnswer(body) {
    const system = body?.messages?.[0]?.content ?? '';
    const user = body?.messages?.[1]?.content ?? '';
    const question = /Question: ([\s\S]*)$/.exec(user)?.[1] ?? '';
    const context = contextFrom(user);
    const vi = /Answer in Vietnamese/.test(system);
    const step = context.guidedStep ? `${context.guidedStep.index}` : vi ? 'không có' : 'none';
    const trials = Array.isArray(context.confirmedTrials) ? context.confirmedTrials.length : 0;
    const answer = vi
        ? `[Stub GPT-4o mini] Thí nghiệm ${context.experimentId}, chế độ ${context.labMode}, bước ${step}, ${trials} lượt đã ghi.${trials === 0 ? ' Em chưa có số đo nào, hãy đo trước.' : ''}`
        : `[Stub GPT-4o mini] Experiment ${context.experimentId}, mode ${context.labMode}, step ${step}, ${trials} confirmed rows.${trials === 0 ? ' Not measured yet: take a reading first.' : ''}`;
    const suggest = /\[suggest:(\w+)=([\w.]+)\]/.exec(question);
    const suggestedAction = suggest
        ? {
              actionType: 'SET_PARAMETER',
              parameterKey: suggest[1],
              value: /^[XY]$/.test(suggest[2]) ? suggest[2] : Number(suggest[2]),
              reason: vi ? 'Gợi ý từ trợ lí thử nghiệm.' : 'Suggested by the stub assistant.',
          }
        : null;
    return { question, plain: question.includes('[plain]'), content: { answer, suggestedAction } };
}

export function startStubProvider(port = 8790, host = '127.0.0.1') {
    const requests = [];
    const server = createServer((req, res) => {
        let raw = '';
        req.on('data', (chunk) => (raw += chunk));
        req.on('end', () => {
            let body = {};
            try {
                body = JSON.parse(raw || '{}');
            } catch {
                /* answered below */
            }
            requests.push({
                at: new Date().toISOString(),
                authorization: Boolean(req.headers.authorization),
                body,
            });
            const { question, plain, content } = stubAnswer(body);
            const delay = question.includes('[slow]')
                ? 30_000
                : Number(/\[delay=(\d+)\]/.exec(question)?.[1] ?? 0);
            setTimeout(() => {
                if (
                    !req.headers.authorization?.startsWith('Bearer ') ||
                    question.includes('[fail]')
                ) {
                    res.writeHead(question.includes('[fail]') ? 500 : 401, {
                        'content-type': 'application/json',
                    });
                    res.end(JSON.stringify({ error: { message: 'stub failure' } }));
                    return;
                }
                res.writeHead(200, { 'content-type': 'application/json' });
                res.end(
                    JSON.stringify({
                        id: 'chatcmpl-stub',
                        model: body.model,
                        choices: [
                            {
                                index: 0,
                                message: {
                                    role: 'assistant',
                                    content: plain ? content.answer : JSON.stringify(content),
                                },
                            },
                        ],
                    }),
                );
            }, delay);
        });
    });
    return new Promise((resolve) =>
        server.listen(port, host, () =>
            resolve({
                server,
                requests,
                url: `http://${host}:${server.address().port}/v1/chat/completions`,
            }),
        ),
    );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const port = Number(process.argv[2] ?? 8790);
    const { url } = await startStubProvider(port);
    console.log(`Stub OpenAI provider listening at ${url}`);
}
