import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import type * as THREE from 'three';

import type { CameraPreset } from '@/rendering/scenes/labSceneConfig';

type ControlsLike = {
    target: THREE.Vector3;
    update: () => void;
    saveState?: () => void;
};

/**
 * Keeps a wide apparatus in frame on narrow (portrait) canvases: when the
 * canvas is narrower than the layout the preset was framed for, the camera
 * eases back along the preset's own line of sight. Runs on mount and on
 * canvas resize only, never during normal orbiting, and re-saves the
 * controls' default state so "reset view" returns to the fitted framing.
 */
export default function AspectCameraFit({
    preset,
    designAspect,
    maxFactor = 1.6,
}: {
    preset: CameraPreset;
    designAspect: number;
    maxFactor?: number;
}) {
    const get = useThree((state) => state.get);
    const width = useThree((state) => state.size.width);
    const height = useThree((state) => state.size.height);
    const controls = useThree((state) => state.controls) as unknown as ControlsLike | null;

    useEffect(() => {
        if (!controls) return;
        const aspect = width / Math.max(1, height);
        const factor = Math.min(maxFactor, Math.max(1, designAspect / aspect));
        const [px, py, pz] = preset.position;
        const [tx, ty, tz] = preset.target;
        const { camera } = get();
        camera.position.set(
            tx + (px - tx) * factor,
            ty + (py - ty) * factor,
            tz + (pz - tz) * factor,
        );
        controls.target.set(tx, ty, tz);
        controls.update();
        controls.saveState?.();
    }, [controls, get, width, height, preset, designAspect, maxFactor]);

    return null;
}
