import { expect, test } from '@playwright/test';

import { setBobAngle } from './support/bobControl';
import { installFrameThrottle } from './support/frameThrottle';

/**
 * Task 3 demo script, for both experiments:
 * record two trials → change the settings → reload (F5) → the two confirmed
 * trials still show the values recorded at confirmation → Restart → Cancel
 * keeps them. A provisional reading is never kept across a reload.
 */
test.beforeEach(async ({ page }) => {
    await installFrameThrottle(page);
});

test("Ohm's law: provisional row, confirmed rows survive F5, Restart → Cancel keeps them", async ({
    page,
}, testInfo) => {
    test.setTimeout(300_000);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const next = page.getByRole('button', { name: /Tiếp theo/ });
    const record = page.getByRole('button', { name: 'Ghi số đo' });
    const confirm = page.getByRole('button', { name: 'Xác nhận', exact: true });
    const pending = page.getByTestId('ohms-pending-reading');
    const rows = page.locator('.ohms-table tbody tr');

    await page.goto('/#/lab/ohms-law/guided');
    await expect(page.getByRole('heading', { name: /Bước 1/ })).toBeVisible({ timeout: 60_000 });
    await page.getByRole('button', { name: 'Nối dây mẫu' }).click();
    await next.click();
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible();

    // 2 V: Record gives a provisional row, Confirm makes it a recorded row.
    await page.getByRole('button', { name: '2V', exact: true }).click();
    await record.click();
    await expect(pending).toBeVisible();
    await expect(rows.nth(0)).toHaveAttribute('data-provisional', 'true');
    await expect(page.getByRole('button', { name: 'X (0/5)' })).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('ohm-1-provisional.png') });
    await confirm.click();
    await expect(pending).toBeHidden();
    await expect(page.getByRole('button', { name: 'X (1/5)' })).toBeVisible();

    // 4 V: Measure again discards only the provisional row.
    await page.getByRole('button', { name: '4V', exact: true }).click();
    await record.click();
    await page.getByRole('button', { name: 'Đo lại', exact: true }).click();
    await expect(pending).toBeHidden();
    await expect(page.getByRole('button', { name: 'X (1/5)' })).toBeVisible();
    await record.click();
    await confirm.click();
    await expect(page.getByRole('button', { name: 'X (2/5)' })).toBeVisible();

    // Change the settings after recording: the rows keep 2 V and 4 V.
    await page.getByRole('button', { name: '8V', exact: true }).click();
    const cells = async () => [
        await rows.nth(0).locator('td').nth(1).innerText(),
        await rows.nth(1).locator('td').nth(1).innerText(),
    ];
    expect(await cells()).toEqual(['2.0', '4.0']);
    const before = [
        await rows.nth(0).locator('td').nth(2).innerText(),
        await rows.nth(1).locator('td').nth(2).innerText(),
    ];
    expect(Number(before[0])).toBeCloseTo(2, 0);
    expect(Number(before[1])).toBeCloseTo(4, 0);
    await page.screenshot({ path: testInfo.outputPath('ohm-2-two-rows-at-8V.png') });

    // A third reading left provisional must not survive the reload.
    await page.getByRole('button', { name: '6V', exact: true }).click();
    await record.click();
    await expect(pending).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible({ timeout: 60_000 });
    await expect(page.getByRole('button', { name: 'X (2/5)' })).toBeVisible();
    await expect(pending).toBeHidden();
    expect(await cells()).toEqual(['2.0', '4.0']);
    expect([
        await rows.nth(0).locator('td').nth(2).innerText(),
        await rows.nth(1).locator('td').nth(2).innerText(),
    ]).toEqual(before);
    await expect(page.getByRole('button', { name: 'Đóng khóa K' })).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('ohm-3-after-reload.png') });

    // Restart asks first; Cancel keeps every recorded row.
    await page.getByRole('button', { name: 'Làm lại từ đầu' }).click();
    await expect(page.getByRole('dialog')).toContainText('xóa toàn bộ số liệu');
    await page.screenshot({ path: testInfo.outputPath('ohm-4-restart-dialog.png') });
    await page.getByRole('button', { name: 'Hủy', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(page.getByRole('button', { name: 'X (2/5)' })).toBeVisible();
    expect(await cells()).toEqual(['2.0', '4.0']);

    // The results page reads the same rows.
    await page.goto('/#/results/ohms-law/guided');
    await expect(page.locator('.ohms-results-series').first()).toContainText(before[0]);
    expect(errors).toEqual([]);
});

