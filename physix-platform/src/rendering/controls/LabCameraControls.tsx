import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

import type { CameraPreset } from '@/rendering/scenes/labSceneConfig';
import { orbitLimitsFor, useSceneDebugModes } from '@/rendering/scenes/sceneDebugModes';

import AspectCameraFit from './AspectCameraFit';
import RoomCameraConstraint from './RoomCameraConstraint';

type ControlsLike = THREE.EventDispatcher<{ change: object; end: object }> & {
    target: THREE.Vector3;
    object: THREE.Camera;
    enabled: boolean;
    reset: () => void;
    update: () => void;
};

/**
 * Keeps the orbit target inside the preset's bounds while panning. The camera
 * moves by the same correction, so a pan simply stops at the edge instead of
 * swinging the view around.
 */
function TargetBounds({ bounds }: { bounds: CameraPreset['targetBounds'] }) {
    const controls = useThree((state) => state.controls) as unknown as ControlsLike | null;
    const constrain = useMemo(() => {
        const min = new THREE.Vector3(...bounds.min);
        const max = new THREE.Vector3(...bounds.max);
        const clamped = new THREE.Vector3();
        return () => {
            if (!controls) return;
            clamped.copy(controls.target).clamp(min, max);
            if (clamped.equals(controls.target)) return;
            const delta = clamped.sub(controls.target);
            controls.target.add(delta);
            controls.object.position.add(delta);
        };
    }, [controls, bounds]);
    useEffect(() => {
        if (!controls) return;
        controls.addEventListener('change', constrain);
        // A wheel event at a zoom limit can finish between frames without a change event.
        controls.addEventListener('end', constrain);
        return () => {
            controls.removeEventListener('change', constrain);
            controls.removeEventListener('end', constrain);
        };
    }, [controls, constrain]);
    // Damping can still move the target below OrbitControls' change-event threshold.
    useFrame(constrain);
    return null;
}

/**
 * Records the preset framing as the controls' home state. OrbitControls saves
 * its state in its constructor, before the `target` prop is applied, so
 * without this "Default view" would return to a target at the origin.
 */
function HomeState({ preset }: { preset: CameraPreset }) {
    const controls = useThree((state) => state.controls) as unknown as
        (ControlsLike & { saveState: () => void }) | null;
    const camera = useThree((state) => state.camera);
    useEffect(() => {
        if (!controls) return;
        camera.position.set(...preset.position);
        controls.target.set(...preset.target);
        controls.update();
        controls.saveState();
    }, [controls, camera, preset]);
    return null;
}

/** Restores the saved default framing whenever `token` changes (Default view). */
function CameraReset({ token }: { token: number }) {
    const controls = useThree((state) => state.controls) as unknown as ControlsLike | null;
    const invalidate = useThree((state) => state.invalidate);
    useEffect(() => {
        if (token && controls) {
            controls.reset();
            invalidate();
        }
    }, [token, controls, invalidate]);
    return null;
}

/**
 * Shared camera navigation for every experiment workspace:
 *  - left-drag rotates freely around the apparatus (no azimuth limit),
 *  - right-drag (or two fingers) pans within the bench area,
 *  - the wheel / pinch zooms between the preset's distances,
 *  - the camera never passes through the room's walls, floor or ceiling,
 *  - `resetToken` returns to the preset's default view.
 * Scene objects that need the pointer (dragging the bob) call
 * `setCameraInteraction(false)` for the duration of the drag only.
 */
export default function LabCameraControls({
    preset,
    resetToken,
    designAspect,
}: {
    preset: CameraPreset;
    resetToken: number;
    /** Ease the camera back on canvases narrower than this aspect (wide benches). */
    designAspect?: number;
}) {
    const debugModes = useSceneDebugModes();
    const limits = orbitLimitsFor(debugModes, preset);
    return (
        <>
            <OrbitControls
                makeDefault
                target={preset.target}
                {...limits}
                enablePan
                screenSpacePanning
                enableDamping
                dampingFactor={0.12}
                rotateSpeed={0.75}
                zoomSpeed={0.9}
                panSpeed={0.8}
                mouseButtons={{
                    LEFT: THREE.MOUSE.ROTATE,
                    MIDDLE: THREE.MOUSE.DOLLY,
                    RIGHT: THREE.MOUSE.PAN,
                }}
                touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }}
            />
            {designAspect !== undefined ? (
                <AspectCameraFit preset={preset} designAspect={designAspect} />
            ) : (
                <HomeState preset={preset} />
            )}
            {!debugModes.has('orbit') && <TargetBounds bounds={preset.targetBounds} />}
            <CameraReset token={resetToken} />
            <RoomCameraConstraint />
        </>
    );
}
