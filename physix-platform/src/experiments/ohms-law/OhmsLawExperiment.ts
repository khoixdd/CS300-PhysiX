/**
 * Ohm's Law Experiment Class & State Management.
 *
 * Authoritative domain logic for the Ohm's Law experiment: parameter
 * configuration, circuit wiring, switch operation, solver evaluation, Guided
 * step gating (UC03.2.2) and preservation of recorded snapshots. The 3D scene
 * and the UI only call these methods; a refused action leaves the state
 * unchanged and publishes a `notice` explaining why.
 */

import {
    type CircuitAnalysisResult,
    type CircuitWire,
    type ConductorId,
    getStandardValidWires,
    inspectCircuitTopology,
    type PortId,
    solveOhmsLawCircuit,
    type WireColor,
} from '@/simulation-core/solvers/electrical/ohmsLawSolver';

import {
    type CircuitReadiness,
    evaluateCircuitReadiness,
    GUIDED_STEP_COUNT,
    isStepCompleted,
    matchesVoltage,
    nextTargetVoltage,
    OHMS_LAW_STEPS,
    type OhmsLawMode,
    type OhmsLawTrialPoint,
    pendingRequirement,
    POINTS_PER_SERIES,
    seriesPoints,
    type StepRequirement,
} from './ohmsLawGuidedSteps';

export type { OhmsLawMode } from './ohmsLawGuidedSteps';

/** Reasons an action is refused. The UI maps each code to localized copy. */
export type OhmsNoticeCode =
    | 'SWITCH_MUST_BE_OPEN'
    | 'SOURCE_MUST_BE_ZERO'
    | 'CONDUCTOR_LOCKED'
    | 'CIRCUIT_NOT_READY'
    | 'SWITCH_NOT_IN_THIS_STEP'
    | 'RECORD_NOT_IN_THIS_STEP'
    | 'RECORD_SWITCH_OPEN'
    | 'RECORD_INVALID_READING'
    | 'WRONG_VOLTAGE'
    | 'SERIES_COMPLETE'
    | 'PENDING_READING'
    | 'NOTHING_PENDING'
    | 'STEP_INCOMPLETE'
    | 'ALREADY_ASSESSED';

export interface OhmsNotice {
    readonly code: OhmsNoticeCode;
    /** Planned voltage or required conductor, when relevant. */
    readonly targetVoltageV?: number;
    readonly conductor?: ConductorId;
    readonly issue?: CircuitReadiness['issue'];
    readonly requirement?: StepRequirement | null;
}

export type OhmsActionResult =
    { readonly ok: true } | { readonly ok: false; readonly notice: OhmsNotice };

export interface OhmsLawSnapshot {
    readonly mode: OhmsLawMode;
    readonly voltageSupplyV: number;
    readonly conductor: ConductorId;
    readonly switchClosed: boolean;
    readonly wires: readonly CircuitWire[];
    readonly realisticMeters: boolean;
    readonly analysis: CircuitAnalysisResult;
    readonly readiness: CircuitReadiness;
    readonly recordedPoints: readonly OhmsLawTrialPoint[];
    readonly guidedPoints: readonly OhmsLawTrialPoint[];
    readonly openPoints: readonly OhmsLawTrialPoint[];
    /**
     * Provisional reading taken by Record and not yet confirmed. It is not part
     * of any series, table or graph until Confirm; Measure again discards it.
     */
    readonly pendingPoint: OhmsLawTrialPoint | null;
    /** Current Guided step (1–6). Ignored in Open Lab. */
    readonly guidedStep: number;
    readonly stepCompleted: boolean;
    readonly stepRequirement: StepRequirement | null;
    /** Guided: next planned setting for the step's conductor; null when none applies. */
    readonly nextTargetVoltageV: number | null;
    /** Whether Record would be accepted right now, and why not. */
    readonly recordBlock: OhmsNotice | null;
    /** Guided measurements are frozen after a passing assessment. */
    readonly guidedLocked: boolean;
    readonly notice: OhmsNotice | null;
}

