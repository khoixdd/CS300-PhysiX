import type { Page } from '@playwright/test';

/**
 * Headless Chromium renders WebGL through SwiftShader on CI (no GPU). The
 * default 60 fps render loop can saturate the main thread so that Playwright
 * input actions never get processed. Throttle the render loop for the whole
 * test; individual tests may override it again when they need virtual frames.
 */
export async function installFrameThrottle(page: Page): Promise<void> {
    await page.addInitScript(() => {
        window.requestAnimationFrame = (callback: FrameRequestCallback) =>
            window.setTimeout(() => callback(performance.now()), 300) as unknown as number;
        window.cancelAnimationFrame = (handle: number) => window.clearTimeout(handle);
    });
}
