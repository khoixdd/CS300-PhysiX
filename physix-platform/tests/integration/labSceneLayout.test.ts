/**
 * Spatial contract of the 3D laboratory (presentation only, metres, +Y up).
 *
 * These checks run on the same datums the renderer consumes, without WebGL:
 * supports and contacts, clearances for every reachable pendulum state,
 * non-overlapping circuit devices, terminal mounting, lead drape, and camera
 * envelopes that stay inside the room. Tolerances are geometric (≤ 1 mm)
 * unless stated; they do not concern the physics solvers.
 */
import { describe, expect, it } from 'vitest';

import {
    LENGTH_BOUND,
    MASS_BOUND,
    RELEASE_ANGLE_BOUND,
} from '@/experiments/simple-pendulum/pendulumModel';
import { computeWirePath, stackLeadEnds } from '@/rendering/controls/wirePath';
import {
    bobRadiusForMass,
    CAMERA_BOUNDS,
    type CameraPreset,
    constrainCameraToRoom,
    LAB_BENCH,
    LAB_CAMERA,
    LAB_ROOM,
    PENDULUM_CONTACT_REACH,
    PENDULUM_RIG,
    pendulumBobWorld,
} from '@/rendering/scenes/labSceneConfig';
import {
    benchClearanceAt,
    BINDING_POST,
    type DeviceId,
    deviceToWorld,
    OHMS_CAMERA,
    OHMS_DEVICES,
    OHMS_PORT_FRAMES,
    OHMS_TERMINALS,
    worldToDevice,
} from '@/rendering/scenes/ohmsLawLabConfig';
import { getStandardValidWires } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

const MM = 0.001;
const benchHalfW = LAB_BENCH.width / 2;
const benchHalfD = LAB_BENCH.depth / 2;

function insideBench(x: number, z: number, margin = 0) {
    return (
        Math.abs(x - LAB_BENCH.centerX) <= benchHalfW - margin &&
        Math.abs(z - LAB_BENCH.centerZ) <= benchHalfD - margin
    );
}

describe('pendulum rig', () => {
    const { pivot, base } = PENDULUM_RIG;
    const rMax = bobRadiusForMass(MASS_BOUND.max);

    it('sizes the bob as solid steel: r = ∛(3m / 4πρ)', () => {
        // 100 g of steel (ρ = 7850 kg/m³) is a 14.49 mm-radius ball.
        expect(bobRadiusForMass(0.1)).toBeCloseTo(0.01449, 4);
        expect(bobRadiusForMass(MASS_BOUND.min)).toBeLessThan(bobRadiusForMass(MASS_BOUND.max));
    });

    it('stands its base on the bench, under the suspension point', () => {
        expect(base.topY).toBeCloseTo(LAB_BENCH.topY + base.footHeight + base.thickness, 9);
        const x0 = PENDULUM_RIG.rodX - base.width / 2;
        const x1 = PENDULUM_RIG.rodX + base.width / 2;
        const z0 = base.centerZ - base.depth / 2;
        const z1 = base.centerZ + base.depth / 2;
        for (const [x, z] of [
            [x0, z0],
            [x1, z1],
        ])
            expect(insideBench(x, z, 0.02)).toBe(true);
        expect(pivot[0]).toBeGreaterThan(x0);
        expect(pivot[0]).toBeLessThan(x1);
        expect(pivot[2]).toBeGreaterThan(z0);
        expect(pivot[2]).toBeLessThan(z1);
        expect(PENDULUM_RIG.rodZ).toBeGreaterThan(z0);
    });

    it('keeps every reachable bob position clear of the base and over the bench', () => {
        const lengths = [LENGTH_BOUND.min, 0.5, 1, LENGTH_BOUND.max];
        const angles = [-RELEASE_ANGLE_BOUND.max, 0, RELEASE_ANGLE_BOUND.max];
        for (const length of lengths)
            for (const angle of angles) {
                const [x, y, z] = pendulumBobWorld(
                    length * Math.sin(angle),
                    -length * Math.cos(angle),
                );
                expect(y - rMax - base.topY).toBeGreaterThanOrEqual(0.02);
                expect(insideBench(x, z, 0.05)).toBe(true);
            }
    });

    it('swings in a plane that clears the rod, and the double boss keeps rod and arm apart', () => {
        expect(
            Math.abs(pivot[2] - PENDULUM_RIG.rodZ) - PENDULUM_RIG.rodRadius - rMax,
        ).toBeGreaterThan(0.1);
        expect(PENDULUM_RIG.bossOffset).toBeGreaterThan(
            PENDULUM_RIG.rodRadius + PENDULUM_RIG.armRadius,
        );
        expect(PENDULUM_RIG.rodTopY).toBeGreaterThan(PENDULUM_RIG.armY + 0.02);
    });

    it('hangs the hook from the clamp and keeps the protractor and arc inside the shortest string', () => {
        const clampBottom = PENDULUM_RIG.armY - PENDULUM_RIG.clampSize[1] / 2;
        expect(clampBottom - pivot[1]).toBeCloseTo(PENDULUM_RIG.hookLength, 9);
        expect(PENDULUM_RIG.protractorRadius).toBeLessThan(PENDULUM_RIG.angleArcRadius);
        expect(PENDULUM_RIG.angleArcRadius).toBeLessThan(LENGTH_BOUND.min - rMax);
    });

    it('bakes contact shadows only below the lowest reachable bob', () => {
        const lowestBobBottom = pivot[1] - LENGTH_BOUND.max - rMax;
        expect(LAB_BENCH.topY + PENDULUM_CONTACT_REACH).toBeLessThan(lowestBobBottom);
        // ...while still covering the stand base and the boss on top of it.
        expect(LAB_BENCH.topY + PENDULUM_CONTACT_REACH).toBeGreaterThan(base.topY + 0.018);
    });

    it('keeps the bob pick target separate from the suspension clamp', () => {
        expect(LENGTH_BOUND.min - PENDULUM_RIG.bobPickRadius).toBeGreaterThan(0.1);
    });
});

