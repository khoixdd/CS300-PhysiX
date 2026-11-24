import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import type * as THREE from 'three';

import { constrainCameraToRoom } from '@/rendering/scenes/labSceneConfig';

type ControlsLike = THREE.EventDispatcher<{ change: object }> & { target: THREE.Vector3 };

/**
 * Keeps the orbiting camera inside the laboratory: after every controls
 * change the camera slides toward its target if it would pass through a
 * wall or the ceiling. Must be mounted after a `makeDefault` controls.
 */
export default function RoomCameraConstraint() {
    const get = useThree((state) => state.get);
    const controls = useThree((state) => state.controls) as unknown as ControlsLike | null;

    useEffect(() => {
        if (!controls) return;
        const onChange = () => {
            const { camera } = get();
            const { target } = controls;
            const [x, y, z] = constrainCameraToRoom(
                [camera.position.x, camera.position.y, camera.position.z],
                [target.x, target.y, target.z],
            );
            if (x !== camera.position.x || y !== camera.position.y || z !== camera.position.z)
                camera.position.set(x, y, z);
        };
        controls.addEventListener('change', onChange);
        onChange();
        return () => controls.removeEventListener('change', onChange);
    }, [controls, get]);

    return null;
}