const OK: OhmsActionResult = { ok: true };

/**
 * Confirmed bench state kept in the browser session (see sessionStorageAdapter).
 * A provisional reading and a closed switch are never restored.
 */
export interface OhmsLawPersistedBench {
    readonly conductor: ConductorId;
    readonly wires: readonly CircuitWire[];
    readonly realisticMeters: boolean;
    readonly guidedPoints: readonly OhmsLawTrialPoint[];
    readonly openPoints: readonly OhmsLawTrialPoint[];
    readonly guidedStep: number;
    readonly guidedLocked: boolean;
}

export class OhmsLawSimulation {
    private mode: OhmsLawMode = 'guided';
    private voltageSupplyV = 0.0;
    private conductor: ConductorId = 'X';
    private switchClosed = false;
    private wires: CircuitWire[] = [];
    private realisticMeters = true;
    private guidedPoints: OhmsLawTrialPoint[] = [];
    private openPoints: OhmsLawTrialPoint[] = [];
    private guidedStep = 1;
    private guidedLocked = false;
    private pendingPoint: OhmsLawTrialPoint | null = null;
    private notice: OhmsNotice | null = null;
    private listeners = new Set<(snapshot: OhmsLawSnapshot) => void>();

    /**
     * Guided starts with an unwired bench so wiring is the first Guided step;
     * Open Lab loads the standard circuit (UC03.2.3).
     */
    constructor(initialConductor: ConductorId = 'X', initialMode: OhmsLawMode = 'guided') {
        this.conductor = initialConductor;
        this.mode = initialMode;
        this.wires = initialMode === 'open' ? getStandardValidWires() : [];
    }

    public subscribe(listener: (snapshot: OhmsLawSnapshot) => void): () => void {
        this.listeners.add(listener);
        listener(this.getSnapshot());
        return () => this.listeners.delete(listener);
    }

    private notify(): void {
        const snap = this.getSnapshot();
        for (const l of this.listeners) l(snap);
    }

    private refuse(notice: OhmsNotice): OhmsActionResult {
        this.notice = notice;
        this.notify();
        return { ok: false, notice };
    }

    private accept(): OhmsActionResult {
        this.notice = null;
        this.notify();
        return OK;
    }

    private get isGuided(): boolean {
        return this.mode === 'guided';
    }

    private readiness(): CircuitReadiness {
        return evaluateCircuitReadiness(inspectCircuitTopology(this.wires));
    }

    /** Refusal while a provisional reading waits for Confirm or Measure again. */
    private blockedByPending(): OhmsActionResult | null {
        return this.pendingPoint ? this.refuse({ code: 'PENDING_READING' }) : null;
    }

    private stepConductor(): ConductorId {
        return OHMS_LAW_STEPS[this.guidedStep - 1].targetConductor;
    }

    public setMode(mode: OhmsLawMode): void {
        if (this.mode === mode) return;
        this.mode = mode;
        this.notice = null;
        this.pendingPoint = null;
        // Open Lab loads a ready circuit; never carry a live circuit across modes.
        this.switchClosed = false;
        if (mode === 'open' && this.wires.length === 0) this.wires = getStandardValidWires();
        this.notify();
    }

