import { expect, test } from './support/coverage';
import { installFrameThrottle } from './support/frameThrottle';

/**
 * SCRUM-33 accessibility and rendering-compatibility checks:
 * - Vision NFR-U8: the lab assistant opens beside the bench without covering
 *   the apparatus, measurements or controls, can be opened, used and closed
 *   from the keyboard, and returns focus to its trigger on close.
 * - Browser and Platform Compatibility: without WebGL 2.0 each lab names the
 *   missing capability instead of showing a blank 3D view, and the controls
 *   beside the bench stay usable.
 */
test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('physix.locale', 'en'));
    await installFrameThrottle(page);
});

test('Lab assistant is keyboard-operable and opens beside the bench (NFR-U8)', async ({
    page,
}, testInfo) => {
    await page.goto('/#/lab/pendulum/guided');
    const trigger = page.getByRole('button', { name: 'Lab assistant', exact: true });
    await expect(trigger).toBeEnabled();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // Open from the keyboard: focus moves into the panel.
    await trigger.focus();
    await page.keyboard.press('Enter');
    const panel = page.getByRole('dialog', { name: 'Lab assistant' });
    await expect(panel).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect
        .poll(() => page.evaluate(() => !!document.activeElement?.closest('.assistant-drawer')))
        .toBe(true);

    // The panel is not modal: no scrim, and the lab regions sit to its left.
    await expect(page.locator('.drawer-scrim')).toHaveCount(0);
    // Desktop (1600 px) and tablet landscape (1024 px).
    for (const viewport of [
        { width: 1600, height: 1000 },
        { width: 1024, height: 768 },
    ]) {
        await page.setViewportSize(viewport);
        const drawer = await panel.boundingBox();
        expect(drawer).not.toBeNull();
        for (const selector of [
            '.lab-header-actions',
            '.guided-progress',
            '.scene-container',
            '.guidance-panel',
            '.lab-action-bar',
        ]) {
            const box = await page.locator(selector).first().boundingBox();
            expect(box, `${selector} is visible at ${viewport.width}px`).not.toBeNull();
            expect(
                box!.x + box!.width,
                `${selector} ends before the assistant at ${viewport.width}px`,
            ).toBeLessThanOrEqual(drawer!.x + 1);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
            viewport.width,
        );
        await page.screenshot({
            path: testInfo.outputPath(`assistant-open-${viewport.width}.png`),
        });
    }
    await page.setViewportSize({ width: 1600, height: 1000 });

    // Use it from the keyboard: Tab to a suggested question and activate it.
    const timerQuestion = panel.getByRole('button', { name: 'How does the timer work?' });
    for (
        let i = 0;
        i < 6 && !(await timerQuestion.evaluate((el) => el === document.activeElement));
        i++
    )
        await page.keyboard.press('Tab');
    await expect(timerQuestion).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(panel.locator('.assistant-answer')).toContainText('Press T or Start timer');
    await expect(panel.locator('.assistant-answer')).toContainText('stop at N');

    // Type a question and send it with Enter.
    await panel.getByRole('textbox', { name: 'Ask about this experiment' }).focus();
    await page.keyboard.type('Why does length matter?');
    await page.keyboard.press('Enter');
    await expect(panel.getByRole('status')).toContainText('Live AI is unavailable');

    // Escape closes it and returns focus to the trigger.
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // The close button behaves the same way.
    await page.keyboard.press('Enter');
    await expect(panel).toBeVisible();
    await panel.getByRole('button', { name: 'Close assistant' }).focus();
    await page.keyboard.press('Enter');
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
});

test('Ohm’s Law assistant follows the circuit state, beside the bench and by keyboard', async ({
    page,
}, testInfo) => {
    await page.goto('/#/lab/ohms-law/guided');
    const trigger = page.getByRole('button', { name: 'Lab assistant', exact: true });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.focus();
    await page.keyboard.press('Enter');
    const panel = page.getByRole('dialog', { name: 'Lab assistant' });
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('Ohm’s Law · Guided · Step 1/6');
    await expect(panel.locator('.assistant-answer')).toContainText('Step 1/6');
    await expect
        .poll(() => page.evaluate(() => !!document.activeElement?.closest('.assistant-drawer')))
        .toBe(true);

    for (const viewport of [
        { width: 1600, height: 1000 },
        { width: 1024, height: 768 },
    ]) {
        await page.setViewportSize(viewport);
        const drawer = await panel.boundingBox();
        for (const selector of ['.ohms-header-actions', '.ohms-stage', '.ohms-sidebar']) {
            const box = await page.locator(selector).first().boundingBox();
            expect(box, `${selector} is visible at ${viewport.width}px`).not.toBeNull();
            expect(
                box!.x + box!.width,
                `${selector} ends before the assistant at ${viewport.width}px`,
            ).toBeLessThanOrEqual(drawer!.x + 1);
        }
        await page.screenshot({ path: testInfo.outputPath(`ohm-assistant-${viewport.width}.png`) });
    }
    await page.setViewportSize({ width: 1600, height: 1000 });

    // The guidance follows the authoritative state: after Auto-wire the bench
    // is wired, and the answer moves on to the next step once it is reached.
    await page.getByRole('button', { name: 'Auto-wire' }).click();
    await page.getByRole('button', { name: /Next step/ }).click();
    await expect(panel).toContainText('Step 2/6');

    // Use it from the keyboard: Tab to a suggested question and activate it.
    const meters = panel.getByRole('button', { name: 'How do I connect the meters?' });
    await meters.focus();
    await page.keyboard.press('Enter');
    await expect(panel.locator('.assistant-answer')).toContainText('ammeter in series');
    // It never acts on the circuit: no apply or record control exists in the panel.
    await expect(panel.getByRole('button', { name: /Confirm|Record|Apply/i })).toHaveCount(0);

    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
});

