/**
 * Ohm's Law bench layout (metres, see labSceneConfig for the frame).
 *
 * Each device has a local frame whose origin is the centre of its footprint
 * on the bench surface (+X right, +Y up, +Z toward its front panel). Binding
 * post mounts are declared in that frame and transformed to world space, so
 * wire endpoints, post meshes and device bodies share one datum.
 */
import type { PortId } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

import { type CameraPreset, LAB_BENCH, type Vec3 } from './labSceneConfig';

export type DeviceId = 'psu' | 'switch' | 'resistor' | 'ammeter' | 'voltmeter';

/** Axis-aligned solid in a device's local frame that a lead must drape over. */
export interface LocalSolid {
    x: [number, number];
    z: [number, number];
    /** Height of the solid's upper surface above the bench. */
    top: number;
}

export interface DevicePlacement {
    x: number;
    z: number;
    rotationY: number;
    width: number;
    depth: number;
    solids: LocalSolid[];
}

export const BINDING_POST = {
    height: 0.02,
    flangeRadius: 0.0082,
    capRadius: 0.0068,
    socketRadius: 0.0021,
    /** Stackable 4 mm banana plug body, measured from the socket face. */
    plugLength: 0.032,
    plugRadius: 0.0048,
} as const;

export const WIRE_RADIUS = 0.0021;

/** Bench DC supply 0–12 V: front panel faces +Z. */
export const PSU_SPEC = {
    width: 0.25,
    depth: 0.19,
    height: 0.12,
    footHeight: 0.008,
    panelThickness: 0.004,
    display: { x: -0.048, y: 0.086, width: 0.088, height: 0.032, depth: 0.003 },
    knob: { x: -0.048, y: 0.04, radius: 0.017, depth: 0.018 },
    powerSwitch: { x: 0.07, y: 0.093 },
    outputLed: { x: 0.104, y: 0.093 },
    posts: { y: 0.04, negX: 0.052, posX: 0.094 },
} as const;

/** Knife switch on an insulating porcelain base. */
export const SWITCH_SPEC = {
    width: 0.13,
    depth: 0.065,
    baseHeight: 0.014,
    hingeX: -0.042,
    pinY: 0.031,
    jawX: 0.046,
    bladeLength: 0.104,
    openAngle: 1.05,
    postX: 0.055,
    // Terminals on the rear edge: leads leave toward the supply without crossing the blade.
    postZ: -0.019,
} as const;

/** Wire-wound sample resistor on a terminal board. */
export const RESISTOR_SPEC = {
    width: 0.19,
    depth: 0.08,
    baseHeight: 0.014,
    tubeRadius: 0.009,
    tubeLength: 0.112,
    tubeY: 0.04,
    tubeZ: -0.01,
    coilLength: 0.094,
    postX: 0.079,
    postZ: 0.022,
} as const;

/** Desk-type moving-coil meter with a sloped dial and rear-top terminals. */
export const METER_SPEC = {
    width: 0.12,
    depth: 0.11,
    height: 0.1,
    bevel: 0.002,
    /** Side profile (z, y) of the housing before the bevel offset. */
    ledgeY: 0.024,
    slopeFront: [0.026, 0.024] as [number, number],
    slopeBack: [-0.022, 0.1] as [number, number],
    postX: 0.034,
    postZ: -0.039,
    dial: { width: 0.098, height: 0.064, pivotFromCenter: -0.024, scaleRadius: 0.043 },
    /** Needle sweep either side of vertical for 0 → full scale. */
    halfSweep: Math.PI / 4,
} as const;

/** Side of the + post on each meter (+1 right, -1 left), seen from the front. */
export const METER_POSITIVE_SIDE: Record<'ammeter' | 'voltmeter', 1 | -1> = {
    // The ammeter takes current from the switch on its left.
    ammeter: -1,
    voltmeter: 1,
};

const meterSolids: LocalSolid[] = [
    { x: [-0.06, 0.06], z: [0.026, 0.055], top: 0.026 },
    { x: [-0.06, 0.06], z: [-0.055, 0.026], top: 0.102 },
];

