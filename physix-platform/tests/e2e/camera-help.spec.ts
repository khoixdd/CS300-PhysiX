import { LAB_CAMERA } from '../../src/rendering/scenes/labSceneConfig';
import { OHMS_CAMERA } from '../../src/rendering/scenes/ohmsLawLabConfig';
import { cameraState } from './support/camera';
import { expect, test } from './support/coverage';
import { installFrameThrottle } from './support/frameThrottle';

function gap(a: readonly number[], b: readonly number[]) {
    return Math.hypot(...a.map((v, i) => v - b[i]));
}

for (const [id, preset] of [
    ['pendulum', LAB_CAMERA],
    ['ohms-law', OHMS_CAMERA],
] as const) {
    test(`F37 orbit, pan, zoom and restore on ${id}`, async ({ page }, info) => {
        await page.addInitScript(() => {
            localStorage.setItem('physix.locale', 'en');
        });
        await installFrameThrottle(page);
        await page.goto('/?sceneDebug=inspect#/lab/' + id + '/guided');
        await expect
            .poll(async () => (await cameraState(page))?.enabled, { timeout: 60000 })
            .toBe(true);
        const canvas = page.locator('canvas').first();
        const box = await canvas.boundingBox();
        if (!box) throw Error('Missing 3D canvas');
        const home = (await cameraState(page))!;
        expect(gap(home.target, preset.target)).toBeLessThan(0.001);
        const x = box.x + box.width * 0.4,
            y = box.y + box.height * 0.22;
        const drag = async (button: 'left' | 'right', dx: number, dy: number) => {
            await page.mouse.move(x, y);
            await page.mouse.down({ button });
            await page.mouse.move(x + dx, y + dy, { steps: 5 });
            await page.mouse.up({ button });
        };
        const read = async () => (await cameraState(page))!;
        await drag('left', 115, 30);
        await expect
            .poll(async () => gap((await read()).position, home.position))
            .toBeGreaterThan(0.05);
        expect(gap((await read()).target, home.target)).toBeLessThan(0.001);
        await page.screenshot({ path: info.outputPath(id + '-orbit.png') });
        for (let i = 0; i < 3; i++) await drag('right', box.width * 0.32, box.height * 0.55);
        await expect
            .poll(async () => gap((await read()).target, home.target))
            .toBeGreaterThan(0.05);
        const panned = await read();
        panned.target.forEach((value, i) => {
            expect(value).toBeGreaterThanOrEqual(preset.targetBounds.min[i] - 0.0001);
            expect(value).toBeLessThanOrEqual(preset.targetBounds.max[i] + 0.0001);
        });
        await page.mouse.move(x, y);
        await page.mouse.wheel(0, -800);
        await expect.poll(async () => (await read()).distance).toBeLessThan(panned.distance - 0.01);
        // The input path above uses real browser input. Exercise the zoom limits
        // in batches so software rendering needn't paint between wheel events.
        const wheelToLimit = (deltaY: number, count: number) =>
            canvas.evaluate(
                (element, { deltaY, count }) => {
                    for (let i = 0; i < count; i++) {
                        element.dispatchEvent(
                            new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true }),
                        );
                    }
                },
                { deltaY, count },
            );
        await wheelToLimit(-800, 31);
        await expect.poll(async () => (await read()).distance).toBeCloseTo(preset.minDistance, 3);
        const near = await read();
        await wheelToLimit(800, 55);
        await expect
            .poll(async () => (await read()).distance)
            .toBeGreaterThan(near.distance + 0.01);
        const far = await read();
        for (const state of [near, far]) {
            state.target.forEach((v, i) => {
                expect(v).toBeGreaterThanOrEqual(preset.targetBounds.min[i] - 0.0001);
                expect(v).toBeLessThanOrEqual(preset.targetBounds.max[i] + 0.0001);
            });
        }
        expect(far.distance).toBeLessThanOrEqual(preset.maxDistance + 0.001);
        await page.getByRole('button', { name: 'Default view', exact: true }).click();
        await expect
            .poll(async () => gap((await read()).position, home.position))
            .toBeLessThan(0.01);
        const restored = await read();
        expect(gap(restored.target, home.target)).toBeLessThan(0.01);
        console.log(id, JSON.stringify({ home, panned, near, far, restored }));
        await page.screenshot({ path: info.outputPath(id + '-reset.png') });
    });
}

