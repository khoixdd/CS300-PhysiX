import { expect, test } from './support/coverage';

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('physix.render', 'none'));
});

test('L01 search by apparatus in either language', async ({ page }) => {
    await page.goto('/');
    const search = page.getByRole('textbox', { name: 'Tìm thí nghiệm' });
    for (const [query, title] of [
        ['voltmeter', 'Định luật Ohm'],
        ['stopwatch', 'Con lắc đơn'],
        ['von ke', 'Định luật Ohm'],
    ]) {
        await search.fill(query);
        await expect(page.locator('.experiment-card')).toHaveCount(1, { timeout: 2500 });
        await expect(page.locator('.experiment-card')).toContainText(title);
    }
    await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
    await page.getByRole('textbox', { name: 'Search experiments' }).fill('ammeter');
    await expect(page.locator('.experiment-card')).toContainText('Ohm’s Law');
});

test('L02 combined filters, L03 no matches and L04 reset', async ({ page }, info) => {
    await page.goto('/');
    const search = page.getByRole('textbox', { name: 'Tìm thí nghiệm' });
    await search.fill('  CON LAC  ');
    await page.getByRole('button', { name: 'Lớp 11', exact: true }).click();
    await expect(page.locator('.experiment-card')).toContainText('Con lắc đơn');
    await page.getByRole('button', { name: 'Lớp 12', exact: true }).click();
    await expect(page.locator('.experiment-card')).toHaveCount(0);
    await expect(page.locator('.empty-state')).toBeVisible();
    await page.screenshot({ path: info.outputPath('no-match.png') });
    await page.getByRole('button', { name: 'Xóa bộ lọc' }).click();
    await expect(search).toHaveValue('');
    await expect(page.getByRole('button', { name: 'Tất cả lớp' })).toHaveAttribute(
        'aria-pressed',
        'true',
    );
    await expect(page.locator('.experiment-card')).toHaveCount(17);
});

test('L05 long and special input remains literal and search recovers', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    const search = page.getByRole('textbox', { name: 'Tìm thí nghiệm' });
    for (const query of ['<script>', 'x'.repeat(300)]) {
        await search.fill(query);
        await expect(search).toHaveValue(query);
        await expect(page.locator('.empty-state')).toBeVisible();
    }
    await search.fill('UC03.17');
    await expect(page.locator('.experiment-card')).toContainText('Cảm ứng điện từ');
    expect(errors).toEqual([]);
});

