import type { Page } from '@playwright/test';

/**
 * Move the keyboard-accessible bob slider to a target angle. Dispatching the
 * real key handler with small gaps is much faster in headless WebGL than 20
 * separate Playwright `press` calls, while still exercising the app's handler.
 * The 3D drag path is covered separately in the bob-drag test.
 */
export async function setBobAngle(page: Page, degrees: number): Promise<void> {
    const steps = Math.round(degrees / 0.5);
    await page.evaluate(async (count) => {
        const slider = document.querySelector(
            '[role="slider"][aria-label="Bob release angle"]',
        ) as HTMLElement | null;
        if (!slider) throw new Error('Bob release angle slider not found');
        for (let i = 0; i < count; i++) {
            slider.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
            await new Promise((resolve) => setTimeout(resolve, 10));
        }
    }, steps);
}
