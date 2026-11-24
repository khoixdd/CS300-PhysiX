/**
 * Procedural geometry for lab furniture and apparatus (metres, +Y up).
 * Each builder returns geometry whose local origin is its support datum
 * (usually the centre of the bottom face) so placement is "support top + 0".
 */
import * as THREE from 'three';

import { BINDING_POST, METER_SPEC } from '@/rendering/scenes/ohmsLawLabConfig';

function roundedRectShape(width: number, height: number, radius: number) {
    const x = -width / 2;
    const y = -height / 2;
    const r = Math.min(radius, width / 2, height / 2);
    const shape = new THREE.Shape();
    shape.moveTo(x + r, y);
    shape.lineTo(x + width - r, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + r);
    shape.lineTo(x + width, y + height - r);
    shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    shape.lineTo(x + r, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    return shape;
}

/**
 * Bevelled slab with outer size width × thickness × depth, bottom face at y = 0.
 * Top-face UVs are (x, -z) in metres; use fitSlabTexture to span a texture.
 */
export function createRoundedSlab(
    width: number,
    depth: number,
    thickness: number,
    cornerRadius = 0.01,
    bevel = 0.003,
) {
    const b = Math.min(bevel, thickness / 3);
    const shape = roundedRectShape(width - 2 * b, depth - 2 * b, Math.max(0, cornerRadius - b));
    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: thickness - 2 * b,
        bevelEnabled: b > 0,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: 2,
        curveSegments: 6,
    });
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, b, 0);
    geometry.computeVertexNormals();
    return geometry;
}

export function fitSlabTexture(texture: THREE.Texture, width: number, depth: number) {
    texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.repeat.set(1 / width, 1 / depth);
    texture.offset.set(0.5, 0.5);
    texture.needsUpdate = true;
    return texture;
}

export function lathe(points: Array<[number, number]>, segments = 32) {
    return new THREE.LatheGeometry(
        points.map(([r, y]) => new THREE.Vector2(r, y)),
        segments,
    );
}

/** Binding post along +Y: flange, knurled insulated cap, 4 mm socket. */
export function createBindingPostGeometry() {
    const { height: h, flangeRadius: f, capRadius: c, socketRadius: s } = BINDING_POST;
    return lathe(
        [
            [0, 0],
            [f, 0],
            [f, 0.0022],
            [c * 0.78, 0.0028],
            [c * 0.78, 0.005],
            [c, 0.0058],
            [c, h - 0.0024],
            [c - 0.0012, h],
            [s + 0.0008, h],
            [s, h - 0.0008],
            [s, h - 0.008],
            [0, h - 0.008],
        ],
        28,
    );
}

/** Banana plug body along +Y from its socket-contact face. */
export function createBananaPlugGeometry() {
    const { plugLength: l, plugRadius: r } = BINDING_POST;
    return lathe(
        [
            [0, 0],
            [r * 0.85, 0],
            [r, 0.002],
            [r, l * 0.62],
            [r * 0.8, l * 0.72],
            [r * 0.62, l * 0.9],
            [r * 0.5, l],
            [0, l],
        ],
        20,
    );
}

/** Desk-meter housing: front ledge plus sloped dial face, extruded across X. */
export function createMeterHousingGeometry() {
    const { width, depth, height, bevel, ledgeY, slopeFront, slopeBack } = METER_SPEC;
    const front = depth / 2 - bevel;
    const back = -depth / 2 + bevel;
    // The bevel grows the outline by `bevel`, so build the profile offset
    // inward: the finished slope then lies exactly on slopeFront → slopeBack.
    const { normal } = meterFaceFrame();
    const [, ny, nz] = normal;
    const qz = slopeFront[0] - nz * bevel;
    const qy = slopeFront[1] - ny * bevel;
    const dz = slopeBack[0] - slopeFront[0];
    const dy = slopeBack[1] - slopeFront[1];
    const zAt = (y: number) => qz + (dz * (y - qy)) / dy;
    const ledge = ledgeY - bevel;
    const top = height - bevel;
    // Shape space: u = -z (the extrusion maps to +X after rotateY), v = y.
    const shape = new THREE.Shape();
    shape.moveTo(-front, bevel);
    shape.lineTo(-back, bevel);
    shape.lineTo(-back, top);
    shape.lineTo(-zAt(top), top);
    shape.lineTo(-zAt(ledge), ledge);
    shape.lineTo(-front, ledge);
    shape.lineTo(-front, bevel);
    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: width - 2 * bevel,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 2,
    });
    geometry.rotateY(Math.PI / 2);
    geometry.translate(-(width - 2 * bevel) / 2, 0, 0);
    geometry.computeBoundingBox();
    const box = geometry.boundingBox!;
    geometry.translate(0, -box.min.y, 0);
    geometry.computeVertexNormals();
    return geometry;
}

