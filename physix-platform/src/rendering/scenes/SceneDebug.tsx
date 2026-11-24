import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import * as THREE from 'three';

type OrbitLike = { target: THREE.Vector3; update: () => void };

/**
 * Applies the `?sceneDebug=` modes inside a Canvas (see sceneDebugModes).
 * Any debug mode also exposes `window.__physixSetCamera("px,py,pz,tx,ty,tz")`
 * so fixed review views can be captured reproducibly.
 */
export function SceneDebugBridge({ modes }: { modes: Set<string> }) {
    const get = useThree((state) => state.get);

    useEffect(() => {
        if (!modes.has('wireframe')) return;
        const { scene } = get();
        const material = new THREE.MeshBasicMaterial({ color: '#2b4c6f', wireframe: true });
        scene.overrideMaterial = material;
        return () => {
            scene.overrideMaterial = null;
            material.dispose();
        };
    }, [modes, get]);

    useEffect(() => {
        if (modes.size === 0) return;
        const target = window as unknown as {
            __physixSetCamera?: (spec: string) => void;
            __physixScene?: typeof get;
        };
        // Read-only introspection of renderer, lights and scene for validation runs.
        target.__physixScene = get;
        target.__physixSetCamera = (spec: string) => {
            const [px, py, pz, tx, ty, tz] = spec.split(',').map(Number);
            const { camera, controls } = get();
            camera.position.set(px, py, pz);
            const orbit = controls as unknown as OrbitLike | null;
            if (orbit) {
                orbit.target.set(tx, ty, tz);
                orbit.update();
            } else camera.lookAt(tx, ty, tz);
        };
        return () => {
            delete target.__physixSetCamera;
            delete target.__physixScene;
        };
    }, [modes, get]);

    return null;
}
