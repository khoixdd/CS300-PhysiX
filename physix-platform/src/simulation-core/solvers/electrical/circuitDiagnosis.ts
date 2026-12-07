/**
 * Wiring diagnosis for the Ohm's Law bench (pure, no UI).
 *
 * The bench has five two-terminal parts. Wires join terminals into electrical
 * nodes (union–find). The measuring circuit is correct when:
 *
 *   1. source, switch K, ammeter and conductor form ONE series loop (in any
 *      order around the loop — a series circuit does not depend on order);
 *   2. current enters the ammeter at its red (+) terminal, i.e. the + terminal
 *      is on the side of the loop that leads back to the source's + terminal;
 *   3. the voltmeter is connected directly across the conductor's two
 *      terminals (parallel), with its red (+) terminal on the conductor's
 *      higher-potential side (the side current enters from).
 *
 * Every deviation is reported as a specific problem naming the parts and
 * terminals involved, in the order a student should fix them, so the UI can
 * say exactly what is wrong and how to fix it instead of "the circuit is open".
 */
import type { CircuitWire, PortId } from './ohmsLawSolver';

export type CircuitPart = 'source' | 'switch' | 'ammeter' | 'conductor' | 'voltmeter';

/** Terminals of each part: [first, second]. Polarised parts list + first. */
export const PART_TERMINALS: Readonly<Record<CircuitPart, readonly [PortId, PortId]>> = {
    source: ['ps_pos', 'ps_neg'],
    switch: ['sw_in', 'sw_out'],
    ammeter: ['amm_pos', 'amm_neg'],
    conductor: ['res_in', 'res_out'],
    voltmeter: ['volt_pos', 'volt_neg'],
};

export const TERMINAL_PART: Readonly<Record<PortId, CircuitPart>> = {
    ps_pos: 'source',
    ps_neg: 'source',
    sw_in: 'switch',
    sw_out: 'switch',
    amm_pos: 'ammeter',
    amm_neg: 'ammeter',
    res_in: 'conductor',
    res_out: 'conductor',
    volt_pos: 'voltmeter',
    volt_neg: 'voltmeter',
};

const SERIES_PARTS = ['source', 'switch', 'ammeter', 'conductor'] as const;
type SeriesPart = (typeof SERIES_PARTS)[number];

export type WiringProblemCode =
    /** A wire path joins the source's + and − terminals directly. */
    | 'SOURCE_SHORTED'
    /** The ammeter is connected straight across the source (no conductor). */
    | 'AMMETER_ACROSS_SOURCE'
    /** A wire joins both terminals of the conductor, ammeter or switch. */
    | 'PART_BYPASSED'
    /** The ammeter is connected across another part instead of in the loop. */
    | 'AMMETER_PARALLEL'
    /** The voltmeter sits in the main loop instead of across the conductor. */
    | 'VOLTMETER_IN_SERIES'
    /** A terminal of a loop part has no wire. */
    | 'TERMINAL_UNCONNECTED'
    /** Three or more loop terminals are joined at one point (a branch). */
    | 'LOOP_BRANCHED'
    /** The loop closes without this part (it is not in series). */
    | 'PART_NOT_IN_LOOP'
    /** Current enters the ammeter at its black (−) terminal. */
    | 'AMMETER_REVERSED'
    /** Source leads swapped: both meters see current from the wrong side. */
    | 'SOURCE_REVERSED'
    /** A voltmeter terminal has no wire. */
    | 'VOLTMETER_UNCONNECTED'
    /** The voltmeter is connected across something other than the conductor. */
    | 'VOLTMETER_MISPLACED'
    /** The voltmeter's red (+) terminal is on the conductor's lower-potential side. */
    | 'VOLTMETER_REVERSED';

export interface WiringProblem {
    readonly code: WiringProblemCode;
    /** Part the problem is about (for example the bypassed or missing part). */
    readonly part?: CircuitPart;
    /** Terminals involved (for example the unconnected ones). */
    readonly terminals?: readonly PortId[];
    /** For parallel/misplaced meters: the part the meter is across. */
    readonly across?: CircuitPart | 'ammeter+conductor' | 'nothing';
}

export interface CircuitDiagnosis {
    /** Problems in the order a student should fix them; empty when correct. */
    readonly problems: readonly WiringProblem[];
    readonly sourceShorted: boolean;
    /** source, switch, ammeter and conductor form one series loop. */
    readonly loopComplete: boolean;
    readonly ammeterInLoop: boolean;
    readonly ammeterReversed: boolean;
    readonly ammeterParallel: boolean;
    readonly voltmeterInSeries: boolean;
    /** Voltmeter terminals are on the conductor's two nodes (either polarity). */
    readonly voltmeterAcrossConductor: boolean;
    readonly voltmeterReversed: boolean;
    /** A wire joins both terminals of the conductor, ammeter or switch. */
    readonly bypassed: boolean;
    /** Conductor terminal where current enters (higher potential), when known. */
    readonly conductorHighTerminal: PortId | null;
}

