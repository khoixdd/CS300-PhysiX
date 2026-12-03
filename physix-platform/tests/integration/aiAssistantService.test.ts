import { describe, expect, it } from 'vitest';

import {
    anonymousClientId,
    askAssistant,
    contextBytes,
    MAX_ASSISTANT_CONTEXT_BYTES,
    MAX_ASSISTANT_QUESTION_LENGTH,
    normalizeApiUrl,
    submitContentError,
} from '@/services/aiAssistantService';

/**
 * Deployment contract of the browser adapter (SCRUM-34): the public build
 * variable may be a full URL or a bare hostname, and without a configured
 * backend the lab answers from built-in guidance instead of failing.
 */
describe('aiAssistantService deployment contract', () => {
    it('normalizes the public backend URL', () => {
        expect(normalizeApiUrl(undefined)).toBeNull();
        expect(normalizeApiUrl('   ')).toBeNull();
        // Cloudflare Worker deployment: page and API share one origin.
        expect(normalizeApiUrl('same-origin')).toBe('');
        expect(normalizeApiUrl('SAME-ORIGIN')).toBe('');
        expect(normalizeApiUrl('https://physix-api.onrender.com/')).toBe(
            'https://physix-api.onrender.com',
        );
        expect(normalizeApiUrl('physix-api.onrender.com')).toBe('https://physix-api.onrender.com');
        expect(normalizeApiUrl('http://localhost:8787')).toBe('http://localhost:8787');
    });

    it('falls back to built-in guidance when no backend is configured', async () => {
        // The test build sets no VITE_PHYSIX_API_URL, like an offline deployment.
        const reply = await askAssistant({
            experimentId: 'ohms-law',
            stepIndex: 2,
            question: 'What should I do next?',
        });
        expect(reply.source).toBe('unavailable');
        expect(reply.degraded).toBe(true);
        expect(reply.answer).toMatch(/20 Ω/);
        expect(await submitContentError({ experimentId: 'ohms-law', message: 'x' })).toBeNull();
    });
});

describe('aiAssistantService rate-limit identity and limits', () => {
    it('keeps one anonymous id per tab and never a personal value', () => {
        window.sessionStorage.removeItem('physix_ai_client');
        const first = anonymousClientId();
        expect(first).toMatch(/^[0-9a-f-]{36}$/);
        expect(anonymousClientId()).toBe(first);
    });

    it('answers over-long questions from built-in guidance without calling the backend', async () => {
        const reply = await askAssistant({
            experimentId: 'simple-pendulum',
            stepIndex: 0,
            question: 'x'.repeat(MAX_ASSISTANT_QUESTION_LENGTH + 1),
        });
        expect(MAX_ASSISTANT_QUESTION_LENGTH).toBe(500);
        expect(reply.source).toBe('unavailable');
    });

    it('measures the context as UTF-8 JSON and keeps oversized contexts local', async () => {
        expect(MAX_ASSISTANT_CONTEXT_BYTES).toBe(16384);
        expect(contextBytes(undefined)).toBe(0);
        expect(contextBytes({ U: 'Ω' })).toBe(10); // {"U":"Ω"}: Ω is 2 bytes
        const reply = await askAssistant({
            experimentId: 'ohms-law',
            stepIndex: 2,
            question: 'Why?',
            verifiedStateSummary: { note: 'x'.repeat(MAX_ASSISTANT_CONTEXT_BYTES) },
        });
        expect(reply.source).toBe('unavailable');
    });
});