export const OHMS_DEVICES: Record<DeviceId, DevicePlacement> = {
    psu: {
        x: -0.42,
        z: -0.16,
        rotationY: 0.32,
        width: PSU_SPEC.width,
        depth: PSU_SPEC.depth,
        solids: [{ x: [-0.125, 0.125], z: [-0.095, 0.095], top: PSU_SPEC.height }],
    },
    switch: {
        x: -0.3,
        z: 0.2,
        rotationY: 0.08,
        width: SWITCH_SPEC.width,
        depth: SWITCH_SPEC.depth,
        solids: [
            { x: [-0.065, 0.065], z: [-0.0325, 0.0325], top: SWITCH_SPEC.baseHeight },
            { x: [-0.05, 0.06], z: [-0.008, 0.008], top: 0.042 },
            // Insulated handle standing up at the free end of the closed blade.
            { x: [0.046, 0.06], z: [-0.007, 0.007], top: 0.066 },
        ],
    },
    voltmeter: {
        x: -0.02,
        z: 0,
        rotationY: 0,
        width: METER_SPEC.width,
        depth: METER_SPEC.depth,
        solids: meterSolids,
    },
    ammeter: {
        x: 0.24,
        z: 0.17,
        rotationY: -0.22,
        width: METER_SPEC.width,
        depth: METER_SPEC.depth,
        solids: meterSolids,
    },
    resistor: {
        x: 0.17,
        z: -0.24,
        rotationY: -0.08,
        width: RESISTOR_SPEC.width,
        depth: RESISTOR_SPEC.depth,
        solids: [
            { x: [-0.095, 0.095], z: [-0.04, 0.04], top: RESISTOR_SPEC.baseHeight },
            { x: [-0.064, 0.064], z: [-0.021, 0.001], top: 0.051 },
        ],
    },
};

interface TerminalMount {
    device: DeviceId;
    /** Mounting point on the device surface, local frame. */
    mount: Vec3;
    /** Post axis (unit) in the local frame; plugs enter along -axis. */
    axis: Vec3;
}

const UP: Vec3 = [0, 1, 0];
const FRONT: Vec3 = [0, 0, 1];
const psuFront = PSU_SPEC.depth / 2;

export const OHMS_TERMINALS: Record<PortId, TerminalMount> = {
    ps_neg: {
        device: 'psu',
        mount: [PSU_SPEC.posts.negX, PSU_SPEC.posts.y, psuFront],
        axis: FRONT,
    },
    ps_pos: {
        device: 'psu',
        mount: [PSU_SPEC.posts.posX, PSU_SPEC.posts.y, psuFront],
        axis: FRONT,
    },
    sw_in: {
        device: 'switch',
        mount: [-SWITCH_SPEC.postX, SWITCH_SPEC.baseHeight, SWITCH_SPEC.postZ],
        axis: UP,
    },
    sw_out: {
        device: 'switch',
        mount: [SWITCH_SPEC.postX, SWITCH_SPEC.baseHeight, SWITCH_SPEC.postZ],
        axis: UP,
    },
    // res_in is on the right-hand end so the series lead from the ammeter stays short.
    res_in: {
        device: 'resistor',
        mount: [RESISTOR_SPEC.postX, RESISTOR_SPEC.baseHeight, RESISTOR_SPEC.postZ],
        axis: UP,
    },
    res_out: {
        device: 'resistor',
        mount: [-RESISTOR_SPEC.postX, RESISTOR_SPEC.baseHeight, RESISTOR_SPEC.postZ],
        axis: UP,
    },
    amm_pos: {
        device: 'ammeter',
        mount: [
            METER_POSITIVE_SIDE.ammeter * METER_SPEC.postX,
            METER_SPEC.height,
            METER_SPEC.postZ,
        ],
        axis: UP,
    },
    amm_neg: {
        device: 'ammeter',
        mount: [
            -METER_POSITIVE_SIDE.ammeter * METER_SPEC.postX,
            METER_SPEC.height,
            METER_SPEC.postZ,
        ],
        axis: UP,
    },
    volt_pos: {
        device: 'voltmeter',
        mount: [
            METER_POSITIVE_SIDE.voltmeter * METER_SPEC.postX,
            METER_SPEC.height,
            METER_SPEC.postZ,
        ],
        axis: UP,
    },
    volt_neg: {
        device: 'voltmeter',
        mount: [
            -METER_POSITIVE_SIDE.voltmeter * METER_SPEC.postX,
            METER_SPEC.height,
            METER_SPEC.postZ,
        ],
        axis: UP,
    },
};