test('Pendulum: two confirmed trials survive F5, Restart → Cancel keeps them', async ({
    page,
}, testInfo) => {
    test.setTimeout(600_000);
    await page.addInitScript(() => {
        localStorage.setItem('physix.locale', 'en');
        localStorage.setItem('physix.render', 'none');
    });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/#/lab/pendulum/guided');
    await expect(page.getByRole('button', { name: 'Run', exact: true })).toBeVisible({
        timeout: 60_000,
    });
    await page.clock.install();
    await page.evaluate(() => {
        window.requestAnimationFrame = (callback) =>
            window.setTimeout(() => callback(performance.now()), 250);
        window.cancelAnimationFrame = (handle) => window.clearTimeout(handle);
    });

    const heading = page.locator('.workspace-records-heading');
    const plan = [
        [0.5, 100, 10, 14.2],
        [1, 100, 10, 20.1],
    ] as const;
    for (const [index, [length, mass, angle, seconds]] of plan.entries()) {
        for (const [label, value] of [
            ['Length in metres', length],
            ['Mass in grams', mass],
        ] as const) {
            const field = page.getByRole('textbox', { name: label });
            await field.fill(String(value));
            await field.press('Tab');
        }
        await page.getByRole('button', { name: 'Run', exact: true }).click();
        const bob = page.getByRole('slider', { name: 'Bob release angle' });
        await setBobAngle(page, angle);
        await bob.press('Enter');
        await page.clock.runFor(300);
        await page.keyboard.press('t');
        await page.clock.runFor(seconds * 1000);
        await page.keyboard.press('t');
        await expect(page.getByLabel('Stopwatch reading')).not.toHaveText('0.00s');
        // Stopped: a provisional reading, not yet a confirmed trial.
        await expect(heading).toContainText(`${index} confirmed`);
        await page.getByRole('button', { name: 'Next trial', exact: true }).click();
        await expect(heading).toContainText(`${index + 1} confirmed`);
    }

    // Change the settings for trial 3, then reload.
    const lengthField = page.getByRole('textbox', { name: 'Length in metres' });
    await lengthField.fill('0.8');
    await lengthField.press('Tab');
    const table = page.getByRole('table', { name: 'Confirmed pendulum measurements' }).first();
    const lengths = async () =>
        (await table.locator('tbody tr').allInnerTexts()).map((row) => row.split(/\s+/)[1]);
    const rowsBefore = await table.locator('tbody tr').allInnerTexts();
    expect(await lengths()).toEqual(['0.50', '1.00']);
    await page.screenshot({ path: testInfo.outputPath('pendulum-1-two-trials.png') });

    await page.reload();
    await expect(heading).toContainText('2 confirmed', { timeout: 60_000 });
    expect(await table.locator('tbody tr').allInnerTexts()).toEqual(rowsBefore);
    await expect(page.getByText(/Trial 3/).first()).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('pendulum-2-after-reload.png') });

    await page.getByRole('button', { name: 'Restart experiment', exact: true }).click();
    await expect(page.getByRole('dialog')).toContainText('2 confirmed');
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(heading).toContainText('2 confirmed');
    expect(await table.locator('tbody tr').allInnerTexts()).toEqual(rowsBefore);
    expect(errors).toEqual([]);
});
