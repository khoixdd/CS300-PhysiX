import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const output = path.join(root, 'Project Assignments', 'PA3', '05_UI_Design', 'Option B');
await mkdir(path.join(output, 'source', 'assets'), { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
    const page = await browser.newPage({
        viewport: { width: 1600, height: 1000 },
        deviceScaleFactor: 1,
    });
    await page.goto('http://127.0.0.1:5173/');
    await expect(page.locator('.experiment-card')).toHaveCount(17);
    const catalog = await page.locator('.experiment-card').evaluateAll((cards) =>
        cards.map((card) => ({
            uc: card.dataset.useCase,
            category: card.dataset.category,
            title: card.querySelector('h3').textContent.trim(),
            description: card.querySelector('.experiment-card-body > p').textContent.trim(),
            artwork: card.querySelector('.catalogue-artwork')?.outerHTML ?? null,
            available: card.querySelector('.availability').classList.contains('is-available'),
        })),
    );
    await writeFile(
        path.join(output, 'source', 'catalog-data.js'),
        `window.CATALOG = ${JSON.stringify(catalog, null, 2)};\n`,
        'utf8',
    );
    await page.goto('http://127.0.0.1:5173/#/lab/pendulum/guided');
    const length = page.getByRole('textbox', { name: 'Chiều dài theo mét' });
    await length.fill('0.5');
    await length.press('Tab');
    await page.waitForTimeout(2200);
    await page.getByRole('button', { name: 'Chuẩn bị', exact: true }).click();
    const bob = page.getByRole('slider', { name: 'Góc thả quả nặng' });
    for (let i = 0; i < 20; i++) await bob.press('ArrowRight');
    await bob.press('Enter');
    await page.keyboard.press('t');
    await page.waitForTimeout(1100);
    // Hide Option A's DOM panels when reusing the room as a prototype asset.
    await page.addStyleTag({
        content:
            '.floating-panel,.stage-caption,.lab-action-bar,.open-lab-trigger{visibility:hidden!important}',
    });
    await page
        .locator('canvas')
        .screenshot({ path: path.join(output, 'source', 'assets', 'lab-room.png') });
    await page.goto(pathToFileURL(path.join(output, 'source', 'index.html')).href);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.experiment-card')).toHaveCount(17);
    // The collection scrolls internally while its toolbar and topics remain fixed.
    const scroll = await page
        .locator('.cards-scroll')
        .evaluate((el) => ({ height: el.clientHeight, content: el.scrollHeight }));
    if (scroll.content <= scroll.height)
        throw new Error('Catalog must scroll inside its collection frame');
    await page.getByRole('button', { name: /Nhiệt học/ }).click();
    await expect(page.locator('.experiment-card:visible')).toHaveCount(5);
    await page.getByRole('button', { name: /Tất cả thí nghiệm/ }).click();
    await page.getByLabel('Tìm thí nghiệm').fill('nhiet hoa hoi');
    await expect(page.locator('.experiment-card:visible')).toHaveCount(1);
    await page.getByLabel('Tìm thí nghiệm').fill('');
    await page.screenshot({ path: path.join(output, '01 - Thu vien.png') });
    await page.locator('.experiment-card[data-uc="UC03.1"] button').click();
    await expect(page.locator('#guided-screen')).toBeVisible();
    await expect(page.locator('.workbench')).toBeInViewport();
    await page.screenshot({ path: path.join(output, '02 - Guided Con lac.png') });
    await page.getByRole('button', { name: 'Thước đo', exact: true }).click();
    await expect(page.locator('#ruler-note')).toBeVisible();
    await page.getByRole('button', { name: 'Đồng hồ', exact: true }).click();
    await page.getByRole('button', { name: 'Kết quả', exact: true }).click();
    await expect(page.locator('#results-screen')).toBeVisible();
    await page.getByRole('tab', { name: 'Chiều dài', exact: true }).click();
    await page.locator('input[name="length.sqrt"][value="true"]').check();
    await page.locator('input[name="length.double"][value="false"]').check();
    await expect(page.locator('#answer-count')).toHaveText('1 / 4');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(output, '03 - Ket qua.png') });
    for (const name of ['Tổng quan', 'Khối lượng', 'Góc ban đầu', 'Công thức']) {
        await page.getByRole('tab', { name, exact: true }).click();
        await expect(page.locator('.result-view:not([hidden])')).toHaveCount(1);
    }
    await page.getByRole('tab', { name: 'Chiều dài', exact: true }).click();
    await expect(page.locator('input[name="length.sqrt"][value="true"]')).toBeChecked();
    await expect(page.locator('#submit-results')).toBeDisabled();
    for (const [tab, answers] of [
        [
            'Khối lượng',
            [
                ['mass.independent', 'true'],
                ['mass.heavier', 'false'],
            ],
        ],
        [
            'Góc ban đầu',
            [
                ['angle.small', 'true'],
                ['angle.unlimited', 'false'],
            ],
        ],
        ['Công thức', [['formula', 'pendulum']]],
    ]) {
        await page.getByRole('tab', { name: tab, exact: true }).click();
        for (const [name, value] of answers)
            await page.locator(`input[name="${name}"][value="${value}"]`).check();
    }
    await expect(page.locator('#answer-count')).toHaveText('4 / 4');
    await expect(page.locator('#submit-results')).toBeEnabled();
    for (const screen of ['library', 'guided', 'results']) {
        await page.evaluate((name) => window.showScreen(name), screen);
        const fits = await page.evaluate(
            () =>
                document.documentElement.scrollWidth <= innerWidth &&
                document.documentElement.scrollHeight <= innerHeight,
        );
        if (!fits) throw new Error(`Overflow at 1600x1000: ${screen}`);
    }
    await page.setViewportSize({ width: 1366, height: 900 });
    for (const screen of ['library', 'guided', 'results']) {
        await page.evaluate((name) => window.showScreen(name), screen);
        const fits = await page.evaluate(
            () =>
                document.documentElement.scrollWidth <= innerWidth &&
                document.documentElement.scrollHeight <= innerHeight,
        );
        if (!fits) throw new Error(`Overflow at 1366x900: ${screen}`);
    }
    console.log(
        'Option B: 17 UC cards, topic/search, internal scrolling, screen navigation, instrument tray, results tabs and answer progress verified; 3 PNGs saved.',
    );
} finally {
    await browser.close();
}
