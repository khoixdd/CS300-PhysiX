/**
 * Presentation layout contract for the 3D laboratory.
 *
 * Units and frame: 1 world unit = 1 metre, +Y up, floor plane XZ at y = 0,
 * gravity along -Y, +Z points from the bench toward the default viewer.
 * Authoritative physical quantities (string length, angle, voltage, current)
 * stay in the simulation; these datums only place presentation geometry, and
 * every placed part derives its position from them instead of ad-hoc offsets.
 */
// Relative import: Playwright loads this module in Node to project the bob.
import { LENGTH_BOUND, MASS_BOUND } from '../../experiments/simple-pendulum/pendulumModel';

export type SceneQuality = 'standard' | 'high';
export type Vec3 = [number, number, number];

export const LAB_ROOM = {
    floorY: 0,
    ceilingY: 3.2,
    /** Interior wall faces. */
    minX: -4.2,
    maxX: 4.0,
    minZ: -3.2,
    maxZ: 4.4,
    wallThickness: 0.15,
    /** Window openings in the +X wall: sill and head heights, centres along Z. */
    window: { sillY: 0.95, headY: 2.55, width: 1.5, centersZ: [-2.1, -0.35, 1.4] },
    seed: 42,
} as const;

/** The student bench that carries every prepared apparatus. */
export const LAB_BENCH = {
    centerX: 0,
    centerZ: 0,
    width: 2.0,
    depth: 0.9,
    /** Working surface height above the floor. */
    topY: 0.8,
    topThickness: 0.036,
    apronHeight: 0.07,
    apronInset: 0.05,
    legSize: 0.045,
    legInset: 0.07,
} as const;

const STEEL_DENSITY_KG_PER_M3 = 7850;

/**
 * Retort stand, boss head, arm and suspension clamp for the Simple Pendulum.
 * The suspension point is fixed; string length is measured from it to the
 * centre of the bob, matching the simulation's definition.
 */
const pivot: Vec3 = [-0.18, 2.4, 0.12];
const base = { width: 0.22, depth: 0.4, thickness: 0.022, footHeight: 0.004, centerZ: 0 };
export const PENDULUM_RIG = {
    pivot,
    /** A double boss head offsets its two perpendicular bores so rod and arm never cross. */
    bossOffset: 0.022,
    rodX: pivot[0] - 0.022,
    rodZ: -0.14,
    rodRadius: 0.00635,
    rodTopY: 2.47,
    /** Centre line of the horizontal arm; the clamp jaw hangs the hook below it. */
    armY: pivot[1] + 0.014,
    armRadius: 0.005,
    clampSize: [0.02, 0.016, 0.02] as Vec3,
    base: {
        ...base,
        topY: LAB_BENCH.topY + base.footHeight + base.thickness,
    },
    stringRadius: 0.0011,
    hookLength: 0.006,
    protractorRadius: 0.12,
    angleArcRadius: 0.13,
    bobDensity: STEEL_DENSITY_KG_PER_M3,
    /** Invisible pick target around the bob; the visible ball keeps its real size. */
    bobPickRadius: 0.07,
} as const;

/** Radius of a solid steel bob of the given mass (presentation only). */
export function bobRadiusForMass(massKg: number): number {
    return Math.cbrt((3 * massKg) / (4 * Math.PI * PENDULUM_RIG.bobDensity));
}

export const PENDULUM_LIMITS = {
    minLengthM: LENGTH_BOUND.min,
    maxLengthM: LENGTH_BOUND.max,
    maxBobRadius: bobRadiusForMass(MASS_BOUND.max),
    minBobRadius: bobRadiusForMass(MASS_BOUND.min),
} as const;

/**
 * Height above the bench that contributes to baked contact shadows: the stand
 * base and rule, but never the lowest reachable bob (longest string, heaviest bob).
 */
export const PENDULUM_CONTACT_REACH =
    pivot[1] - PENDULUM_LIMITS.maxLengthM - PENDULUM_LIMITS.maxBobRadius - LAB_BENCH.topY - 0.02;

/** Bob centre in world space for a model-frame displacement (metres). */
export function pendulumBobWorld(bobX: number, bobY: number): Vec3 {
    return [pivot[0] + bobX, pivot[1] + bobY, pivot[2]];
}

export interface OrbitLimits {
    minDistance: number;
    maxDistance: number;
    minPolarAngle: number;
    maxPolarAngle: number;
    minAzimuthAngle: number;
    maxAzimuthAngle: number;
}

export interface CameraPreset extends OrbitLimits {
    position: Vec3;
    target: Vec3;
    fov: number;
    near: number;
    far: number;
    /** Box the orbit target may be panned within (keeps the apparatus in reach). */
    targetBounds: { min: Vec3; max: Vec3 };
}

/**
 * Default view: a three-quarter view from the front-left at about eye level,
 * centred on the swing region (suspension point down to the bob of the longest
 * Guided string), close enough to read the protractor. The student may orbit
 * all the way round, look from below the bob up to near-vertical, zoom from
 * 0.6 m to 4.5 m and pan within the bench area.
 */
export const LAB_CAMERA: CameraPreset = {
    // 1.6 m from the swing centre: the view spans y ≈ 1.39–2.61 m, i.e. the
    // protractor above the suspension point and the bob for every Guided
    // length (0.5–1.0 m), with room under the view toolbar.
    position: [-0.756, 2.382, 1.563],
    target: [-0.18, 2.0, 0.12],
    fov: 42,
    near: 0.03,
    far: 40,
    minDistance: 0.6,
    maxDistance: 4.5,
    minPolarAngle: 0.15,
    maxPolarAngle: Math.PI / 2 + 0.2,
    minAzimuthAngle: -Infinity,
    maxAzimuthAngle: Infinity,
    targetBounds: { min: [-1.1, 0.95, -0.6], max: [0.8, 2.5, 0.7] },
};

export const SHADOW_FRUSTUM = { halfExtent: 1.7, near: 0.5, far: 12 } as const;

/** Space the camera may occupy: the room interior less a clearance margin. */
export const CAMERA_BOUNDS = {
    min: [LAB_ROOM.minX + 0.25, LAB_ROOM.floorY + 0.3, LAB_ROOM.minZ + 0.25] as Vec3,
    max: [LAB_ROOM.maxX - 0.25, LAB_ROOM.ceilingY - 0.25, LAB_ROOM.maxZ - 0.25] as Vec3,
} as const;

/**
 * Camera collision with the room: slide the camera toward its orbit target
 * until it is back inside CAMERA_BOUNDS. The target must already be inside.
 */
export function constrainCameraToRoom(position: Vec3, target: Vec3): Vec3 {
    let t = 1;
    for (let axis = 0; axis < 3; axis++) {
        const offset = position[axis] - target[axis];
        if (position[axis] > CAMERA_BOUNDS.max[axis] && offset > 0)
            t = Math.min(t, (CAMERA_BOUNDS.max[axis] - target[axis]) / offset);
        if (position[axis] < CAMERA_BOUNDS.min[axis] && offset < 0)
            t = Math.min(t, (CAMERA_BOUNDS.min[axis] - target[axis]) / offset);
    }
    if (t >= 1) return position;
    return [
        target[0] + (position[0] - target[0]) * t,
        target[1] + (position[1] - target[1]) * t,
        target[2] + (position[2] - target[2]) * t,
    ];
}
