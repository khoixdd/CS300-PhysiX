import type { Page } from '@playwright/test';
import type { Vector3 } from 'three';

// sceneDebug=inspect exposes the existing read-only scene getter without lifting orbit limits.
export function cameraState(page: Page) {
    return page.evaluate(() => {
        const scene = (
            window as Window & {
                __physixScene?: () => {
                    camera: { position: Vector3 };
                    controls: { target: Vector3; enabled: boolean } | null;
                };
            }
        ).__physixScene?.();
        if (!scene?.controls) return null;
        const { target, enabled } = scene.controls;
        const position = scene.camera.position;
        return {
            position: position.toArray(),
            target: target.toArray(),
            enabled,
            distance: position.distanceTo(target),
        };
    });
}