/** Corners of a device footprint in world XZ. */
function footprint(device: DeviceId): Array<[number, number]> {
    const { width, depth } = OHMS_DEVICES[device];
    return [
        [-width / 2, -depth / 2],
        [width / 2, -depth / 2],
        [width / 2, depth / 2],
        [-width / 2, depth / 2],
    ].map(([x, z]) => {
        const [wx, , wz] = deviceToWorld(device, [x, 0, z]);
        return [wx, wz];
    });
}

/** Separating-axis test for two convex quads in XZ. */
function quadsOverlap(a: Array<[number, number]>, b: Array<[number, number]>) {
    for (const polygon of [a, b])
        for (let i = 0; i < polygon.length; i++) {
            const [x1, z1] = polygon[i];
            const [x2, z2] = polygon[(i + 1) % polygon.length];
            const axis: [number, number] = [z1 - z2, x2 - x1];
            const project = (points: Array<[number, number]>) =>
                points.map(([x, z]) => x * axis[0] + z * axis[1]);
            const pa = project(a);
            const pb = project(b);
            if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa))
                return false;
        }
    return true;
}

describe("Ohm's law bench", () => {
    const devices = Object.keys(OHMS_DEVICES) as DeviceId[];

    it('places every device fully on the bench top', () => {
        for (const device of devices)
            for (const [x, z] of footprint(device)) expect(insideBench(x, z, 0.02)).toBe(true);
        expect(deviceToWorld('psu', [0, 0, 0])[1]).toBe(LAB_BENCH.topY);
    });

    it('keeps device footprints from interpenetrating', () => {
        for (let i = 0; i < devices.length; i++)
            for (let j = i + 1; j < devices.length; j++)
                expect(
                    quadsOverlap(footprint(devices[i]), footprint(devices[j])),
                    `${devices[i]} overlaps ${devices[j]}`,
                ).toBe(false);
    });

    it('round-trips the device frame transform', () => {
        for (const device of devices) {
            const [x, , z] = deviceToWorld(device, [0.031, 0, -0.017]);
            const [lx, lz] = worldToDevice(device, x, z);
            expect(lx).toBeCloseTo(0.031, 9);
            expect(lz).toBeCloseTo(-0.017, 9);
        }
    });

    it('mounts each binding post on its own device and seats sockets one post-height out', () => {
        for (const [port, terminal] of Object.entries(OHMS_TERMINALS)) {
            const { width, depth } = OHMS_DEVICES[terminal.device];
            const [mx, , mz] = terminal.mount;
            expect(Math.abs(mx), port).toBeLessThanOrEqual(width / 2);
            expect(Math.abs(mz), port).toBeLessThanOrEqual(depth / 2);
            const frame = OHMS_PORT_FRAMES[port as keyof typeof OHMS_PORT_FRAMES];
            const offset = frame.position.map((value, axis) => value - frame.mount[axis]);
            const length = Math.hypot(...offset);
            expect(length).toBeCloseTo(BINDING_POST.height, 9);
            // Upward posts stand on a surface of the device, never inside the bench.
            if (terminal.axis[1] === 1) expect(frame.mount[1]).toBeGreaterThan(LAB_BENCH.topY);
        }
    });

    it('drapes every standard lead over the bench and equipment instead of through them', () => {
        const leads = stackLeadEnds(
            getStandardValidWires(),
            OHMS_PORT_FRAMES,
            BINDING_POST.plugLength,
        );
        for (const lead of leads) {
            expect(lead).not.toBeNull();
            const path = computeWirePath(
                lead!.start.exit,
                lead!.start.direction,
                lead!.end.exit,
                lead!.end.direction,
                { clearanceAt: benchClearanceAt },
            );
            for (const [x, y, z] of path) {
                expect(
                    y,
                    `${lead!.wire.id} at (${x.toFixed(3)}, ${z.toFixed(3)})`,
                ).toBeGreaterThanOrEqual(benchClearanceAt(x, z) - MM);
                expect(insideBench(x, z), `${lead!.wire.id} leaves the bench`).toBe(true);
            }
        }
    });

    it('stacks a second plug on a shared terminal instead of overlapping the first', () => {
        const leads = stackLeadEnds(
            getStandardValidWires(),
            OHMS_PORT_FRAMES,
            BINDING_POST.plugLength,
        );
        const seatsAtResIn = leads
            .flatMap((lead) => [
                lead!.wire.from === 'res_in' ? lead!.start : null,
                lead!.wire.to === 'res_in' ? lead!.end : null,
            ])
            .filter(Boolean);
        expect(seatsAtResIn).toHaveLength(2);
        const [a, b] = seatsAtResIn;
        expect(Math.abs(a!.seat[1] - b!.seat[1])).toBeCloseTo(BINDING_POST.plugLength, 9);
    });
});