    public getSnapshot(): OhmsLawSnapshot {
        const analysis = solveOhmsLawCircuit({
            voltageSupplyV: this.voltageSupplyV,
            conductor: this.conductor,
            switchClosed: this.switchClosed,
            wires: this.wires,
            realisticMeters: this.realisticMeters,
        });
        const readiness = this.readiness();
        const activePoints = this.isGuided ? this.guidedPoints : this.openPoints;
        const stepState = {
            conductor: this.conductor,
            switchClosed: this.switchClosed,
            voltageSupplyV: this.voltageSupplyV,
            readiness,
            guidedPoints: this.guidedPoints,
        };
        const measuringStep = this.guidedStep === 3 || this.guidedStep === 5;

        return {
            mode: this.mode,
            voltageSupplyV: this.voltageSupplyV,
            conductor: this.conductor,
            switchClosed: this.switchClosed,
            wires: [...this.wires],
            realisticMeters: this.realisticMeters,
            analysis,
            readiness,
            recordedPoints: [...activePoints],
            guidedPoints: [...this.guidedPoints],
            openPoints: [...this.openPoints],
            pendingPoint: this.pendingPoint,
            guidedStep: this.guidedStep,
            stepCompleted: isStepCompleted(this.guidedStep, stepState),
            stepRequirement: pendingRequirement(this.guidedStep, stepState),
            nextTargetVoltageV:
                this.isGuided && measuringStep
                    ? nextTargetVoltage(this.guidedPoints, this.stepConductor())
                    : null,
            recordBlock: this.recordBlock(analysis, readiness),
            guidedLocked: this.guidedLocked,
            notice: this.notice,
        };
    }

    /** First reason Record would be refused, or null when it would be accepted. */
    private recordBlock(
        analysis: CircuitAnalysisResult,
        readiness: CircuitReadiness,
    ): OhmsNotice | null {
        if (this.pendingPoint) return { code: 'PENDING_READING' };
        if (this.isGuided) {
            if (this.guidedLocked) return { code: 'ALREADY_ASSESSED' };
            if (this.guidedStep !== 3 && this.guidedStep !== 5)
                return { code: 'RECORD_NOT_IN_THIS_STEP' };
        }
        if (!readiness.ready) return { code: 'CIRCUIT_NOT_READY', issue: readiness.issue };
        if (!this.switchClosed) return { code: 'RECORD_SWITCH_OPEN' };
        if (
            !analysis.isValid ||
            analysis.isShortCircuit ||
            analysis.faultCode !== 'NONE' ||
            !(analysis.currentA > 0)
        )
            return { code: 'RECORD_INVALID_READING' };
        if (this.isGuided) {
            const target = nextTargetVoltage(this.guidedPoints, this.stepConductor());
            if (target === null) return { code: 'SERIES_COMPLETE', conductor: this.conductor };
            if (!matchesVoltage(this.voltageSupplyV, target))
                return { code: 'WRONG_VOLTAGE', targetVoltageV: target };
        }
        return null;
    }

    public setVoltageSupply(v: number): OhmsActionResult {
        const pending = this.blockedByPending();
        if (pending) return pending;
        if (!Number.isFinite(v)) return this.refuse({ code: 'RECORD_INVALID_READING' });
        const clamped = Math.max(0, Math.min(12, v));
        this.voltageSupplyV = Number(clamped.toFixed(2));
        return this.accept();
    }

    /** UC03.2.2 alternative flow 2: change the conductor only with K open and the source safe. */
    public setConductor(conductor: ConductorId): OhmsActionResult {
        if (this.conductor === conductor) return OK;
        const pending = this.blockedByPending();
        if (pending) return pending;
        if (this.switchClosed) return this.refuse({ code: 'SWITCH_MUST_BE_OPEN' });
        if (this.isGuided) {
            if (!matchesVoltage(this.voltageSupplyV, 0))
                return this.refuse({ code: 'SOURCE_MUST_BE_ZERO' });
            const required = this.stepConductor();
            if (conductor !== required)
                return this.refuse({ code: 'CONDUCTOR_LOCKED', conductor: required });
        }
        this.conductor = conductor;
        return this.accept();
    }

    public toggleSwitch(): OhmsActionResult {
        return this.setSwitch(!this.switchClosed);
    }

