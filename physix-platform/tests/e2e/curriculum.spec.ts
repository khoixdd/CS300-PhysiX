import { expect, test } from './support/coverage';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test('G01 curriculum covers all cards once and orders chapters by grade', async ({ page }) => {
    const cards = page.locator('.experiment-card');
    await expect(cards).toHaveCount(17);
    const all = await cards.evaluateAll((nodes) =>
        nodes.map((n) => n.getAttribute('data-use-case')),
    );
    const filtered = [];
    for (const [grade, count, chapters] of [
        [10, 5, ['I', 'II', 'III', 'V']],
        [11, 5, ['I', 'II', 'IV']],
        [12, 7, ['I', 'II', 'III']],
    ] as const) {
        await page.getByRole('button', { name: 'Lớp ' + grade, exact: true }).click();
        await expect(page.locator('.chapter-picker option')).toHaveCount(chapters.length + 1);
        await expect(cards).toHaveCount(count);
        expect(
            await page
                .locator('.chapter-picker option')
                .evaluateAll((nodes) => nodes.slice(1).map((n) => (n as HTMLOptionElement).value)),
        ).toEqual([...chapters]);
        filtered.push(
            ...(await cards.evaluateAll((nodes) =>
                nodes.map((n) => n.getAttribute('data-use-case')),
            )),
        );
    }
    expect(filtered.sort()).toEqual(all.sort());
});
test('G02 chapter IV, lesson 23, search, locale and reset', async ({ page }, info) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.getByRole('button', { name: 'Lớp 11', exact: true }).click();
    const chapter = page.getByRole('combobox', { name: 'Chọn chương' });
    await chapter.selectOption('IV');
    const cards = page.locator('.experiment-card');
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toContainText('Bài 23');
    await expect(cards.first()).toContainText('Định luật Ohm');
    await page.screenshot({ path: info.outputPath('grade-11.png') });
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('bai 23');
    await expect(cards).toHaveCount(1);
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('');
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await expect(page.getByRole('combobox', { name: 'Choose chapter' })).toHaveValue('IV');
    await expect(cards.first()).toContainText('Lesson 23');
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('ohm');
    await page.getByRole('button', { name: 'Grade 10', exact: true }).click();
    await expect(page.getByRole('combobox', { name: 'Choose chapter' })).toHaveValue('');
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(cards).toHaveCount(17);
});
test('G03 selected grade survives reopening and an invalid preference is ignored', async ({
    page,
}) => {
    const grade = page.getByRole('button', { name: 'Lớp 10', exact: true });
    await grade.click();
    await page.reload();
    await expect(grade).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.experiment-card')).toHaveCount(5);
    await page.evaluate(() => localStorage.setItem('physix.library.grade', '999'));
    await page.reload();
    await expect(page.locator('.experiment-card')).toHaveCount(17);
});
test('G04 grades without material are non-interactive and offer a return to Grade 11', async ({
    page,
}) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.getByRole('button', { name: 'Lớp 6', exact: true }).click();
    await expect(page.getByText('Thí nghiệm lớp 6 sắp ra mắt')).toBeVisible();
    await expect(page.locator('.experiment-card')).toHaveCount(0);
    await expect(page.getByRole('combobox', { name: 'Chọn chương' })).toBeDisabled();
    await page.getByRole('button', { name: 'Xem lớp 11' }).click();
    await expect(page.locator('.experiment-card')).toHaveCount(5);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
    );
});
test('G05 failed index can be retried without losing grade or search', async ({ page }) => {
    await page.route('**/curriculum.json', (r) => r.abort(), { times: 1 });
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('ohm');
    await page.getByRole('button', { name: 'Lớp 11', exact: true }).click();
    await expect(page.getByRole('alert')).toContainText('Không tải được');
    await page.getByRole('button', { name: 'Thử lại', exact: true }).click();
    await expect(page.locator('.experiment-card')).toHaveCount(1);
    await expect(page.locator('.experiment-card')).toContainText('Bài 23');
});
