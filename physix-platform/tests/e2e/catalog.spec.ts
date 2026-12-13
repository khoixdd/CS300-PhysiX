import { readFileSync } from 'node:fs';

import { expect, test } from './support/coverage';
import { installFrameThrottle } from './support/frameThrottle';

test.beforeEach(async ({ page }) => {
    await installFrameThrottle(page);
});

const useCases = [
    ...readFileSync(
        new URL(
            '../../../Project Assignments/PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md',
            import.meta.url,
        ),
        'utf8',
    ).matchAll(/^### \*\*Use-case: (UC03\.\d+)\.1 View /gm),
].map((match) => match[1]);

test('library covers every experiment in the current UC registry with honest availability', async ({
    page,
}, testInfo) => {
    await page.goto('/');
    expect(useCases).toHaveLength(17);
    await expect(page.locator('.experiment-card')).toHaveCount(useCases.length);
    expect(
        await page
            .locator('.experiment-card')
            .evaluateAll((cards) => cards.map((card) => card.getAttribute('data-use-case'))),
    ).toEqual(useCases);
    const photos = page.locator('.experiment-card img.catalogue-artwork');
    await expect(photos).toHaveCount(useCases.length);
    await photos.evaluateAll((images) =>
        Promise.all(
            images.map((image) => {
                const photo = image as HTMLImageElement;
                photo.loading = 'eager';
                return photo.decode();
            }),
        ),
    );
    await expect(
        page.getByRole('heading', { name: 'Nhiệt hóa hơi riêng của nước', exact: true }),
    ).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Cảm ứng điện từ', exact: true })).toHaveCount(
        1,
    );
    await page.screenshot({ path: testInfo.outputPath('catalogue-17-vi.png'), fullPage: true });
    await page.getByRole('checkbox', { name: 'Có thể thực hiện' }).check();
    await expect(page.locator('.experiment-card')).toHaveCount(2);
    await expect(page.getByRole('heading', { name: 'Con lắc đơn', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Định luật Ohm', exact: true })).toBeVisible();
    await page.getByRole('checkbox', { name: 'Có thể thực hiện' }).uncheck();
    await page.getByRole('button', { name: 'Nhiệt học', exact: true }).click();
    await expect(page.locator('.experiment-card')).toHaveCount(5);
    await expect(page.getByRole('link', { name: 'Tìm hiểu thí nghiệm' })).toHaveCount(0);
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await expect(page.getByRole('heading', { name: 'Boyle Law', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'All experiments', exact: true }).click();
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('UC03.17');
    await expect(page.locator('.experiment-card')).toHaveCount(1);
    await expect(
        page.getByRole('heading', { name: 'Electromagnetic Induction', exact: true }),
    ).toBeVisible();
    await page.getByRole('combobox', { name: 'Language' }).selectOption('vi');
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('nhiet hoa hoi');
    await expect(page.locator('.experiment-card')).toHaveCount(1);
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.getByRole('textbox', { name: 'Tìm thí nghiệm' }).fill('');
    await page.screenshot({ path: testInfo.outputPath('catalogue-laptop.png'), fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
    );
    await page.goto('/#/experiments/boyle-law');
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.locator('.experiment-card')).toHaveCount(17);
});