    /** Closing is allowed only for a validated circuit (and, in Guided, a measuring step). */
    public setSwitch(closed: boolean): OhmsActionResult {
        if (this.switchClosed === closed) return OK;
        const pending = this.blockedByPending();
        if (pending) return pending;
        if (closed) {
            const readiness = this.readiness();
            if (!readiness.ready)
                return this.refuse({ code: 'CIRCUIT_NOT_READY', issue: readiness.issue });
            if (this.isGuided && ![2, 3, 5].includes(this.guidedStep)) {
                const stepState = {
                    conductor: this.conductor,
                    switchClosed: this.switchClosed,
                    voltageSupplyV: this.voltageSupplyV,
                    readiness,
                    guidedPoints: this.guidedPoints,
                };
                return this.refuse({
                    code: 'SWITCH_NOT_IN_THIS_STEP',
                    requirement: pendingRequirement(this.guidedStep, stepState),
                });
            }
        }
        this.switchClosed = closed;
        return this.accept();
    }

    public toggleRealisticMeters(): void {
        if (this.pendingPoint) {
            this.refuse({ code: 'PENDING_READING' });
            return;
        }
        this.realisticMeters = !this.realisticMeters;
        this.notify();
    }

    private canRewire(): OhmsActionResult | null {
        const pending = this.blockedByPending();
        if (pending) return pending;
        return this.switchClosed ? this.refuse({ code: 'SWITCH_MUST_BE_OPEN' }) : null;
    }

