/** Presentation units only; authoritative lengths remain in the simulation. */
export const LAB_CAMERA = {
    position: [-3.2, 3.1, 8.8] as [number, number, number],
    target: [0.2, 1.35, 0] as [number, number, number],
    fov: 42,
    near: 0.1,
    far: 60,
};
export type SceneQuality = 'standard' | 'high';
export const LAB_ROOM = { floorY: -1.8, benchTopY: -0.22, backZ: -7, rightX: 7, seed: 42 } as const;
