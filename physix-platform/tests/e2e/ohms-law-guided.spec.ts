import { expect, type Page, test } from './support/coverage';
import { installFrameThrottle } from './support/frameThrottle';

/**
 * Guided Ohm's Law (UC03.2.2 → UC03.2.4) in the default Vietnamese UI:
 * gated steps, refused invalid actions, Record → provisional row → Confirm /
 * Measure again (UC03.2.2 point 5, AF8), two five-point series, a reload that
 * keeps confirmed rows but not a provisional one (section 5, point 6), I–U
 * results, a failed then corrected conclusion submission, and the Open Lab
 * unlock surviving a reload.
 */
test.beforeEach(async ({ page }) => {
    await installFrameThrottle(page);
});

const SETTINGS = [2, 4, 6, 8, 10];

const record = (page: Page) => page.getByRole('button', { name: 'Ghi số liệu', exact: true });
const confirm = (page: Page) => page.getByRole('button', { name: 'Xác nhận', exact: true });

async function recordSeries(page: Page, settings = SETTINGS) {
    for (const v of settings) {
        await page.getByRole('button', { name: `${v}V`, exact: true }).click();
        await record(page).click();
        await confirm(page).click();
    }
}

test('Guided Ohm’s Law: gated steps, both series, results and conclusions', async ({
    page,
}, testInfo) => {
    // Two reloads re-initialise WebGL on software rendering; keep the same budget as other long specs.
    test.setTimeout(600_000);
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
    await expect(record(page)).toBeDisabled();
    await expect(page.getByText('Mức điện áp kế tiếp là 2 V')).toBeVisible();

    // Record creates a provisional row: the bench is locked until Confirm or Measure again.
    await page.getByRole('button', { name: '2V', exact: true }).click();
    await record(page).click();
    await expect(page.locator('.ohms-provisional')).toContainText('Số liệu tạm');
    await expect(page.locator('tr.is-provisional')).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'X (0/5)' })).toBeVisible();
    await expect(page.getByRole('button', { name: '4V', exact: true })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Ngắt khóa K' })).toBeDisabled();
    await page.getByRole('button', { name: 'Đo lại', exact: true }).click();
    await expect(page.locator('.ohms-provisional')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'X (0/5)' })).toBeVisible();

    await recordSeries(page, SETTINGS.slice(0, 3));
    // F5 in the same tab keeps the three confirmed rows but not a provisional reading.
    await page.getByRole('button', { name: '8V', exact: true }).click();
    await record(page).click();
    await page.reload();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible({ timeout: 60_000 });
    await expect(page.getByRole('button', { name: 'X (3/5)' })).toBeVisible();
    await expect(page.locator('.ohms-provisional')).toHaveCount(0);
    await expect(page.getByText('Mức điện áp cần đo tiếp:')).toContainText('8 V');
    // The restored bench starts safe (K open, 0 V): close K and finish the series.
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await recordSeries(page, SETTINGS.slice(3));
    await expect(page.getByRole('button', { name: 'X (5/5)' })).toBeVisible();

    // Restart asks for confirmation; Cancel keeps the confirmed rows and the step.
    await page.getByRole('button', { name: 'Làm lại từ đầu' }).click();
    await expect(page.getByRole('dialog')).toContainText('Làm lại bài thực hành?');
    await page.getByRole('button', { name: 'Hủy', exact: true }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'X (5/5)' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible();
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
    // The pass and the Ohm Open Lab unlock survive a reload of the same tab.
    await page.reload();
    await expect(page.getByText('Đã hoàn thành bài thực hành định luật Ohm')).toBeVisible({
        timeout: 60_000,
    });
    await page.getByRole('link', { name: /Vào phòng thí nghiệm mở/ }).click();
    await expect(page.getByText('Phòng thí nghiệm mở (Open Lab)')).toBeVisible();
    expect(errors).toEqual([]);
});
