import { setBobAngle } from './support/bobControl';
import { expect, type Page, test } from './support/coverage';

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('physix.render', 'none'));
});

async function guided(page: Page, locale = 'en') {
    await page.addInitScript((language) => localStorage.setItem('physix.locale', language), locale);
    await page.goto('/#/lab/pendulum/guided');
    await expect(page.locator('.manual-counting-guide summary')).toBeVisible();
}

async function release(page: Page) {
    await page.locator('#length-input').fill('0.50');
    await page.locator('#length-input').press('Tab');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await setBobAngle(page, 10);
    await page.getByRole('slider', { name: 'Bob release angle' }).press('Enter');
}

for (const [locale, width, height] of [
    ['vi', 1600, 1000],
    ['en', 1024, 768],
] as const) {
    test(`P01 keyboard guide and P02 phase reference (${locale})`, async ({ page }, info) => {
        await page.setViewportSize({ width, height });
        await guided(page, locale);
        await page.locator('.instrument-toggle').click();
        const vi = locale === 'vi';
        const guide = page.locator('.manual-counting-guide');
        const toggle = guide.locator('summary');
        const phases = guide.locator('li');
        await expect(toggle).toHaveText(
            vi ? 'Cách đếm một dao động' : 'How to count one oscillation',
        );
        for (const key of ['Enter', 'Space']) {
            await toggle.press(key);
            await expect(phases.first()).toBeVisible();
            await expect(guide.locator('.counting-direction')).toHaveText(['→', '', '←', '', '→']);
            await expect(phases).toContainText(
                vi
                    ? ['Mốc 0 chu kì', 'Biên phải', 'Nửa chu kì', 'Biên trái', 'Đủ 1 chu kì']
                    : [
                          'Start at 0',
                          'Rightmost point',
                          'Half a cycle',
                          'Leftmost point',
                          'Count 1',
                      ],
            );
            await expect(guide.locator('p').first()).toContainText(
                vi
                    ? 'Nhấn T khi quả nặng qua góc 0° từ trái sang phải. Bỏ qua lượt ngược chiều. Mỗi lần trở lại góc 0° theo chiều ban đầu là một chu kì. Nhấn T lần nữa khi đếm đủ 10 chu kì.'
                    : 'Press T when the bob crosses 0° from left to right. Skip the reverse crossing. Each return in the same direction completes one cycle. Press T again after 10 cycles.',
            );
            await guide.locator('p').first().scrollIntoViewIfNeeded();
            await expect(guide.locator('p').first()).toBeInViewport();
            await page.screenshot({ path: info.outputPath(`guide-${locale}-${key}.png`) });
            await toggle.press(key);
            await expect(phases.first()).toBeHidden();
            if (key === 'Enter') {
                const hide = page.getByRole('button', {
                    name: vi ? 'Ẩn hướng dẫn' : 'Hide instructions',
                });
                const show = page.getByRole('button', {
                    name: vi ? 'Hiện hướng dẫn' : 'Show instructions',
                });
                const control = width === 1024 ? show : hide;
                await control.press('Enter');
                await expect(width === 1024 ? hide : show).toBeVisible();
            }
        }
        await expect(page.locator('.stopwatch-reading')).toHaveText('0.00s');
        await page.goto('/#/lab/pendulum/open');
        await expect(page).toHaveURL(/experiments\/simple-pendulum/);
    });
}

test('P03 guide leaves manual timing active past 40s and P04 Retry discards provisional data', async ({
    page,
}, info) => {
    await guided(page);
    await page.clock.install();
    await page.evaluate(() => {
        window.requestAnimationFrame = (callback) =>
            window.setTimeout(() => callback(performance.now()), 250);
        window.cancelAnimationFrame = (handle) => window.clearTimeout(handle);
    });
    await page.locator('.instrument-toggle').click();
    await release(page);
    const reading = page.locator('.stopwatch-reading');
    const guide = page.locator('.manual-counting-guide summary');
    await guide.press('Enter');
    await page.clock.runFor(1500);
    await expect(reading).toHaveText('0.00s');
    await guide.press('Enter');
    await page.keyboard.press('t');
    await page.clock.runFor(2000);
    await guide.press('Enter');
    await page.clock.runFor(40000);
    await expect(page.getByRole('button', { name: /^Stop timer/ })).toBeEnabled();
    expect(parseFloat(await reading.innerText())).toBeGreaterThan(40);
    await guide.press('Enter');
    await page.keyboard.press('t');
    const frozen = await reading.innerText();
    await guide.press('Enter');
    await page.clock.runFor(1000);
    await expect(reading).toHaveText(frozen);
    await expect(page.locator('.workspace-records-heading')).toContainText('0 confirmed');
    await page.screenshot({ path: info.outputPath('manual-stop.png') });
    await page.getByRole('button', { name: 'Retry trial', exact: true }).click();
    await expect(reading).toHaveText('0.00s');
    await expect(page.locator('.workspace-records-heading')).toContainText('0 confirmed');
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeEnabled();
});
