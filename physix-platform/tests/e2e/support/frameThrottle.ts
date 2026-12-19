import type { Page } from '@playwright/test';

/**
 * Headless Chromium renders WebGL through SwiftShader on CI (no GPU). A plain
 * 60 fps loop can saturate the main thread so Playwright input actions never
 * get processed. Use the application's light render mode (shadows/AA off, dpr 1)
 * and throttle frames; individual tests can override the throttle when they
 * need virtual frames for manual stopwatch timing.
 */
export async function installFrameThrottle(page: Page): Promise<void> {
    await page.addInitScript(() => {
        window.localStorage.setItem('physix.render', 'light');
        window.requestAnimationFrame = (callback: FrameRequestCallback) =>
            window.setTimeout(() => callback(performance.now()), 300) as unknown as number;
        window.cancelAnimationFrame = (handle: number) => window.clearTimeout(handle);
    });
}

/** Exercise workspace controls with the app's real WebGL fallback. */
export async function disableWebGL2(page: Page): Promise<void> {
    await page.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (
            this: HTMLCanvasElement,
            type: string,
            ...rest: unknown[]
        ) {
            if (type === 'webgl2') return null;
            return (original as (...args: unknown[]) => unknown).call(this, type, ...rest);
        } as typeof HTMLCanvasElement.prototype.getContext;
    });
}
