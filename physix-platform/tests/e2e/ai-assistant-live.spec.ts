import { expect, type Page, test } from './support/coverage';

/**
 * SCRUM-94 · Live AI assistant, automated system test through the full chain:
 * browser → PhysiX server (real proxy) → stub of the OpenAI Chat Completions
 * endpoint. Run with `npm run test:e2e:ai`, which starts that stack; the spec
 * is ignored by the normal E2E run (offline build, no backend).
 *
 * Scenarios (SAD v2.7.1 T-AI-xx):
 *  AI-S1 Pendulum Guided: grounded answer, loading ≤ 200 ms, key never in the browser (T-AI-01, 04, 05, 09)
 *  AI-S2 Pendulum suggestion: Apply / out-of-range / wrong-trial / Ignore (T-AI-02, 10, 11, 12a)
 *  AI-S3 Failure and timeout keep the lab usable, Try again recovers (T-AI-03, 13)
 *  AI-S4 Ohm's Law Guided: step context, stale answer after a bench change (T-AI-06, 07, 14)
 *  AI-S5 Ohm's Law in Vietnamese with a voltage suggestion gated by the Guided step (NFR-U7, T-AI-12)
 */
test.skip(process.env.PHYSIX_E2E_AI !== '1', 'Needs the AI stack: npm run test:e2e:ai');

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
        if (!localStorage.getItem('physix.locale')) localStorage.setItem('physix.locale', 'en');
        localStorage.setItem('physix.render', 'none');
    });
});

const panel = (page: Page) => page.getByRole('dialog', { name: /Lab assistant|Trợ lý/ });

/** Records the time between Send and the loading state inside the page (no polling delay). */
async function watchLoading(page: Page) {
    await page.evaluate(() => {
        const w = window as unknown as { __aiTiming: { submit?: number; loading?: number } };
        w.__aiTiming = {};
        document.addEventListener(
            'submit',
            () => {
                w.__aiTiming.submit = performance.now();
            },
            { capture: true, once: true },
        );
        const observer = new MutationObserver(() => {
            if (!w.__aiTiming.loading && document.querySelector('[data-state="sending"]')) {
                w.__aiTiming.loading = performance.now();
                observer.disconnect();
            }
        });
        observer.observe(document.body, { subtree: true, childList: true });
    });
}

async function ask(page: Page, question: string) {
    const input = panel(page).locator('#assistant-question');
    await input.fill(question);
    await input.press('Enter');
}

test('AI-S1 Pendulum Guided: a grounded live answer, fast loading state, no key in the browser', async ({
    page,
}, info) => {
    const sent: { url: string; headers: Record<string, string>; body: string | null }[] = [];
    page.on('request', (request) => {
        if (request.url().includes('/api/ai/assist'))
            sent.push({ url: request.url(), headers: request.headers(), body: request.postData() });
    });
    await page.goto('/#/lab/pendulum/guided');
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();
    await expect(panel(page)).toContainText('Type a question to ask the live AI');
    await expect(panel(page)).not.toContainText('Live AI is not connected');

    await watchLoading(page);
    await ask(page, 'What is my period? [delay=1200]');
    await expect(panel(page).getByRole('status')).toContainText('Asking the AI lab assistant');
    // The lab is not blocked while waiting: the length field still accepts input.
    await expect(page.locator('#length-input')).toBeEnabled();
    const answer = panel(page).locator('.assistant-answer');
    await expect(answer).toContainText(
        '[Stub GPT-4o mini] Experiment simple-pendulum, mode guided, step 1, 0 confirmed rows. Not measured yet',
        { timeout: 15_000 },
    );
    await expect(panel(page)).toContainText('AI ANSWER');
    await expect(panel(page)).toContainText(
        'AI answers can be wrong. Check with your textbook or teacher.',
    );
    const timing = await page.evaluate(
        () => (window as unknown as { __aiTiming: { submit: number; loading: number } }).__aiTiming,
    );
    const loadingMs = timing.loading - timing.submit;
    info.annotations.push({ type: 'loading-ms', description: loadingMs.toFixed(1) });
    expect(loadingMs).toBeLessThan(200);

    // The browser talks only to the PhysiX server and never holds the provider key.
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toMatch(/:8788\/api\/ai\/assist$/);
    expect(Object.keys(sent[0].headers).join(' ')).not.toMatch(/authorization/i);
    const body = JSON.parse(sent[0].body ?? '{}');
    expect(body).toMatchObject({
        experimentId: 'simple-pendulum',
        labMode: 'guided',
        guidedStep: { index: 1 },
    });
    expect(body.confirmedTrials).toEqual([]);
    const bundles = await page.evaluate(async () => {
        const urls = [...document.querySelectorAll('script[src]')].map(
            (s) => (s as HTMLScriptElement).src,
        );
        return (await Promise.all(urls.map(async (u) => (await fetch(u)).text()))).join('\n');
    });
    expect(bundles).not.toContain('stub-server-side-key');
    expect(bundles).not.toContain('api.openai.com');
    await page.screenshot({ path: info.outputPath('ai-s1-pendulum-live-answer.png') });
});