    public addWire(from: PortId, to: PortId, color: WireColor = 'blue'): boolean {
        if (from === to) return false;
        if (this.canRewire()) return false;
        const exists = this.wires.some(
            (w) => (w.from === from && w.to === to) || (w.from === to && w.to === from),
        );
        if (exists) return false;

        const id = `wire_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        this.wires.push({ id, from, to, color });
        this.accept();
        return true;
    }

    public removeWire(wireId: string): OhmsActionResult {
        const refused = this.canRewire();
        if (refused) return refused;
        this.wires = this.wires.filter((w) => w.id !== wireId);
        return this.accept();
    }

    public clearWires(): OhmsActionResult {
        const refused = this.canRewire();
        if (refused) return refused;
        this.wires = [];
        return this.accept();
    }

    public autoWire(): OhmsActionResult {
        const refused = this.canRewire();
        if (refused) return refused;
        this.wires = getStandardValidWires();
        return this.accept();
    }

    /** Move to the next Guided step only when the current one is complete. */
    public advanceStep(): OhmsActionResult {
        if (!this.isGuided || this.guidedStep >= GUIDED_STEP_COUNT) return OK;
        const pending = this.blockedByPending();
        if (pending) return pending;
        const snap = this.getSnapshot();
        if (!snap.stepCompleted)
            return this.refuse({ code: 'STEP_INCOMPLETE', requirement: snap.stepRequirement });
        this.guidedStep += 1;
        return this.accept();
    }

    /**
     * Record: freeze the live meter readings as a provisional row (UC03.2.2
     * step 6). The row joins the series only after `confirmPendingPoint`.
     * Returns null when refused.
     */
    public recordCurrentPoint(): OhmsLawTrialPoint | null {
        const snap = this.getSnapshot();
        if (snap.recordBlock) {
            this.refuse(snap.recordBlock);
            return null;
        }
        const a = snap.analysis;
        const activeList = this.isGuided ? this.guidedPoints : this.openPoints;
        const point: OhmsLawTrialPoint = Object.freeze({
            trialIndex: activeList.length + 1,
            mode: this.mode,
            conductor: this.conductor,
            targetVoltageV: this.voltageSupplyV,
            measuredVoltageV: a.voltageV,
            measuredCurrentMA: a.currentMA,
            measuredCurrentA: a.currentA,
            calculatedResistanceOhm: a.currentA > 0 ? a.voltageV / a.currentA : null,
            realisticMeters: this.realisticMeters,
            timestamp: Date.now(),
        });
        this.pendingPoint = point;
        this.accept();
        return point;
    }

    /** Confirm: the provisional row becomes an immutable recorded snapshot. */
    public confirmPendingPoint(): OhmsActionResult {
        const point = this.pendingPoint;
        if (!point) return this.refuse({ code: 'NOTHING_PENDING' });
        if (this.isGuided && this.guidedLocked) return this.refuse({ code: 'ALREADY_ASSESSED' });
        if (this.isGuided) this.guidedPoints.push(point);
        else this.openPoints.push(point);
        this.pendingPoint = null;
        return this.accept();
    }

    /**
     * Measure again (Reset Trial): discard only the provisional row. Confirmed
     * rows are never touched; removing them requires Restart with confirmation.
     */
    public discardPendingPoint(): OhmsActionResult {
        if (!this.pendingPoint) return this.refuse({ code: 'NOTHING_PENDING' });
        this.pendingPoint = null;
        return this.accept();
    }

    /** Freeze Guided measurements once the assessment has passed. */
    public lockGuided(): void {
        this.guidedLocked = true;
        this.notify();
    }

    public dismissNotice(): void {
        if (!this.notice) return;
        this.notice = null;
        this.notify();
    }

    public clearRecordedPoints(): void {
        this.pendingPoint = null;
        if (this.isGuided) {
            this.guidedPoints = [];
        } else {
            this.openPoints = [];
        }
        this.notify();
    }

    /**
     * Guided: restart the whole attempt (step 1, unwired bench, no rows).
     * Open Lab: return the bench to the standard circuit and clear Open Lab rows.
     * The caller must confirm with the user before discarding recorded rows.
     */
    public resetExperiment(): void {
        this.voltageSupplyV = 0.0;
        this.switchClosed = false;
        this.conductor = 'X';
        this.notice = null;
        this.pendingPoint = null;
        if (this.isGuided) {
            this.wires = [];
            this.guidedPoints = [];
            this.guidedStep = 1;
            this.guidedLocked = false;
        } else {
            this.wires = getStandardValidWires();
            this.openPoints = [];
        }
        this.notify();
    }

    /** Confirmed state to keep in the browser session. */
    public toPersisted(): OhmsLawPersistedBench {
        return {
            conductor: this.conductor,
            wires: this.wires.map((w) => ({ ...w })),
            realisticMeters: this.realisticMeters,
            guidedPoints: [...this.guidedPoints],
            openPoints: [...this.openPoints],
            guidedStep: this.guidedStep,
            guidedLocked: this.guidedLocked,
        };
    }

    /**
     * Restore confirmed rows after a page reload. The bench comes back in a
     * safe state (switch open, source at 0 V, no provisional row). The Guided
     * step is clamped so it can never run ahead of the recorded series.
     */
    public restore(state: OhmsLawPersistedBench): void {
        const freeze = (p: OhmsLawTrialPoint) => Object.freeze({ ...p });
        this.guidedPoints = state.guidedPoints.map(freeze);
        this.openPoints = state.openPoints.map(freeze);
        this.conductor = state.conductor;
        this.wires = state.wires.map((w) => ({ ...w }));
        this.realisticMeters = state.realisticMeters;
        this.guidedLocked = state.guidedLocked;
        this.switchClosed = false;
        this.voltageSupplyV = 0;
        this.pendingPoint = null;
        this.notice = null;
        const xDone = seriesPoints(this.guidedPoints, 'X').length >= POINTS_PER_SERIES;
        const yDone = seriesPoints(this.guidedPoints, 'Y').length >= POINTS_PER_SERIES;
        const maxStep = yDone ? GUIDED_STEP_COUNT : xDone ? 5 : 3;
        const requested = Math.trunc(state.guidedStep);
        this.guidedStep = Math.max(
            1,
            Math.min(maxStep, Number.isFinite(requested) ? requested : 1),
        );
        if (this.mode === 'open' && this.wires.length === 0) this.wires = getStandardValidWires();
        this.notify();
    }

    /** Number of points still required in a Guided series. */
    public static remainingInSeries(
        points: readonly OhmsLawTrialPoint[],
        conductor: ConductorId,
    ): number {
        return Math.max(0, POINTS_PER_SERIES - seriesPoints(points, conductor).length);
    }
}
