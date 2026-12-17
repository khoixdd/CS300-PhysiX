import { PerspectiveCamera, Vector3 } from 'three';

import { LAB_CAMERA, pendulumBobWorld } from '../../src/rendering/scenes/labSceneConfig';
import { setBobAngle } from './support/bobControl';
import { cameraState } from './support/camera';
import { expect, test } from './support/coverage';
import { installFrameThrottle } from './support/frameThrottle';

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('physix.locale', 'en'));
    await installFrameThrottle(page);
});

test('Library, manual six-trial flow, four conclusion rows, PDF and Open Lab', async ({
    page,
}, testInfo) => {
    // Software WebGL on CI makes each rendered frame expensive; four virtual
    // frames per second keeps the fixed-timestep solver advancing (250 steps
    // per frame is the cap) while fitting inside the test budget.
    test.setTimeout(900_000);
    // No WebGL for this long workflow: physics now runs in the workspace clock,
    // not in the renderer, so timing stays deterministic on slow CI runners.
    await page.addInitScript(() => window.localStorage.setItem('physix.render', 'none'));
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Choose your next discovery' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('pendulum');
    await expect(page.locator('.experiment-card')).toHaveCount(1);
    await page.getByRole('link', { name: 'Explore experiment' }).click();
    const video = page.getByLabel('Pendulum measurement demonstration');
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute('preload', 'none');
    await video.evaluate((element: HTMLVideoElement) => element.load());
    await expect
        .poll(() => video.evaluate((element: HTMLVideoElement) => element.duration))
        .toBeGreaterThan(10);
    await expect(page.getByRole('link', { name: 'Locked', exact: true })).toHaveAttribute(
        'aria-disabled',
        'true',
    );
    await page.screenshot({ path: testInfo.outputPath('introduction.png'), fullPage: false });
    await page.getByRole('button', { name: 'Start Guided', exact: true }).click();
    const trialSteps = page.getByRole('list', { name: 'Trial steps' });
    await expect(trialSteps).toBeVisible();
    await expect(trialSteps.locator('[aria-current="step"]')).toContainText('Set conditions');
    const detailed = page.getByText('Detailed instructions', { exact: true });
    await expect(page.getByRole('heading', { name: 'What to do' })).toBeHidden();
    await detailed.press('Enter');
    await expect(page.getByRole('heading', { name: 'What to do' })).toBeVisible();
    await detailed.press('Enter');
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeDisabled();
    await page.getByRole('textbox', { name: 'Length in metres' }).fill('bad');
    await page.getByRole('textbox', { name: 'Length in metres' }).press('Tab');
    await expect(page.getByRole('alert')).toContainText('0.20 to 1.50');
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();
    await expect(page.getByText('Live AI is not connected')).toBeVisible();
    await page.getByRole('button', { name: 'Review suggestion' }).click();
    await expect(page.getByRole('textbox', { name: 'Length in metres' })).toHaveValue('bad');
    await page.getByRole('button', { name: 'Confirm & apply' }).click();
    await page.getByRole('button', { name: 'Close assistant', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeEnabled();
    await page.screenshot({ path: testInfo.outputPath('setup.png'), fullPage: false });
    // Virtual wall-clock controls browser RAFs; the actual domain solver still advances.
    await page.clock.install();
    // Schedule four rendering frames/s for repeatable virtual-clock intervals,
    // overriding the throttled loop installed for headless WebGL. Each frame
    // advances at most 250 solver steps (0.25 s), so the stopwatch still reaches
    // the planned manual timing; no records or physics state are injected.
    await page.evaluate(() => {
        window.requestAnimationFrame = (callback) =>
            window.setTimeout(() => callback(performance.now()), 250);
        window.cancelAnimationFrame = (handle) => window.clearTimeout(handle);
    });
    const plan = [
        [0.5, 100, 10, 14.2],
        [1, 100, 10, 20.1],
        [0.8, 50, 10, 18],
        [0.8, 200, 10, 18],
        [0.8, 100, 10, 18],
        [0.8, 100, 5, 18],
    ];
    for (let index = 0; index < plan.length; index++) {
        const [length, mass, angle, seconds] = plan[index];
        for (const [label, value] of [
            ['Length in metres', length],
            ['Mass in grams', mass],
        ] as const) {
            const field = page.getByRole('textbox', { name: label });
            await field.fill(String(value));
            await field.press('Tab');
        }
        await page.getByRole('button', { name: 'Run', exact: true }).click();
        await expect(
            page.getByRole('button', { name: 'Lab assistant', exact: true }),
        ).toBeDisabled();
        await expect(page.getByRole('textbox', { name: 'Length in metres' })).toBeDisabled();
        const bob = page.getByRole('slider', { name: 'Bob release angle' });
        await setBobAngle(page, angle);
        await bob.press('Enter');
        await page.clock.runFor(300);
        await expect(page.getByLabel('Stopwatch reading')).toHaveText('0.00s');
        await page.keyboard.press('t');
        await page.clock.runFor(seconds * 1000);
        await page.keyboard.press('t');
        await expect(page.getByLabel('Stopwatch reading')).not.toHaveText('0.00s');
        if (index === 0) {
            await page.screenshot({ path: testInfo.outputPath('frozen.png'), fullPage: false });
            await expect(page.locator('.workspace-records-heading')).toContainText('0 confirmed');
        }
        await page
            .getByRole('button', {
                name: index === 5 ? 'Confirm measurements' : 'Next trial',
                exact: true,
            })
            .click();
        if (index === 0) {
            await expect(page.locator('.workspace-records-heading')).toContainText('1 confirmed');
            await page.getByRole('button', { name: 'Restart experiment', exact: true }).click();
            await expect(page.getByRole('dialog')).toContainText('1 confirmed');
            await page.getByRole('button', { name: 'Cancel', exact: true }).click();
        }
    }
    await expect(page).toHaveURL(/results\/guided/);
    await expect(page.locator('.conclusion-table tbody>tr')).toHaveCount(4);
    await expect(page.getByRole('button', { name: 'Submit conclusions' })).toBeDisabled();
    await page.screenshot({ path: testInfo.outputPath('results-before.png'), fullPage: false });
    for (const [name, value] of Object.entries({
        'length.sqrt': 'true',
        'length.double': 'false',
        'mass.independent': 'true',
        'mass.heavier': 'false',
        'angle.small': 'true',
        'angle.unlimited': 'false',
        formula: 'pendulum',
    })) {
        await page.locator(`input[name="${name}"][value="${value}"]`).check();
    }
    await page.getByRole('button', { name: 'Submit conclusions' }).click();
    await expect(
        page.getByRole('heading', { name: 'Guided investigation completed' }),
    ).toBeVisible();
    await expect(page.locator('.pair-title span')).toHaveText([
        'Trials 1 & 2',
        'Trials 3 & 4',
        'Trials 5 & 6',
    ]);
    await expect(page.locator('.pair-card .check-result.good')).toHaveCount(3);
    await page.clock.runFor(800);
    await page.screenshot({ path: testInfo.outputPath('results-passed.png'), fullPage: false });
    await page.getByRole('link', { name: 'Export report' }).click();
    // E01–E05. Filter the preview, cancel, then recover a browser download failure.
    const choices = page.getByRole('checkbox');
    const downloadButton = page.getByRole('button', { name: 'Download PDF', exact: true });
    const preview = page.locator('.report-preview');
    await expect(choices).toHaveCount(6);
    await expect(preview).toContainText('6 selected trials');
    await choices.first().uncheck();
    await expect(preview).toContainText('5 selected trials');
    await page.getByRole('link', { name: 'Back to results' }).click();
    await expect(
        page.getByRole('heading', { name: 'Guided investigation completed' }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Export report' }).click();
    for (const choice of await choices.all()) await choice.uncheck();
    await expect(downloadButton).toBeDisabled();
    await expect(page.getByText('Select at least one trial.')).toBeVisible();
    for (const choice of await choices.all()) await choice.check();
    await page.evaluate(() => {
        const original = URL.createObjectURL;
        URL.createObjectURL = (value) => {
            if (value instanceof Blob && value.type === 'application/pdf') {
                URL.createObjectURL = original;
                throw new Error('PDF download unavailable');
            }
            return original(value);
        };
    });
    await downloadButton.click();
    await expect(page.getByRole('alert')).toContainText('PDF download unavailable');
    await expect(preview).toContainText('6 selected trials');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download PDF', exact: true }).click();
    const file = await download;
    await file.saveAs(testInfo.outputPath('pendulum-report.pdf'));
    await expect(page.getByRole('status')).toContainText('offered for download');
    await page.screenshot({ path: testInfo.outputPath('export.png'), fullPage: false });
    await page.getByRole('link', { name: 'Back to results' }).click();
    await page.getByRole('link', { name: 'Enter Open Lab' }).click();
    await expect(page.locator('.open-lab-banner')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeEnabled();
    await page.screenshot({ path: testInfo.outputPath('open-lab.png'), fullPage: false });
    // P05: use the real six-trial pass, including submitted conclusions and unlock.
    const session = () =>
        page.evaluate(() => [
            sessionStorage.getItem('physix_pendulum_session'),
            sessionStorage.getItem('physix_unlocked_experiments'),
        ]);
    const beforeGuide = await session();
    expect(beforeGuide[0]).toBeTruthy();
    expect(beforeGuide[1]).toBeTruthy();
    const guide = page.locator('.manual-counting-guide summary');
    await guide.press('Enter');
    await expect(page.locator('.counting-milestones')).toBeVisible();
    await guide.press('Enter');
    expect(await session()).toEqual(beforeGuide);
    await page.getByRole('combobox', { name: 'Language' }).selectOption('vi');
    await page.evaluate(() => {
        location.hash = '/results/guided';
    });
    await expect(
        page.getByRole('heading', { name: 'Hoàn thành thực hành có hướng dẫn' }),
    ).toBeVisible();
    await expect(page.locator('.results-title-meta .grade-pill')).toHaveText('6 lượt đo đã ghi');
    await expect(page.locator('.conclusion-table tbody>tr')).toHaveCount(4);
    await page.screenshot({ path: testInfo.outputPath('results-vi.png'), fullPage: false });
    await testInfo.attach('results-vi-copy', {
        body: await page.locator('main').innerText(),
        contentType: 'text/plain',
    });
    expect(errors).toEqual([]);
});

test('Guided length snaps from both sides without trapping the slider', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('physix.render', 'none'));
    await page.goto('/#/lab/pendulum/guided');
    const slider = page.getByRole('slider', { name: 'Length slider' });
    const length = page.getByRole('textbox', { name: 'Length in metres' });
    const box = await slider.boundingBox();
    if (!box) throw new Error('Missing length slider');
    // Chromium reserves half the 16px thumb at either end of this 0.2–1.5 m track.
    const move = (metres: number) =>
        page.mouse.move(
            box.x + 8 + ((metres - 0.2) / 1.3) * (box.width - 16),
            box.y + box.height / 2,
            { steps: 4 },
        );
    await move(0.8);
    await page.mouse.down();
    await move(0.52);
    await expect(length).toHaveValue('0.50');
    await move(0.4);
    expect(Number(await length.inputValue())).toBeLessThan(0.43);
    await move(0.48);
    await page.mouse.up();
    await expect(length).toHaveValue('0.50');
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeEnabled();
    await slider.press('ArrowRight');
    await expect(length).toHaveValue('0.51');
});

test('Vietnamese cues follow the next control without shrinking the 3D view', async ({ page }) => {
    await page.setViewportSize({ width: 1536, height: 744 });
    await page.addInitScript(() => localStorage.setItem('physix.render', 'none'));
    await page.goto('/#/lab/pendulum/guided');
    await page.getByRole('combobox', { name: 'Language' }).selectOption('vi');
    const cue = page.locator('.pendulum-target-cue');
    const bar = page.locator('.lab-action-bar');
    const stage = page.locator('.lab-stage-view');
    const restart = bar.getByRole('button', { name: 'Làm lại thí nghiệm' });
    await expect(restart).toBeEnabled();
    await expect(cue).toHaveText('Đặt chiều dài 0.50 m');
    const initialHeight = await stage.evaluate((el) => el.clientHeight);
    expect(initialHeight).toBeGreaterThan(500);
    expect(await stage.evaluate((el) => el.clientWidth)).toBe(1536);
    const panel = page.locator('.lab-panel-left');
    const compactWidth = await panel.evaluate((el) => el.clientWidth);
    await panel.locator('summary').click();
    expect(await panel.evaluate((el) => el.clientWidth)).toBeGreaterThan(compactWidth);
    await panel.locator('summary').click();
    await expect(cue).toBeInViewport();
    if (
        await page.evaluate(
            () =>
                CSS.supports('position-visibility: anchors-visible') &&
                CSS.supports('position-area: left'),
        )
    ) {
        const bubble = await cue.boundingBox();
        const field = await page.locator('#length-input').boundingBox();
        const scene = await stage.boundingBox();
        if (!bubble || !field || !scene) throw new Error('Expected visible cue, field and stage');
        expect(bubble.x + bubble.width).toBeLessThanOrEqual(scene.x + scene.width);
        expect(Math.abs(bubble.y + bubble.height / 2 - field.y - field.height / 2)).toBeLessThan(2);
    }
    for (const [id, value] of [
        ['mass', '150'],
        ['length', '0.50'],
        ['mass', '100'],
    ]) {
        const input = page.locator(`#${id}-input`);
        await input.fill(value);
        await input.press('Enter');
        if (id === 'length') await expect(cue).toHaveText('Đặt khối lượng 100 g');
    }
    await expect(cue).toHaveCount(0);
    const run = bar.getByRole('button', { name: 'Chuẩn bị', exact: true });
    await expect(run).toHaveAttribute('data-action-cue', 'Bấm Chuẩn bị');
    const bubbleColor = await run.evaluate((el) => getComputedStyle(el, '::before').backgroundColor);
    expect(bubbleColor).not.toBe('rgba(0, 0, 0, 0)');
    await run.click();
    await expect(restart).toBeDisabled();
    const bob = page.locator('.bob-keyboard-control');
    for (let i = 0; i < 20; i++) await bob.press('ArrowLeft');
    await bob.press('Enter');
    await expect(cue).toHaveText('Bắt đầu khi qua góc 0° từ trái sang phải');
    await expect(cue).toBeInViewport();
    await page.keyboard.press('t');
    await expect(cue).toHaveText('Dừng khi đủ 10 chu kì');
    expect(await stage.evaluate((el) => el.clientHeight)).toBe(initialHeight);
    await page.setViewportSize({ width: 1366, height: 645 });
    await expect(cue).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.stop-button')).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('t');
    await expect(page.locator('.period-reading')).toBeInViewport({ ratio: 1 });
});

test('Open Lab explains manual timing and restores each chosen oscillation count', async ({
    page,
}) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.addInitScript(() => {
        localStorage.setItem('physix.render', 'none');
        sessionStorage.setItem('physix_unlocked_experiments', '{"simple-pendulum":true}');
    });
    await page.goto('/#/lab/pendulum/open');
    const showInstructions = page.getByRole('button', { name: 'Show instructions' });
    await expect(showInstructions).toBeVisible();
    const guide = page.getByText('How to count one oscillation', { exact: true });
    await guide.press('Enter');
    await expect(page.getByText('Half a cycle', { exact: true })).toBeVisible();
    await guide.press('Enter');
    await expect(page.getByText('Half a cycle', { exact: true })).toBeHidden();
    await showInstructions.click();

    const count = page.getByRole('textbox', { name: 'Oscillation count (N)' });
    const run = page.getByRole('button', { name: 'Run', exact: true });
    for (const selected of ['5', '20']) {
        await count.fill(selected);
        await guide.press('Enter');
        await expect(page.locator('.manual-counting-guide p').first()).toContainText(
            `Press T again after ${selected} cycles.`,
        );
        await guide.press('Enter');
        await run.click();
        await expect(count).toBeDisabled();
        await setBobAngle(page, 5);
        await page.getByRole('slider', { name: 'Bob release angle' }).press('Enter');
        await page.getByRole('button', { name: /^Start timer/ }).click();
        await expect(page.getByText(`Press T after ${selected} full cycles.`)).toBeVisible();
        await expect(page.getByLabel('Stopwatch reading')).not.toHaveText('0.00s');
        await page.getByRole('button', { name: /^Stop timer/ }).click();
        await expect(page.getByText(`t / ${selected}`, { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Record trial', exact: true }).click();
    }
    for (const invalid of ['0', '-1', '2.5', 'Infinity']) {
        await count.fill(invalid);
        await expect(run).toBeDisabled();
        await expect(count).toHaveAttribute('aria-invalid', 'true');
    }
    await page.reload();
    await expect(page.locator('.workspace-records-heading')).toContainText('2 confirmed');
    await page.getByRole('button', { name: 'View Open Lab results' }).click();
    const rows = page
        .getByRole('table', { name: 'Confirmed pendulum measurements' })
        .locator('tbody tr');
    for (const [index, selected] of [5, 20].entries()) {
        const cells = rows.nth(index).getByRole('cell');
        await expect(cells.nth(-3)).toHaveText(String(selected));
        const elapsed = Number(await cells.nth(-2).innerText());
        const period = Number(await cells.nth(-1).innerText());
        expect(period).toBeCloseTo(elapsed / selected, 2);
    }
    await expect(page.getByRole('img', { name: /period against length/i })).toBeVisible();
});

test('direct Open Lab access is guarded and catalog availability is honest', async ({ page }) => {
    await page.goto('/#/lab/pendulum/open');
    await expect(page).toHaveURL(/experiments\/simple-pendulum/);
    await page.getByRole('link', { name: 'Back to library' }).click();
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('ohm');
    await expect(page.getByRole('heading', { name: 'Ohm’s Law', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Explore experiment' })).toHaveCount(1);
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('sound');
    await page.getByRole('link', { name: 'Explore experiment' }).click();
    await expect(
        page.getByRole('button', { name: 'Interactive experiment coming soon' }),
    ).toBeDisabled();
});

test('direct 3D bob drag releases motion and Retry discards only the provisional reading', async ({
    page,
}, testInfo) => {
    test.setTimeout(600_000);
    await page.goto('/?sceneDebug=inspect#/lab/pendulum/guided');
    // Faster frames for pointer hit-testing; light render mode keeps this cheap.
    await page.evaluate(() => {
        window.requestAnimationFrame = (callback) =>
            window.setTimeout(() => callback(performance.now()), 50);
        window.cancelAnimationFrame = (handle) => window.clearTimeout(handle);
    });
    const field = page.getByRole('textbox', { name: 'Length in metres' });
    await field.fill('0.555');
    await field.press('Tab');
    await expect(field).toHaveValue('0.555');
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeDisabled();
    await field.fill('0.5');
    await field.press('Tab');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    const bounds = await page.locator('canvas').boundingBox();
    if (!bounds) throw new Error('3D canvas did not mount');
    // Project the renderer's resting bob into the test viewport to target the
    // real mesh. The UI test does not call release or modify simulation state.
    const camera = new PerspectiveCamera(
        LAB_CAMERA.fov,
        bounds.width / bounds.height,
        LAB_CAMERA.near,
        LAB_CAMERA.far,
    );
    camera.position.set(...LAB_CAMERA.position);
    camera.lookAt(...LAB_CAMERA.target);
    camera.updateMatrixWorld();
    // Bob centre at rest for the 0.5 m string, from the shared rig datums (metres).
    const point = new Vector3(...pendulumBobWorld(0, -0.5)).project(camera);
    const x = bounds.x + ((point.x + 1) * bounds.width) / 2;
    const y = bounds.y + ((1 - point.y) * bounds.height) / 2;
    await page.mouse.move(x, y);
    const beforeDrag = await cameraState(page);
    expect(beforeDrag?.enabled).toBe(true);
    await page.mouse.down();
    expect((await cameraState(page))?.enabled).toBe(false);
    await page.mouse.move(x + 50, y, { steps: 12 });
    expect((await cameraState(page))?.position).toEqual(beforeDrag?.position);
    await page.mouse.up();
    expect((await cameraState(page))?.enabled).toBe(true);
    await page.waitForTimeout(300);
    await expect(page.getByRole('button', { name: /^Start timer/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Lab assistant', exact: true })).toBeDisabled();
    await page.getByRole('button', { name: /^Start timer/ }).click();
    await expect(page.getByLabel('Stopwatch reading')).not.toHaveText('0.00s');
    await page.getByRole('button', { name: /^Stop timer/ }).click();
    await expect(page.getByRole('button', { name: 'Lab assistant', exact: true })).toBeEnabled();
    await page.getByRole('button', { name: 'Next trial', exact: true }).click();
    await expect(page.locator('.workspace-records-heading')).toContainText('1 confirmed');
    await field.fill('1');
    await field.press('Tab');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    const bob = page.getByRole('slider', { name: 'Bob release angle' });
    for (let i = 0; i < 20; i++) await bob.press('ArrowRight');
    await bob.press('Enter');
    await page.getByRole('button', { name: /^Start timer/ }).click();
    await expect(page.getByLabel('Stopwatch reading')).not.toHaveText('0.00s');
    await page.getByRole('button', { name: /^Stop timer/ }).click();
    await page.getByRole('button', { name: 'Retry trial', exact: true }).click();
    await expect(page.locator('.workspace-records-heading')).toContainText('1 confirmed');
    await page.getByRole('button', { name: 'Stopwatch', exact: true }).click();
    await expect(page.getByLabel('Stopwatch reading')).toHaveText('0.00s');
    // Use-Case Specification v3.0 §5 point 6 (all experiments): reloading the
    // tab keeps the confirmed trial; the discarded provisional reading is gone.
    await page.reload();
    await expect(page.locator('.workspace-records-heading')).toContainText('1 confirmed');
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeVisible();
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.screenshot({ path: testInfo.outputPath('laptop-1366.png'), fullPage: false });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
    );
});
