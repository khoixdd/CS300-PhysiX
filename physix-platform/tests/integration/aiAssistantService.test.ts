import { describe, expect, it } from 'vitest';

import { askAssistant, normalizeApiUrl, submitContentError } from '@/services/aiAssistantService';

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