/** Sloped dial plane of the meter: centre point and tilt about X (radians). */
export function meterFaceFrame() {
    const [zf, yf] = METER_SPEC.slopeFront;
    const [zb, yb] = METER_SPEC.slopeBack;
    const dz = zb - zf;
    const dy = yb - yf;
    const length = Math.hypot(dz, dy);
    // Outward normal of the slope (toward +Z, +Y).
    const nz = dy / length;
    const ny = -dz / length;
    return {
        center: [0, (yf + yb) / 2, (zf + zb) / 2] as [number, number, number],
        normal: [0, ny, nz] as [number, number, number],
        tilt: -Math.atan2(ny, nz),
        length,
    };
}

/** Resistance wire wound on a ceramic former, along X, centred at the origin. */
export function createHelixGeometry(
    coilRadius: number,
    length: number,
    turns: number,
    wireRadius: number,
) {
    class Helix extends THREE.Curve<THREE.Vector3> {
        constructor() {
            super();
        }

        getPoint(t: number, target = new THREE.Vector3()) {
            const angle = t * turns * Math.PI * 2;
            return target.set(
                -length / 2 + t * length,
                Math.cos(angle) * coilRadius,
                Math.sin(angle) * coilRadius,
            );
        }
    }
    return new THREE.TubeGeometry(new Helix(), Math.round(turns * 14), wireRadius, 5, false);
}

/** Flat semicircular protractor plate in the XY plane, thickness along +Z. */
export function createProtractorGeometry(radius: number, top: number, thickness: number) {
    const shape = new THREE.Shape();
    shape.moveTo(-radius, top);
    shape.lineTo(radius, top);
    shape.lineTo(radius, 0);
    shape.absarc(0, 0, radius, 0, -Math.PI, true);
    shape.lineTo(-radius, top);
    return new THREE.ExtrudeGeometry(shape, {
        depth: thickness,
        bevelEnabled: false,
        curveSegments: 48,
    });
}

/** Thick-walled glassware profiles (outer wall up, inner wall down). */
export const GLASSWARE_PROFILES: Record<'beaker' | 'flask' | 'bottle', Array<[number, number]>> = {
    beaker: [
        [0, 0],
        [0.034, 0],
        [0.036, 0.003],
        [0.036, 0.094],
        [0.039, 0.1],
        [0.0375, 0.101],
        [0.0335, 0.096],
        [0.0335, 0.004],
        [0, 0.004],
    ],
    flask: [
        [0, 0],
        [0.05, 0],
        [0.054, 0.006],
        [0.05, 0.03],
        [0.03, 0.09],
        [0.014, 0.12],
        [0.014, 0.16],
        [0.017, 0.163],
        [0.0145, 0.165],
        [0.0115, 0.16],
        [0.0115, 0.12],
        [0.027, 0.09],
        [0.047, 0.03],
        [0.05, 0.007],
        [0, 0.004],
    ],
    bottle: [
        [0, 0],
        [0.038, 0],
        [0.041, 0.004],
        [0.041, 0.1],
        [0.032, 0.122],
        [0.014, 0.13],
        [0.014, 0.146],
        [0.0115, 0.146],
        [0.0115, 0.13],
        [0.029, 0.12],
        [0.0385, 0.1],
        [0.0385, 0.005],
        [0, 0.005],
    ],
};