/** Electrical nodes formed by the wires. */
class Nodes {
    private readonly parent = new Map<PortId, PortId>();
    private readonly wired = new Set<PortId>();

    constructor(wires: readonly CircuitWire[]) {
        for (const port of Object.keys(TERMINAL_PART) as PortId[]) this.parent.set(port, port);
        for (const wire of wires) {
            this.wired.add(wire.from);
            this.wired.add(wire.to);
            this.union(wire.from, wire.to);
        }
    }

    find(port: PortId): PortId {
        let root = port;
        while (this.parent.get(root) !== root) root = this.parent.get(root)!;
        let current = port;
        while (this.parent.get(current) !== root) {
            const next = this.parent.get(current)!;
            this.parent.set(current, root);
            current = next;
        }
        return root;
    }

    private union(a: PortId, b: PortId): void {
        const ra = this.find(a);
        const rb = this.find(b);
        if (ra !== rb) this.parent.set(ra, rb);
    }

    same(a: PortId, b: PortId): boolean {
        return this.find(a) === this.find(b);
    }

    isWired(port: PortId): boolean {
        return this.wired.has(port);
    }
}

function sameNodePair(nodes: Nodes, a: CircuitPart, b: CircuitPart): boolean {
    const [a1, a2] = PART_TERMINALS[a];
    const [b1, b2] = PART_TERMINALS[b];
    return (nodes.same(a1, b1) && nodes.same(a2, b2)) || (nodes.same(a1, b2) && nodes.same(a2, b1));
}

interface LoopWalk {
    /** Parts crossed from the source's + terminal, in order, with the terminal entered. */
    readonly path: { part: CircuitPart; entered: PortId }[];
    readonly closed: boolean;
    /** Terminal where the walk stopped because nothing continues from it. */
    readonly deadEnd: PortId | null;
    /** Terminals joined at a point where the loop branches. */
    readonly branch: PortId[] | null;
}

/**
 * Follow the circuit from the source's + terminal through two-terminal parts
 * until it returns to the source's − terminal. The voltmeter is used only when
 * no loop part continues (that is how a voltmeter in series is found).
 */
function walkLoop(nodes: Nodes): LoopWalk {
    const path: { part: CircuitPart; entered: PortId }[] = [];
    const used = new Set<CircuitPart>(['source']);
    let at: PortId = 'ps_pos';
    for (let guard = 0; guard < 6; guard++) {
        if (path.length > 0 && nodes.same(at, 'ps_neg'))
            return { path, closed: true, deadEnd: null, branch: null };
        const candidates: { part: CircuitPart; entered: PortId }[] = [];
        for (const part of [...SERIES_PARTS, 'voltmeter'] as CircuitPart[]) {
            if (used.has(part)) continue;
            for (const terminal of PART_TERMINALS[part])
                if (nodes.same(terminal, at) && (terminal === at || nodes.isWired(terminal)))
                    candidates.push({ part, entered: terminal });
        }
        const series = candidates.filter((c) => c.part !== 'voltmeter');
        const options = series.length > 0 ? series : candidates;
        if (options.length === 0) return { path, closed: false, deadEnd: at, branch: null };
        if (series.length > 1) {
            return {
                path,
                closed: false,
                deadEnd: null,
                branch: [at, ...series.map((c) => c.entered)].filter(
                    (port, index, all) => all.indexOf(port) === index,
                ),
            };
        }
        const step = options[0];
        path.push(step);
        used.add(step.part);
        const [t1, t2] = PART_TERMINALS[step.part];
        at = step.entered === t1 ? t2 : t1;
    }
    return { path, closed: false, deadEnd: at, branch: null };
}

