import { expect, type Page, test } from '@playwright/test';

import { installFrameThrottle } from './support/frameThrottle';

/**
 * Guided Ohm's Law (UC03.2.2 → UC03.2.4) in the default Vietnamese UI:
 * gated steps, refused invalid actions, two five-point series, I–U results,
 * a failed then corrected conclusion submission, and the Open Lab unlock.
 */
test.beforeEach(async ({ page }) => {
    await installFrameThrottle(page);
});

const SETTINGS = [2, 4, 6, 8, 10];

async function recordSeries(page: Page) {
    for (const v of SETTINGS) {
        await page.getByRole('button', { name: `${v}V`, exact: true }).click();
        await page.getByRole('button', { name: 'Ghi số đo' }).click();
        await page.getByRole('button', { name: 'Xác nhận', exact: true }).click();
    }
}

test('Guided Ohm’s Law: gated steps, both series, results and conclusions', async ({
    page,
}, testInfo) => {
    test.setTimeout(300_000);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const next = page.getByRole('button', { name: /Tiếp theo/ });
    const notice = page.getByRole('alert');

    await page.goto('/#/lab/ohms-law/guided');
    await expect(page.getByRole('heading', { name: /Bước 1/ })).toBeVisible({ timeout: 60_000 });
    await expect(next).toBeDisabled();

    // The switch cannot close on an unwired bench.
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await expect(notice).toContainText('Chưa đóng được khóa K');

    // Step 1 → 2 → 3
    await page.getByRole('button', { name: 'Nối dây mẫu' }).click();
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 2/ })).toBeVisible();
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible();

    // Only the next planned setting can be recorded.
    await page.getByRole('button', { name: '4V', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Ghi số đo' })).toBeDisabled();
    await expect(page.getByText('Mức điện áp kế tiếp là 2 V')).toBeVisible();
    await recordSeries(page);
    await expect(page.getByRole('button', { name: 'X (5/5)' })).toBeVisible();
    await next.click();

    // Step 4: the conductor cannot change while K is closed or the source is live.
    const conductor = page.locator('.ohms-conductor');
    await conductor.click();
    await expect(notice).toContainText('Ngắt khóa K trước');
    await page.getByRole('button', { name: 'Ngắt khóa K' }).click();
    await conductor.click();
    await expect(notice).toContainText('Đưa nguồn về 0 V');
    await page.getByRole('button', { name: '0V', exact: true }).click();
    await conductor.click();
    await expect(conductor).toContainText('Vật dẫn Y');
    await next.click();

    // Step 5 → 6
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await recordSeries(page);
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 6/ })).toBeVisible();
    const toResults = page.getByRole('button', { name: /Xem kết quả & kết luận/ });
    await expect(toResults).toBeDisabled();
    await page.getByRole('button', { name: 'Ngắt khóa K' }).click();
    await toResults.click();

    // Results: both series, labelled axes, 5% assessment.
    await expect(page.getByRole('heading', { name: /Kết quả đo I–U/ })).toBeVisible();
    await expect(page.getByText('Hiệu điện thế U (V)')).toBeVisible();
    await expect(page.getByText('Cường độ dòng điện I (mA)')).toBeVisible();
    await expect(page.locator('.ohms-results-series')).toHaveCount(2);
    await expect(page.locator('.ohms-results-series .check-result.good')).toHaveCount(2);
    await page.screenshot({ path: testInfo.outputPath('ohms-results.png'), fullPage: true });

    const submit = page.getByRole('button', { name: 'Nộp bài' });
    await expect(submit).toBeDisabled();
    const answers: Record<string, string> = {
        'proportional.direct': 'true',
        'proportional.curve': 'false',
        'resistance.constant': 'true',
        'resistance.same': 'false',
        'resistance.compare': 'true',
        'slope.steeper-larger': 'true', // wrong on purpose, corrected below
        'slope.x-steeper': 'true',
        'limits.temperature': 'true',
        'limits.lamp': 'false',
    };
    for (const [id, value] of Object.entries(answers))
        await page.locator(`input[name="${id}"][value="${value}"]`).check({ force: true });
    await page.locator('input[name="formula"][value="ohm"]').check({ force: true });
    await submit.click();
    await expect(page.getByText('Chưa đạt')).toBeVisible();
    await expect(page.getByText('Xem lại nhóm này')).toHaveCount(1);

    await page.locator('input[name="slope.steeper-larger"][value="false"]').check({ force: true });
    await submit.click();
    await expect(page.getByText('Đã hoàn thành bài thực hành định luật Ohm')).toBeVisible();
    await page.getByRole('link', { name: /Vào phòng thí nghiệm mở/ }).click();
    await expect(page.getByText('Phòng thí nghiệm mở (Open Lab)')).toBeVisible();
    expect(errors).toEqual([]);
});
