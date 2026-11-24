/**
 * Centre line of a flexible test lead between two seated plugs.
 *
 * The lead leaves each plug along the post axis, sags under gravity, and is
 * never allowed below the clearance surface (bench top or the solids of the
 * equipment it crosses). Pure math so the drape can be tested without WebGL.
 */
export type Point3 = [number, number, number];

export interface SocketFrame {
    /** Socket face at the top of the binding post. */
    position: Point3;
    /** Unit axis a seated plug and its lead leave along. */
    direction: Point3;
}

export interface LeadEnd {
    /** Where this plug's contact face seats (socket or back of the plug below). */
    seat: Point3;
    /** Back of the plug body, where the flexible lead begins. */
    exit: Point3;
    direction: Point3;
}

const along = (p: Point3, d: Point3, s: number): Point3 => [
    p[0] + d[0] * s,
    p[1] + d[1] * s,
    p[2] + d[2] * s,
];

/**
 * Stackable 4 mm plugs: the k-th lead on a post seats in the back socket of
 * the (k-1)-th plug, so shared terminals never place two plugs in one spot.
 */
export function stackLeadEnds<W extends { from: string; to: string }>(
    wires: readonly W[],
    ports: Readonly<Record<string, SocketFrame | undefined>>,
    plugLength: number,
): Array<{ wire: W; start: LeadEnd; end: LeadEnd } | null> {
    const stack = new Map<string, number>();
    const end = (frame: SocketFrame, index: number): LeadEnd => ({
        seat: along(frame.position, frame.direction, index * plugLength),
        exit: along(frame.position, frame.direction, (index + 1) * plugLength),
        direction: frame.direction,
    });
    return wires.map((wire) => {
        const fromIndex = stack.get(wire.from) ?? 0;
        stack.set(wire.from, fromIndex + 1);
        const toIndex = stack.get(wire.to) ?? 0;
        stack.set(wire.to, toIndex + 1);
        const from = ports[wire.from];
        const to = ports[wire.to];
        return from && to ? { wire, start: end(from, fromIndex), end: end(to, toIndex) } : null;
    });
}

export interface WirePathOptions {
    /** Lowest allowed centre-line height at world (x, z). */
    clearanceAt: (x: number, z: number) => number;
    /** Straight run that leaves each plug along its axis. */
    lead?: number;
    samples?: number;
    smoothingPasses?: number;
}

const add = (a: Point3, b: Point3, s = 1): Point3 => [
    a[0] + b[0] * s,
    a[1] + b[1] * s,
    a[2] + b[2] * s,
];

function bezier(p0: Point3, p1: Point3, p2: Point3, p3: Point3, t: number): Point3 {
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    return [
        a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
        a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
        a * p0[2] + b * p1[2] + c * p2[2] + d * p3[2],
    ];
}

export function computeWirePath(
    start: Point3,
    startDirection: Point3,
    end: Point3,
    endDirection: Point3,
    { clearanceAt, lead = 0.012, samples = 40, smoothingPasses = 4 }: WirePathOptions,
): Point3[] {
    const a = add(start, startDirection, lead);
    const b = add(end, endDirection, lead);
    const span = Math.hypot(b[0] - a[0], b[2] - a[2]);
    // A lead bends over within a few centimetres of the plug, more for long spans.
    const stiffness = Math.min(0.07, 0.02 + span * 0.1);
    const sag = Math.min(0.3, 0.04 + span * 0.35);
    const c1 = add(a, startDirection, stiffness);
    const c2 = add(b, endDirection, stiffness);

    const points: Point3[] = [];
    const floors: number[] = [];
    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const p = bezier(a, c1, c2, b, t);
        p[1] -= sag * 4 * t * (1 - t);
        const floor = clearanceAt(p[0], p[2]);
        floors.push(floor);
        p[1] = Math.max(p[1], floor);
        points.push(p);
    }
    // Relax heights so a lead lying on the bench rises smoothly over an obstacle.
    for (let pass = 0; pass < smoothingPasses; pass++) {
        for (let i = 1; i < samples; i++) {
            const averaged = (points[i - 1][1] + points[i][1] * 2 + points[i + 1][1]) / 4;
            points[i][1] = Math.max(floors[i], averaged);
        }
    }
    return [start, ...points, end];
}
