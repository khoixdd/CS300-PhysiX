import { expect, test } from './support/coverage';
import { installFrameThrottle } from './support/frameThrottle';

test.beforeEach(async ({ page }) => {
    await installFrameThrottle(page);
});

test('Vietnamese default, accent-insensitive search and persisted English preference', async ({
    page,
}, testInfo) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
    await expect(page.getByRole('combobox', { name: 'Ngôn ngữ' })).toHaveValue('vi');
    await expect(page.getByRole('heading', { name: 'Con lắc đơn', exact: true })).toBeVisible();
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('con lac');
    await expect(page.locator('.experiment-card')).toHaveCount(1);
    await page.getByRole('link', { name: 'Tìm hiểu thí nghiệm' }).click();
    await expect(
        page.getByRole('button', { name: 'Bắt đầu có hướng dẫn', exact: true }),
    ).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('intro-vi.png'), fullPage: true });
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await expect(page.getByRole('button', { name: 'Start Guided', exact: true })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.reload();
    await expect(page.getByRole('combobox', { name: 'Language' })).toHaveValue('en');
    await page.getByRole('combobox', { name: 'Language' }).selectOption('vi');
    await expect(
        page.getByRole('button', { name: 'Bắt đầu có hướng dẫn', exact: true }),
    ).toBeVisible();
});

test('language switching preserves prepared parameters and confirmed trial snapshots', async ({ page }, testInfo) => {
    test.setTimeout(600_000);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/#/lab/pendulum/guided');
    await expect(page.getByRole('button', { name: 'Chuẩn bị', exact: true })).toBeDisabled();
    // The stopwatch is initially collapsed and the room is the visual focus.
    await expect(page.getByLabel('Số chỉ đồng hồ')).toHaveCount(0);
    const length = page.getByRole('textbox', { name: 'Chiều dài theo mét' });
    await length.fill('0.5');
    await length.press('Tab');
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await expect(page.getByRole('textbox', { name: 'Length in metres' })).toHaveValue('0.50');
    await page.getByRole('combobox', { name: 'Language' }).selectOption('vi');
    await page.screenshot({ path: testInfo.outputPath('room-vi.png'), fullPage: true });
    await page.getByRole('button', { name: 'Chuẩn bị', exact: true }).click();
    await expect(page.getByRole('combobox', { name: 'Ngôn ngữ' })).toBeDisabled();
    const bob = page.getByRole('slider', { name: 'Góc thả quả nặng' });
    for (let i = 0; i < 20; i++) await bob.press('ArrowRight');
    await bob.press('Enter');
    await expect(page.getByRole('button', { name: /^Bắt đầu đo/ })).toBeVisible();
    await expect(page.getByLabel('Số chỉ đồng hồ')).toHaveText('0.00s');
    await expect(page.locator('.stopwatch-cue')).toContainText('vị trí cân bằng (góc 0°) từ trái sang phải.');
    await expect(page.locator('.manual-counting-guide')).toContainText('Nửa chu kì');
    await expect(page.locator('.manual-counting-guide')).toBeInViewport();
    await expect(page.getByRole('textbox', { name: 'Chiều dài theo mét' })).toHaveCount(0);
    await page.screenshot({ path: testInfo.outputPath('timing-start-vi.png'), fullPage: true });
    await page.keyboard.press('t');
    await expect(page.getByLabel('Số chỉ đồng hồ')).not.toHaveText('0.00s');
    await expect(page.locator('.stopwatch-cue')).toContainText('Nhấn T khi đếm đủ 10 chu kì.');
    await page.screenshot({ path: testInfo.outputPath('timing-stop-vi.png'), fullPage: true });
    await page.keyboard.press('t');
    await expect(page.locator('.stopwatch-cue')).toContainText('Con lắc và đồng hồ đều đã dừng.');
    await page.getByRole('button', { name: 'Ghi nhận và tiếp theo', exact: true }).click();
    await expect(page.locator('.workspace-records-heading')).toContainText('1 đã ghi');
    const reading = await page
        .locator('.trial-table tbody tr')
        .first()
        .locator('td')
        .allTextContents();
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await expect(page.locator('.workspace-records-heading')).toContainText('1 confirmed');
    await expect(page.locator('.trial-table tbody tr').first().locator('td')).toHaveText(reading);
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();
    await expect(page.getByText('Live AI is not connected')).toBeVisible();
    await page.getByRole('button', { name: 'Close assistant', exact: true }).click();
    await page.getByRole('combobox', { name: 'Language' }).selectOption('vi');
    await page.getByRole('button', { name: 'Trợ lý thí nghiệm', exact: true }).click();
    await expect(page.getByText('Chưa kết nối AI trực tuyến')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('assistant-vi.png'), fullPage: true });
    expect(errors).toEqual([]);
});