for (const lab of [
    {
        id: 'simple-pendulum',
        route: 'pendulum',
        formula: 'T = 2π√(l/g)',
        items: ['Support stand', 'String & bob', 'Ruler', 'Stopwatch'],
        model: ['9.8 m/s²', 'no damping', '1°–10°'],
        objective: 'Time ten complete oscillations',
    },
    {
        id: 'ohms-law',
        route: 'ohms-law',
        formula: 'I = U/R',
        items: ['DC power supply', 'Conductors X / Y', 'Ammeter', 'Voltmeter'],
        model: ['current in series', 'voltage across a conductor', 'unchanged conditions'],
        objective: 'Record voltage–current pairs',
    },
]) {
    test(`I01 apparatus, I02 model, I03 language and I04 navigation for ${lab.id}`, async ({
        page,
    }, info) => {
        await page.goto('/#/experiments/' + lab.id);
        await expect(page.getByRole('heading', { name: 'Dụng cụ thí nghiệm' })).toBeVisible();
        await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
        await expect(page.locator('.apparatus-list > span')).toContainText(lab.items);
        await expect(page.locator('.intro-objectives p')).toHaveCount(3);
        await expect(page.locator('.intro-objectives')).toContainText(lab.objective);
        await expect(page.locator('.formula-card strong')).toHaveText(lab.formula);
        for (const text of lab.model)
            await expect(page.locator('.info-section p')).toContainText(text);
        await expect(page.locator('.intro-open-option a')).toHaveAttribute('aria-disabled', 'true');
        await page.screenshot({ path: info.outputPath(lab.id + '.png'), fullPage: true });
        await page.locator('.back-link').click();
        await expect(page.locator('.experiment-card')).toHaveCount(17);
        await page.goBack();
        await page.locator('.intro-start').click();
        await expect(page).toHaveURL(new RegExp('/lab/' + lab.route + '/guided'));
    });

    test(`I05 video is independent of measured trials and I06 direct entry is guarded for ${lab.id}`, async ({
        page,
    }) => {
        await page.goto('/#/experiments/' + lab.id);
        const video = page.locator('.intro-demonstration video');
        await expect(video).toHaveAttribute('preload', 'none');
        await video.evaluate((v: HTMLVideoElement) => v.load());
        await expect
            .poll(() => video.evaluate((v: HTMLVideoElement) => v.duration))
            .toBeGreaterThan(10);
        const state = () =>
            page.evaluate(() =>
                [
                    'physix_unlocked_experiments',
                    'physix_pendulum_session',
                    'physix_ohms_law_session',
                ].map((k) => sessionStorage.getItem(k)),
            );
        const before = await state();
        if (lab.route === 'pendulum') {
            for (const [time, count] of [
                [14.6, 0],
                [16, 1],
                [28.8, 10],
                [10, -1],
            ]) {
                await video.evaluate((v: HTMLVideoElement, t) => {
                    v.currentTime = t;
                }, time);
                if (count < 0) await expect(page.locator('.demo-count')).toBeHidden();
                else await expect(page.locator('.demo-count')).toContainText(count + '/10');
            }
        } else {
            await video.evaluate((v: HTMLVideoElement) => {
                v.currentTime = 5;
            });
            await expect
                .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState))
                .toBeGreaterThan(1);
            await expect(page.locator('.demo-count')).toHaveCount(0);
        }
        expect(await state()).toEqual(before);
        await page.goto('/#/lab/' + lab.route + '/open');
        await expect(page).toHaveURL(new RegExp('/experiments/' + lab.id));
    });
    test(`I08 failed media, I09 localized apparatus and I10 model recovery for ${lab.id}`, async ({
        page,
    }) => {
        await page.route('**/*-walkthrough.webm', (route) => route.abort('failed'));
        await page.goto('/#/experiments/' + lab.id);
        const failed = page.waitForEvent('requestfailed', (r) =>
            r.url().endsWith('-walkthrough.webm'),
        );
        await page.locator('video').evaluate((v: HTMLVideoElement) => v.load());
        await failed;
        const pendulum = lab.route === 'pendulum';
        await expect(page.locator('.apparatus-list > span')).toContainText(
            pendulum
                ? ['Giá đỡ', 'Dây treo và quả nặng', 'Thước đo', 'Đồng hồ bấm giờ']
                : ['Nguồn điện một chiều', 'Vật dẫn X / Y', 'Ampe kế', 'Vôn kế'],
        );
        await expect(page.locator('.intro-objectives')).toContainText(
            pendulum ? 'mười dao động toàn phần' : 'vật dẫn X và Y',
        );
        await expect(page.locator('.info-section p')).toContainText(
            pendulum ? '1°–10°' : 'vôn kế mắc song song',
        );
        await expect(page.locator('.intro-start')).toBeEnabled();
        await page.getByRole('combobox', { name: 'Ngôn ngữ' }).selectOption('en');
        await page.unroute('**/*-walkthrough.webm');
        await page.reload();
        await expect(page.locator('.apparatus-list > span')).toContainText(lab.items);
        await expect(page.locator('.formula-card strong')).toHaveText(lab.formula);
        await expect(page.locator('.intro-objectives')).toContainText(lab.objective);
        await page.locator('video').evaluate((v: HTMLVideoElement) => v.load());
        await expect
            .poll(() => page.locator('video').evaluate((v: HTMLVideoElement) => v.duration))
            .toBeGreaterThan(10);
    });
}