for (const lab of [
    {
        name: 'Simple Pendulum',
        path: '/#/lab/pendulum/guided',
        essentials: [
            'Library',
            'Lab assistant',
            'Length in metres',
            'Mass in grams',
            'Default view',
        ],
    },
    {
        name: 'Ohm’s Law',
        path: '/#/lab/ohms-law/guided',
        essentials: ['Introduction', 'Auto-wire', 'Clear Wires', '2V', 'Close Switch'],
    },
]) {
    test(`${lab.name}: Tab reaches the essential controls and each has a name`, async ({
        page,
    }) => {
        await page.goto(lab.path);
        await expect(page.locator('canvas').first()).toBeVisible();
        const visited: { name: string; tag: string }[] = [];
        for (let i = 0; i < 90; i++) {
            await page.keyboard.press('Tab');
            const entry = await page.evaluate(() => {
                const el = document.activeElement as HTMLElement | null;
                if (!el || el === document.body) return null;
                const labelledBy = el.getAttribute('aria-labelledby');
                const name =
                    el.getAttribute('aria-label') ??
                    (labelledBy ? document.getElementById(labelledBy)?.textContent : null) ??
                    ((el as HTMLInputElement).labels?.[0]?.textContent || null) ??
                    (el.textContent?.trim() || null) ??
                    el.getAttribute('title') ??
                    el.getAttribute('placeholder') ??
                    '';
                return { name: (name ?? '').replace(/\s+/g, ' ').trim(), tag: el.tagName };
            });
            if (!entry) continue;
            if (visited.length && visited[0].name === entry.name && visited.length > 5) break;
            visited.push(entry);
        }
        const unnamed = visited.filter((entry) => !entry.name);
        expect(unnamed, 'focusable controls without an accessible name').toEqual([]);
        const names = visited.map((entry) => entry.name);
        for (const essential of lab.essentials)
            expect(
                names.some((name) => name.includes(essential)),
                `${essential} is reachable`,
            ).toBe(true);
    });
}

for (const lab of [
    { name: 'Simple Pendulum', path: '/#/lab/pendulum/guided', control: 'Lab assistant' },
    { name: 'Ohm’s Law', path: '/#/lab/ohms-law/guided', control: /Next|Continue/ },
]) {
    test(`${lab.name} explains a missing WebGL 2.0 instead of a blank view`, async ({
        page,
    }, testInfo) => {
        await page.addInitScript(() => {
            const original = HTMLCanvasElement.prototype.getContext;
            // Simulate a browser or GPU without WebGL 2.0; 2D canvases still work.
            HTMLCanvasElement.prototype.getContext = function (
                this: HTMLCanvasElement,
                type: string,
                ...rest: unknown[]
            ) {
                if (type === 'webgl2') return null;
                return (original as (...args: unknown[]) => unknown).call(this, type, ...rest);
            } as typeof HTMLCanvasElement.prototype.getContext;
        });
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(lab.path);
        const message = page.locator('.webgl-unavailable');
        await expect(message).toBeVisible();
        await expect(message).toHaveAttribute('role', 'alert');
        await expect(message).toHaveAttribute('data-reason', 'unsupported');
        await expect(message).toContainText('WebGL 2.0');
        await expect(message).toContainText('graphics acceleration');
        await expect(page.locator('.scene-container canvas, .ohm-scene canvas')).toHaveCount(0);
        // The workspace around the bench still renders and responds.
        await expect(page.getByRole('button', { name: lab.control }).first()).toBeVisible();
        await page.screenshot({ path: testInfo.outputPath('webgl-unavailable.png') });
        expect(errors).toEqual([]);
    });
}