test('AI-S2 Pendulum suggestions apply only after confirmation and validation', async ({
    page,
}, info) => {
    await page.goto('/#/lab/pendulum/guided');
    const length = page.locator('#length-input');
    const mass = page.locator('#mass-input');
    await expect(length).toHaveValue('0.80');
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();
    const card = panel(page).getByTestId('ai-suggestion');

    // Valid: trial 1 needs 0.50 m. Nothing changes before Apply.
    await ask(page, 'Prepare trial 1 [suggest:lengthM=0.5]');
    await expect(card).toContainText('Length 0.80 m → 0.50 m');
    await expect(length).toHaveValue('0.80');
    await page.screenshot({ path: info.outputPath('ai-s2-suggestion-card.png') });
    await card.getByRole('button', { name: 'Apply' }).click();
    await expect(panel(page).getByRole('status')).toContainText('Change applied.');
    await expect(length).toHaveValue('0.50');

    // Out of range: refused with the allowed range, nothing changes.
    await ask(page, 'Longer? [suggest:lengthM=2]');
    await card.getByRole('button', { name: 'Apply' }).click();
    await expect(panel(page).getByRole('status')).toContainText(
        'This change cannot be applied: Allowed range: 0.20–1.50 m.',
    );
    await expect(length).toHaveValue('0.50');

    // Inside the range but not the prescribed Guided value.
    await ask(page, 'Heavier? [suggest:massKg=0.2]');
    await card.getByRole('button', { name: 'Apply' }).click();
    await expect(panel(page).getByRole('status')).toContainText('trial 1 uses a mass of 100 g.');
    await expect(mass).toHaveValue('100');

    // Ignore closes the card and changes nothing.
    await ask(page, 'Again [suggest:lengthM=0.5]');
    await card.getByRole('button', { name: 'Ignore' }).click();
    await expect(card).toBeHidden();
    await expect(panel(page).getByRole('status')).toContainText(
        'Suggestion ignored. Nothing was changed.',
    );
    await expect(length).toHaveValue('0.50');
});

test('AI-S3 provider failure and timeout keep the lab usable; Try again recovers', async ({
    page,
}, info) => {
    await page.goto('/#/lab/pendulum/guided');
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();

    await ask(page, 'How does the timer work? [fail]');
    await expect(panel(page)).toContainText(
        'The AI lab assistant is not available right now. Your experiment is not affected.',
    );
    await expect(panel(page)).toContainText('BUILT-IN GUIDANCE');
    await expect(panel(page).locator('.assistant-answer')).toContainText(
        'Start the stopwatch yourself',
    );
    await expect(page.locator('#length-input')).toBeEnabled();
    await page.screenshot({ path: info.outputPath('ai-s3-provider-failure.png') });

    // Upstream slower than the server timeout (3 s in this stack, 15 s in production).
    const started = Date.now();
    await ask(page, 'Why? [slow]');
    await expect(panel(page)).toContainText('The AI service did not answer in time.', {
        timeout: 15_000,
    });
    expect(Date.now() - started).toBeLessThan(15_000);
    await expect(page.locator('#length-input')).toBeEnabled();

    // Try again re-sends the same question (still slow → unavailable again), then a normal question works.
    await panel(page).getByRole('button', { name: 'Try again' }).click();
    await expect(panel(page).getByRole('status')).toContainText('Asking the AI lab assistant');
    await expect(panel(page)).toContainText('The AI service did not answer in time.', {
        timeout: 15_000,
    });
    await ask(page, 'What should I do next?');
    await expect(panel(page)).toContainText('AI ANSWER');
});

