import { expect, type Page, test } from './support/coverage';
import { disableWebGL2, installFrameThrottle } from './support/frameThrottle';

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
    // This walkthrough drives the control panel. W01 and F37 exercise the real 3D bench.
    await disableWebGL2(page);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const next = page.getByRole('button', { name: /Tiếp theo/ });
    const notice = page.getByRole('alert').and(page.locator('.ohms-notice'));

    await page.goto('/#/lab/ohms-law/guided');
    await expect(page.getByRole('heading', { name: /Bước 1/ })).toBeVisible({ timeout: 60_000 });
    await expect(next).toBeDisabled();

    // The switch cannot close on an unwired bench.
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await expect(notice).toContainText('Chưa đóng được khóa K');

    await expect(page.locator('.ohms-diagram .pending')).toHaveCount(6);
    const source = page.locator('output.ohms-value');
    await page.getByRole('button', { name: '2V', exact: true }).click();
    await expect(source).toHaveText('2.0 V');
    await expect(page.locator('.ohms-readings .value-amp')).toHaveText('0.0mA');
    await expect(record(page)).toBeDisabled();
    await page.getByRole('button', { name: '0V', exact: true }).click();
    // Step 1 → 2 → 3
    await page.getByRole('button', { name: 'Nối dây mẫu' }).click();
    await expect(page.locator('.ohms-diagram .connected')).toHaveCount(6);
    await expect(page.locator('.ohms-readings .value-amp')).toHaveText('0.0mA');
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 2/ })).toBeVisible();
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await next.click();
    await expect(page.getByRole('heading', { name: /Bước 3/ })).toBeVisible();

    // Only the next planned setting can be recorded.
    await page.getByRole('button', { name: '4V', exact: true }).click();
    await expect(record(page)).toBeDisabled();
    await expect(page.getByText('Mức điện áp kế tiếp là 2 V')).toBeVisible();

    await expect(source).toHaveText('4.0 V');
    await expect(page.locator('.ohms-next-target strong')).toHaveText('2 V');
    // Record creates a provisional row: the bench is locked until Confirm or Measure again.
    await page.getByRole('button', { name: '2V', exact: true }).click();
    await record(page).click();
    await expect(page.locator('.ohms-provisional')).toContainText('Số liệu tạm');
    const voltage = (await page.locator('.ohms-readings .value-volt').textContent())?.replace(
        'V',
        ' V',
    );
    const current = (await page.locator('.ohms-readings .value-amp').textContent())?.replace(
        'mA',
        ' mA',
    );
    await expect(page.locator('.ohms-provisional')).toContainText(
        `U = ${voltage} · I = ${current}`,
    );
    const assistant = page.locator('.ohms-assistant-trigger');
    const answer = page.locator('.assistant-answer');
    await assistant.click();
    await expect(answer).toContainText('Số liệu vừa ghi đang ở trạng thái tạm');
    await expect(page.locator('.assistant-drawer .suggestion-card')).toHaveCount(0);
    await page.getByRole('button', { name: 'Vì sao số đo không đúng bằng U/R?' }).click();
    await expect(answer).toContainText('0,05 Ω');
    await expect(answer).toContainText('10 MΩ');
    await page.getByRole('button', { name: 'Đồ thị I–U cho biết điều gì?' }).click();
    await expect(answer).toContainText('Đường dốc hơn ứng với điện trở nhỏ hơn');
    await page.keyboard.press('Escape');
    await expect(page.locator('.assistant-drawer')).toBeHidden();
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
    // O01–O05. Open mode after a real pass, without injecting any session data.
    const supply = page.locator('#ohms-supply');
    const clear = page.getByRole('button', { name: 'Tháo hết dây' });
    await expect(supply).toBeVisible();
    await clear.click();
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await expect(record(page)).toBeDisabled();
    await expect(notice).toContainText('Chưa đóng được khóa K');
    await page.getByRole('button', { name: 'Nối dây mẫu' }).click();
    await page.getByRole('button', { name: 'Đóng khóa K' }).click();
    await expect(clear).toBeDisabled();
    await supply.press('End');
    await expect(supply).toHaveValue('12');
    await expect(source).toHaveText('12.0 V');
    await supply.press('Home');
    await expect(supply).toHaveValue('0');
    await supply.press('ArrowRight');
    await expect(supply).toHaveValue('0.2');
    await record(page).click();
    await expect(supply).toBeDisabled();
    await expect(page.locator('.ohms-provisional')).toContainText('0.2 V');
    await page.getByRole('button', { name: 'Đo lại', exact: true }).click();
    await expect(supply).toBeEnabled();
    await recordSeries(page, [4, 2]);
    await expect(page.locator('tbody tr')).toHaveCount(2);
    await page.screenshot({ path: testInfo.outputPath('ohm-open.png') });
    await page.reload();
    await expect(page.locator('tbody tr')).toHaveCount(2);
    await page.goto('/#/results/ohms-law/guided');
    await expect(page.getByText('Đã hoàn thành bài thực hành định luật Ohm')).toBeVisible();
    expect(errors).toEqual([]);
});

test('W01 manual wiring, W02 partial circuit and W03 clear and restore', async ({ page }, info) => {
    await page.setViewportSize({ width: 1440, height: 810 });
    await page.goto('/#/lab/ohms-law/guided');
    const cue = page.locator('.ohms-port-cue');
    const connected = page.locator('.ohms-diagram .connected');
    const next = page.getByRole('button', { name: /Tiếp theo/ });
    await expect(cue).toBeVisible();
    for (let i = 0; i < 12; i++) {
        const label = await cue.innerText();
        // The 3D terminal is below the pointer tip. Let the renderer project its new anchor.
        await page.evaluate(
            () =>
                new Promise<void>((resolve) =>
                    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
                ),
        );
        const box = await cue.boundingBox();
        if (!box) throw new Error('Missing terminal cue');
        await page.mouse.click(box.x + box.width / 2, box.y + box.height + 19);
        if (i < 11) await expect(cue).not.toHaveText(label);
        if (i % 2 === 1) await expect(connected).toHaveCount((i + 1) / 2);
        if (i === 1) {
            await expect(next).toBeDisabled();
            await expect(page.locator('.ohms-diagram .pending')).toHaveCount(5);
        }
    }
    await expect(next).toBeEnabled();
    await page.screenshot({ path: info.outputPath('manual-wiring.png') });
    await page.getByRole('button', { name: 'Tháo hết dây' }).click();
    await expect(connected).toHaveCount(0);
    await expect(next).toBeDisabled();
    await page.getByRole('button', { name: 'Nối dây mẫu' }).click();
    await expect(connected).toHaveCount(6);
    await expect(next).toBeEnabled();
});