test('F40 bilingual Help describes both labs and keeps the selected filters', async ({
    page,
}, info) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Lớp 11', exact: true }).click();
    await page.getByRole('combobox', { name: 'Chọn chương' }).selectOption('IV');
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('ohm');
    for (const vi of [true, false]) {
        if (!vi) await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
        const guide = page.locator('a[href="#/guide/student"]').first();
        await expect(guide).toHaveText(vi ? 'Hướng dẫn' : 'Instructions');
        await guide.press('Enter');
        const article = page.locator('.guide-page article');
        await expect(article).toContainText(vi ? 'Tiếng Việt' : 'English');
        await expect(article).toContainText(
            vi
                ? /có hướng dẫn và tự do.*bị khóa.*Chuẩn bị.*Dừng đo.*giữ số đo chưa xác nhận/
                : /Guided and Open Lab.*locked from Run until Stop timer.*without losing the unconfirmed reading/,
        );
        await page.screenshot({ path: info.outputPath(vi ? 'help-vi.png' : 'help-en.png') });
        const topics = vi
            ? {
                  library: ['Chọn lớp'],
                  camera: ['kéo chuột phải', 'Góc nhìn mặc định'],
                  pendulum: ['Nhấn T', '10 chu kì', 'nửa chu kì'],
                  ohm: ['Ngắt khóa K', 'Nối dây mẫu', 'Ghi số liệu', 'Xác nhận', 'Đo lại'],
                  open: ['N chu kì'],
                  help: ['Đóng tab'],
              }
            : {
                  library: ['grade and chapter'],
                  camera: ['right-drag', 'Default view'],
                  pendulum: ['Press T', '10 full cycles', 'half a cycle'],
                  ohm: ['Open switch K', 'Auto-wire', 'Record trial', 'Confirm', 'Measure again'],
                  open: ['chosen N'],
                  help: ['Closing the tab'],
              };
        for (const [slug, parts] of Object.entries(topics)) {
            await page.locator(`.guide-index a[href="#/guide/student/${slug}"]`).click();
            for (const part of parts) await expect(article).toContainText(part);
            if (slug === 'pendulum' || slug === 'ohm') {
                await expect(article.locator('ol li strong')).toHaveCount(6);
                if (slug === 'pendulum') {
                    await article.locator('summary').click();
                    const rows = article.locator('tbody tr');
                    await expect(rows).toHaveCount(6);
                    await expect(rows.last().locator('td')).toHaveText([
                        vi ? '0,80 m' : '0.80 m',
                        '100 g',
                        '5°',
                    ]);
                } else {
                    await expect(article.locator('li').nth(3)).toContainText('0 V');
                    await expect(article.locator('li').nth(4)).toContainText('5/5');
                }
                await expect(article.locator('video')).toBeVisible();
                await expect(article.locator('video track')).toHaveCount(2);
            }
            if (slug === 'help') {
                const question = article.locator('li strong').first();
                const answer = article.locator('li p').first();
                await expect(article.locator('li strong')).toHaveCount(4);
                await expect(article.locator('li p')).toHaveCount(4);
                await expect(question).toHaveText(vi ? 'Nút bị mờ?' : 'Button disabled?');
                await expect(answer).toContainText(
                    vi ? 'Kiểm tra chiều dài' : 'Check the target length',
                );
                await page.screenshot({ path: info.outputPath(vi ? 'faq-vi.png' : 'faq-en.png') });
            }
        }
        await page.locator('.guide-audiences a').last().click();
        await page.locator('.guide-index a[href="#/guide/teacher/pendulum"]').click();
        await expect(article).toContainText('N = 20');
        await page.locator('.app-header nav a[href="#/"]').click();
        await expect(page.locator('.chapter-picker select')).toHaveValue('IV');
        await expect(page.getByRole('textbox')).toHaveValue('ohm');
        await expect(page.locator('.experiment-card')).toHaveCount(1);
    }
});

test('F40 shared teacher link survives language changes and mobile reload', async ({
    page,
}, info) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/guide/teacher/ohm');
    const article = page.locator('.guide-page article');
    await expect(article).toContainText('Minh họa định luật Ohm');
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await page.reload();
    await expect(article).toContainText('Demonstrating Ohm’s law');
    await expect(article.locator('video source')).toHaveAttribute('src', /ohms-law-walkthrough/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        390,
    );
    await page.screenshot({ path: info.outputPath('teacher-mobile.png'), fullPage: true });
    await page.locator('.guide-index a[href="#/guide/teacher/pendulum"]').click();
    await article.locator('summary').click();
    await expect(article.locator('tbody tr')).toHaveCount(6);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
