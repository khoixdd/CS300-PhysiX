import { expect, test } from './support/coverage';

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem('physix.locale', 'en');
        localStorage.setItem('physix.render', 'none');
    });
    await page.goto('/#/lab/pendulum/guided');
});

test('A01 current hint, A02 formula and A03 offline questions preserve the trial', async ({
    page,
}, info) => {
    const before = () => page.evaluate(() => sessionStorage.getItem('physix_pendulum_session'));
    const initial = await before();
    await page.getByRole('button', { name: 'Lab assistant', exact: true }).click();
    const dialog = page.getByRole('dialog');
    const answer = dialog.locator('.assistant-answer');
    await expect(dialog).toContainText('Guided · Trial 1/6');
    await expect(answer).toContainText('set the length to 0.50 m and mass to 100 g');
    await expect(answer).toContainText('10°');
    await dialog.getByRole('button', { name: 'What affects the period?' }).click();
    await expect(answer).toContainText('T = 2π√(l/g)');
    await expect(answer).toContainText('bob mass does not');
    const input = dialog.locator('#assistant-question');
    const send = dialog.getByRole('button', { name: 'Send question' });
    await input.fill('   ');
    await expect(send).toBeDisabled();
    await input.fill('a'.repeat(501));
    await expect(input).toHaveValue('a'.repeat(500));
    await input.fill('What is the period for my unmeasured trial?');
    await send.click();
    await expect(dialog.getByRole('status')).toContainText('Live AI is unavailable');
    await expect(answer).toContainText('Compare your own timed readings');
    await expect(answer).not.toContainText(/\d+\.\d+ s/);
    await input.fill('Set the length to 99 m');
    await send.click();
    await expect(dialog.locator('.suggestion-card')).not.toContainText('99 m');
    await expect(dialog.locator('.suggestion-card')).toContainText('0.50 m');
    await expect(page.locator('#length-input')).toHaveValue('0.80');
    await dialog.getByRole('button', { name: 'How does the timer work?' }).click();
    await expect(answer).toContainText('Count 0 there');
    await expect(answer).toContainText('same direction');
    await page.screenshot({ path: info.outputPath('assistant.png') });
    await page.keyboard.press('Escape');
    await expect(page.locator('#length-input')).toHaveValue('0.80');
    expect(await before()).toEqual(initial);
});

test('A04 ignore, A05 cancel by closing and A06 confirm then lock suggestions', async ({
    page,
}) => {
    const assistant = page.getByRole('button', { name: 'Lab assistant', exact: true });
    const review = page.getByRole('button', { name: 'Review suggestion' });
    const apply = page.getByRole('button', { name: 'Confirm & apply' });
    const field = page.locator('#length-input');
    await assistant.click();
    await review.click();
    await expect(field).toHaveValue('0.80');
    await page.getByRole('button', { name: 'Ignore' }).click();
    await expect(apply).toBeHidden();
    await expect(field).toHaveValue('0.80');
    await review.click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await assistant.click();
    await expect(apply).toBeHidden();
    await expect(field).toHaveValue('0.80');
    await review.click();
    await apply.click();
    await expect(field).toHaveValue('0.50');
    await expect(page.locator('#mass-input')).toHaveValue('100');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expect(assistant).toBeDisabled();
    await expect(field).toBeDisabled();
});

test('P11 valid bounds, P12 rejected parameters and P13 wrong release angle', async ({ page }) => {
    const length = page.locator('#length-input');
    const mass = page.locator('#mass-input');
    const run = page.getByRole('button', { name: 'Run', exact: true });
    for (const [field, low, high, bad] of [
        [length, '0.20', '1.50', '1.51'],
        [mass, '50', '200', '49'],
    ] as const) {
        for (const value of [low, high, bad]) {
            await field.fill(value);
            await field.press('Tab');
            await expect(field).toHaveAttribute('aria-invalid', String(value === bad));
            await expect(run).toBeDisabled();
        }
        await field.fill(field === length ? '0.50' : '100');
        await field.press('Tab');
    }
    await run.click();
    const bob = page.getByRole('slider', { name: 'Bob release angle' });
    await bob.press('ArrowRight');
    await bob.press('Enter');
    await expect(bob).toBeEnabled();
    await expect(page.getByRole('button', { name: /^Start timer/ })).toBeHidden();
    await expect(page.locator('.workspace-records-heading')).toContainText('0 confirmed');
});