/** Rotate a local vector about +Y by the device yaw. */
function rotateY([x, y, z]: Vec3, angle: number): Vec3 {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return [x * c + z * s, y, -x * s + z * c];
}

export function deviceToWorld(device: DeviceId, local: Vec3): Vec3 {
    const placement = OHMS_DEVICES[device];
    const [x, y, z] = rotateY(local, placement.rotationY);
    return [placement.x + x, LAB_BENCH.topY + y, placement.z + z];
}

export function worldToDevice(device: DeviceId, x: number, z: number): [number, number] {
    const placement = OHMS_DEVICES[device];
    const [lx, , lz] = rotateY([x - placement.x, 0, z - placement.z], -placement.rotationY);
    return [lx, lz];
}

export interface PortFrame {
    /** Socket face at the top of the binding post, where a plug seats. */
    position: Vec3;
    /** Unit direction a seated plug and its lead leave the post. */
    direction: Vec3;
    /** Mounting point on the device surface. */
    mount: Vec3;
}

function portFrame(port: PortId): PortFrame {
    const terminal = OHMS_TERMINALS[port];
    const axis = rotateY(terminal.axis, OHMS_DEVICES[terminal.device].rotationY);
    const mount = deviceToWorld(terminal.device, terminal.mount);
    return {
        mount,
        direction: axis,
        position: [
            mount[0] + axis[0] * BINDING_POST.height,
            mount[1] + axis[1] * BINDING_POST.height,
            mount[2] + axis[2] * BINDING_POST.height,
        ],
    };
}

export const OHMS_PORT_FRAMES = Object.fromEntries(
    (Object.keys(OHMS_TERMINALS) as PortId[]).map((port) => [port, portFrame(port)]),
) as Record<PortId, PortFrame>;

/** Socket positions consumed by the wire layer (kept for API compatibility). */
export const OHMS_PORT_POSITIONS = Object.fromEntries(
    (Object.keys(OHMS_PORT_FRAMES) as PortId[]).map((port) => [
        port,
        OHMS_PORT_FRAMES[port].position,
    ]),
) as Record<PortId, Vec3>;

/**
 * Lowest height a lead's centre line may take at world (x, z): the bench
 * surface, or the top of any device solid the lead crosses.
 */
export function benchClearanceAt(x: number, z: number, radius = WIRE_RADIUS): number {
    let height: number = LAB_BENCH.topY;
    for (const device of Object.keys(OHMS_DEVICES) as DeviceId[]) {
        const [lx, lz] = worldToDevice(device, x, z);
        for (const solid of OHMS_DEVICES[device].solids) {
            if (
                lx >= solid.x[0] - radius &&
                lx <= solid.x[1] + radius &&
                lz >= solid.z[0] - radius &&
                lz <= solid.z[1] + radius
            )
                height = Math.max(height, LAB_BENCH.topY + solid.top);
        }
    }
    return height + radius;
}

export const OHMS_CAMERA: CameraPreset = {
    position: [-0.1, 1.5, 1.08],
    target: [-0.16, 0.84, -0.06],
    fov: 40,
    near: 0.02,
    far: 30,
    minDistance: 0.4,
    maxDistance: 2.3,
    minPolarAngle: 0.12,
    maxPolarAngle: Math.PI / 2.1,
    // Same navigation model as the pendulum: free rotation all the way round.
    minAzimuthAngle: -Infinity,
    maxAzimuthAngle: Infinity,
    targetBounds: { min: [-0.75, 0.8, -0.55], max: [0.6, 1.2, 0.5] },
};