export function diagnoseCircuit(wires: readonly CircuitWire[]): CircuitDiagnosis {
    const nodes = new Nodes(wires);
    const problems: WiringProblem[] = [];
    const push = (problem: WiringProblem) => problems.push(problem);

    // 1. Dangerous faults first.
    const sourceShorted = nodes.same('ps_pos', 'ps_neg');
    if (sourceShorted)
        push({ code: 'SOURCE_SHORTED', part: 'source', terminals: ['ps_pos', 'ps_neg'] });
    const ammeterAcrossSource =
        !sourceShorted &&
        nodes.isWired('amm_pos') &&
        nodes.isWired('amm_neg') &&
        sameNodePair(nodes, 'ammeter', 'source');
    if (ammeterAcrossSource)
        push({ code: 'AMMETER_ACROSS_SOURCE', part: 'ammeter', across: 'source' });

    // 2. Jumpers that bypass a loop part.
    const bypassedParts = (['conductor', 'ammeter', 'switch'] as const).filter((part) => {
        const [a, b] = PART_TERMINALS[part];
        return nodes.same(a, b);
    });
    for (const part of bypassedParts)
        push({ code: 'PART_BYPASSED', part, terminals: PART_TERMINALS[part] });

    // 3. Ammeter connected across another part (parallel).
    const ammeterWired = nodes.isWired('amm_pos') && nodes.isWired('amm_neg');
    const ammeterAcross = (['conductor', 'switch'] as const).find(
        (part) =>
            ammeterWired && !bypassedParts.includes(part) && sameNodePair(nodes, 'ammeter', part),
    );
    if (ammeterAcross) push({ code: 'AMMETER_PARALLEL', part: 'ammeter', across: ammeterAcross });

    // 4. Walk the main loop.
    const walk = walkLoop(nodes);
    const inPath = (part: CircuitPart) => walk.path.some((step) => step.part === part);
    const voltmeterInSeries = walk.closed && inPath('voltmeter');
    if (voltmeterInSeries) push({ code: 'VOLTMETER_IN_SERIES', part: 'voltmeter' });

    const loopComplete =
        walk.closed && !voltmeterInSeries && SERIES_PARTS.every((p) => p === 'source' || inPath(p));
    const ammeterInLoop = walk.closed && inPath('ammeter') && !voltmeterInSeries;
    const ammeterStep = walk.path.find((step) => step.part === 'ammeter');
    const ammeterReversed = loopComplete && ammeterStep?.entered === 'amm_neg';
    const conductorStep = walk.path.find((step) => step.part === 'conductor');
    const conductorHighTerminal = loopComplete && conductorStep ? conductorStep.entered : null;

    if (!walk.closed && problems.length === 0) {
        if (walk.branch) push({ code: 'LOOP_BRANCHED', terminals: walk.branch });
        // Every loop terminal without a wire, starting with the dead end.
        const unconnected = SERIES_PARTS.flatMap((part) => PART_TERMINALS[part]).filter(
            (port) => !nodes.isWired(port),
        );
        if (walk.deadEnd && !unconnected.includes(walk.deadEnd)) unconnected.unshift(walk.deadEnd);
        else if (walk.deadEnd) {
            unconnected.splice(unconnected.indexOf(walk.deadEnd), 1);
            unconnected.unshift(walk.deadEnd);
        }
        if (unconnected.length > 0) push({ code: 'TERMINAL_UNCONNECTED', terminals: unconnected });
    } else if (walk.closed && !voltmeterInSeries) {
        const explained = (part: SeriesPart) =>
            (bypassedParts as readonly SeriesPart[]).includes(part) ||
            (part === 'ammeter' && (ammeterAcross !== undefined || ammeterAcrossSource));
        for (const part of ['switch', 'ammeter', 'conductor'] as const)
            if (!inPath(part) && !explained(part)) push({ code: 'PART_NOT_IN_LOOP', part });
    }

    // 5. Voltmeter across the conductor, + on the high side.
    const voltmeterWired = nodes.isWired('volt_pos') && nodes.isWired('volt_neg');
    const voltmeterAcrossConductor =
        voltmeterWired &&
        !nodes.same('res_in', 'res_out') &&
        sameNodePair(nodes, 'voltmeter', 'conductor');
    const voltmeterReversed =
        voltmeterAcrossConductor &&
        conductorHighTerminal !== null &&
        !nodes.same('volt_pos', conductorHighTerminal);
    // Both meters reversed means the source leads are swapped: one fix, one message.
    const sourceReversed = ammeterReversed && voltmeterReversed;
    if (sourceReversed)
        push({ code: 'SOURCE_REVERSED', part: 'source', terminals: ['ps_pos', 'ps_neg'] });
    else if (ammeterReversed)
        push({ code: 'AMMETER_REVERSED', part: 'ammeter', terminals: ['amm_pos', 'amm_neg'] });
    if (!voltmeterInSeries) {
        if (!voltmeterWired) {
            push({
                code: 'VOLTMETER_UNCONNECTED',
                part: 'voltmeter',
                terminals: PART_TERMINALS.voltmeter.filter((port) => !nodes.isWired(port)),
            });
        } else if (!voltmeterAcrossConductor) {
            const across: WiringProblem['across'] = nodes.same('volt_pos', 'volt_neg')
                ? 'nothing'
                : sameNodePair(nodes, 'voltmeter', 'ammeter')
                  ? 'ammeter'
                  : sameNodePair(nodes, 'voltmeter', 'switch')
                    ? 'switch'
                    : sameNodePair(nodes, 'voltmeter', 'source')
                      ? 'source'
                      : 'ammeter+conductor';
            push({ code: 'VOLTMETER_MISPLACED', part: 'voltmeter', across });
        } else if (voltmeterReversed && !sourceReversed) {
            push({
                code: 'VOLTMETER_REVERSED',
                part: 'voltmeter',
                terminals: ['volt_pos', 'volt_neg'],
            });
        }
    }

    return {
        problems,
        sourceShorted,
        loopComplete,
        ammeterInLoop,
        ammeterReversed,
        ammeterParallel: ammeterAcross !== undefined || ammeterAcrossSource,
        voltmeterInSeries,
        voltmeterAcrossConductor,
        voltmeterReversed,
        bypassed: bypassedParts.length > 0,
        conductorHighTerminal,
    };
}