test('AI-S4 Ohm’s Law Guided: step context and a stale answer after a bench change', async ({
    page,
}, info) => {
    await page.goto('/#/lab/ohms-law/guided');
    await page.getByRole('button', { name: 'Lab assistant' }).first().click();
    await ask(page, 'What should I do first?');
    await expect(panel(page).locator('.assistant-answer')).toContainText(
        'Experiment ohms-law, mode guided, step 1, 0 confirmed rows',
    );

    // Change the bench while a question is pending: the answer is marked as earlier state.
    await ask(page, 'Is my circuit ready? [delay=1500]');
    await page.getByRole('button', { name: 'Auto-wire' }).click();
    await expect(panel(page).getByTestId('assistant-stale')).toContainText(
        'This answer refers to an earlier state of the experiment.',
        { timeout: 15_000 },
    );
    await page.screenshot({ path: info.outputPath('ai-s4-ohm-stale-answer.png') });

    // A conductor suggestion is refused in step 1 (the Guided procedure uses X here).
    await ask(page, 'Switch conductor [suggest:conductor=Y]');
    const card = panel(page).getByTestId('ai-suggestion');
    await expect(card).toContainText('Conductor X → Y (100 Ω)');
    await card.getByRole('button', { name: 'Apply' }).click();
    await expect(panel(page).getByRole('status')).toContainText('conductor X is used in step 1');
});

test('AI-S5 Ohm’s Law in Vietnamese: localized panel, live answer, step-gated voltage suggestion', async ({
    page,
}, info) => {
    await page.addInitScript(() => localStorage.setItem('physix.locale', 'vi'));
    await page.goto('/#/lab/ohms-law/guided');
    const next = page.getByRole('button', { name: /Tiếp theo/ });
    await page.getByRole('button', { name: 'Nối dây mẫu' }).click();
    await next.click();
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible();

    await page.getByRole('button', { name: 'Trợ lý thí nghiệm' }).first().click();
    await ask(page, 'Em đặt điện áp bao nhiêu? [suggest:sourceVoltageV=4]');
    await expect(panel(page)).toContainText('TRẢ LỜI CỦA AI');
    await expect(panel(page).locator('.assistant-answer')).toContainText(
        'Thí nghiệm ohms-law, chế độ guided, bước 3, 0 lượt đã ghi',
    );
    const card = panel(page).getByTestId('ai-suggestion');
    await expect(card).toContainText('Điện áp nguồn 0.0 V → 4.0 V');
    await card.getByRole('button', { name: 'Áp dụng' }).click();
    await expect(panel(page).getByRole('status')).toContainText('mức điện áp kế tiếp là 2 V');

    await ask(page, 'Còn bây giờ? [suggest:sourceVoltageV=2]');
    await card.getByRole('button', { name: 'Áp dụng' }).click();
    await expect(panel(page).getByRole('status')).toContainText('Đã áp dụng thay đổi.');
    // Applying the answer's own suggestion is not an "earlier state".
    await expect(panel(page).getByTestId('assistant-stale')).toHaveCount(0);
    await expect(page.getByText('2.0 V').first()).toBeVisible();
    await page.screenshot({ path: info.outputPath('ai-s5-ohm-vi.png') });
});