describe('camera envelopes', () => {
    /** Orbit targets: the default target and every corner of the pan bounds. */
    function targets(preset: CameraPreset): Array<[number, number, number]> {
        const { min, max } = preset.targetBounds;
        const corners: Array<[number, number, number]> = [preset.target];
        for (const x of [min[0], max[0]])
            for (const y of [min[1], max[1]])
                for (const z of [min[2], max[2]]) corners.push([x, y, z]);
        return corners;
    }

    function orbitPositions(preset: CameraPreset, target = preset.target) {
        const positions: Array<[number, number, number]> = [preset.position];
        // Unbounded azimuth (free rotation) is sampled all the way round.
        const azimuths = Number.isFinite(preset.minAzimuthAngle)
            ? [preset.minAzimuthAngle, 0, preset.maxAzimuthAngle]
            : Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
        for (const polar of [preset.minPolarAngle, Math.PI / 2, preset.maxPolarAngle])
            for (const azimuth of azimuths) {
                const d = preset.maxDistance;
                positions.push([
                    target[0] + d * Math.sin(polar) * Math.sin(azimuth),
                    target[1] + d * Math.cos(polar),
                    target[2] + d * Math.sin(polar) * Math.cos(azimuth),
                ]);
            }
        return positions;
    }

    for (const [name, preset] of [
        ['pendulum', LAB_CAMERA],
        ['ohms-law', OHMS_CAMERA],
    ] as const) {
        it(`starts the ${name} camera inside the room, untouched by the collision constraint`, () => {
            expect(constrainCameraToRoom(preset.position, preset.target)).toBe(preset.position);
            for (let axis = 0; axis < 3; axis++) {
                expect(preset.target[axis]).toBeGreaterThan(CAMERA_BOUNDS.min[axis]);
                expect(preset.target[axis]).toBeLessThan(CAMERA_BOUNDS.max[axis]);
            }
        });

        it(`keeps the ${name} pan bounds inside the room`, () => {
            for (const target of targets(preset))
                for (let axis = 0; axis < 3; axis++) {
                    expect(target[axis]).toBeGreaterThan(CAMERA_BOUNDS.min[axis]);
                    expect(target[axis]).toBeLessThan(CAMERA_BOUNDS.max[axis]);
                }
        });

        it(`keeps every ${name} orbit extreme inside the room above the bench`, () => {
            for (const raw of orbitPositions(preset)) {
                const [x, y, z] = constrainCameraToRoom(raw, preset.target);
                expect(x).toBeGreaterThan(LAB_ROOM.minX + 0.2);
                expect(x).toBeLessThan(LAB_ROOM.maxX - 0.2);
                expect(z).toBeGreaterThan(LAB_ROOM.minZ + 0.2);
                expect(z).toBeLessThan(LAB_ROOM.maxZ - 0.2);
                expect(y).toBeLessThan(LAB_ROOM.ceilingY - 0.2);
                expect(y).toBeGreaterThan(LAB_BENCH.topY);
                // The constraint only shortens the orbit radius; it keeps the bearing.
                const before = raw.map((v, i) => v - preset.target[i]);
                const after = [x, y, z].map((v, i) => v - preset.target[i]);
                const cos =
                    before.reduce((sum, v, i) => sum + v * after[i], 0) /
                    (Math.hypot(...before) * Math.hypot(...after));
                expect(cos).toBeCloseTo(1, 9);
            }
        });
    }
});

describe('whiteboard diagrams', () => {
    it('places every sketch in its own region, inside the board', async () => {
        const { WHITEBOARD_LAYOUT } = await import('../../src/rendering/materials/labTextures');
        const regions = Object.entries(WHITEBOARD_LAYOUT.regions);
        for (const [, r] of regions) {
            expect(r.x).toBeGreaterThanOrEqual(0);
            expect(r.y).toBeGreaterThanOrEqual(0);
            expect(r.x + r.width).toBeLessThanOrEqual(WHITEBOARD_LAYOUT.width);
            expect(r.y + r.height).toBeLessThanOrEqual(WHITEBOARD_LAYOUT.height);
        }
        for (let i = 0; i < regions.length; i++)
            for (let j = i + 1; j < regions.length; j++) {
                const [a, ra] = regions[i];
                const [b, rb] = regions[j];
                const apart =
                    ra.x + ra.width <= rb.x ||
                    rb.x + rb.width <= ra.x ||
                    ra.y + ra.height <= rb.y ||
                    rb.y + rb.height <= ra.y;
                expect(apart, `${a} and ${b} overlap`).toBe(true);
            }
    });
});
