/**
 * Ohm's Law Experiment Class & State Management.
 *
 * Implements the authoritative domain logic for the Ohm's Law experiment.
 * Coordinates parameter configuration, circuit wiring, switch operations,
 * solver evaluation, and experimental trial data snapshot preservation.
 */

import {
    type CircuitAnalysisResult,
    type CircuitWire,
    type ConductorId,
    getStandardValidWires,
    type PortId,
    solveOhmsLawCircuit,
    type WireColor,
} from '@/simulation-core/solvers/electrical/ohmsLawSolver';

import { type OhmsLawTrialPoint } from './ohmsLawGuidedSteps';

export type OhmsLawMode = 'guided' | 'open';

export interface OhmsLawSnapshot {
    readonly mode: OhmsLawMode;
    readonly voltageSupplyV: number;
    readonly conductor: ConductorId;
    readonly switchClosed: boolean;
    readonly wires: readonly CircuitWire[];
    readonly realisticMeters: boolean;
    readonly analysis: CircuitAnalysisResult;
    readonly recordedPoints: readonly OhmsLawTrialPoint[];
    readonly guidedPoints: readonly OhmsLawTrialPoint[];
    readonly openPoints: readonly OhmsLawTrialPoint[];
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
    private listeners = new Set<(snapshot: OhmsLawSnapshot) => void>();

    constructor(initialConductor: ConductorId = 'X', initialMode: OhmsLawMode = 'guided') {
        this.conductor = initialConductor;
        this.mode = initialMode;
        // Default to standard valid wiring so users can immediately experiment or rewire
        this.wires = getStandardValidWires();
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

    public setMode(mode: OhmsLawMode): void {
        if (this.mode === mode) return;
        this.mode = mode;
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

        const activePoints = this.mode === 'guided' ? this.guidedPoints : this.openPoints;

        return {
            mode: this.mode,
            voltageSupplyV: this.voltageSupplyV,
            conductor: this.conductor,
            switchClosed: this.switchClosed,
            wires: [...this.wires],
            realisticMeters: this.realisticMeters,
            analysis,
            recordedPoints: [...activePoints],
            guidedPoints: [...this.guidedPoints],
            openPoints: [...this.openPoints],
        };
    }

    public setVoltageSupply(v: number): void {
        const clamped = Math.max(0, Math.min(12, v));
        this.voltageSupplyV = Number(clamped.toFixed(2));
        this.notify();
    }

    public setConductor(conductor: ConductorId): void {
        if (this.conductor === conductor) return;
        this.conductor = conductor;
        this.notify();
    }

    public toggleSwitch(): void {
        this.switchClosed = !this.switchClosed;
        this.notify();
    }

    public setSwitch(closed: boolean): void {
        if (this.switchClosed === closed) return;
        this.switchClosed = closed;
        this.notify();
    }

    public toggleRealisticMeters(): void {
        this.realisticMeters = !this.realisticMeters;
        this.notify();
    }

    public addWire(from: PortId, to: PortId, color: WireColor = 'blue'): boolean {
        if (from === to) return false;
        // Avoid duplicate wire
        const exists = this.wires.some(
            (w) => (w.from === from && w.to === to) || (w.from === to && w.to === from),
        );
        if (exists) return false;

        const id = `wire_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        this.wires.push({ id, from, to, color });
        this.notify();
        return true;
    }

    public removeWire(wireId: string): void {
        this.wires = this.wires.filter((w) => w.id !== wireId);
        this.notify();
    }

    public clearWires(): void {
        this.wires = [];
        this.notify();
    }

    public autoWire(): void {
        this.wires = getStandardValidWires();
        this.notify();
    }

    public recordCurrentPoint(): OhmsLawTrialPoint | null {
        const snap = this.getSnapshot();
        const a = snap.analysis;
        if (!a.isValid || a.isShortCircuit || a.currentA <= 0) {
            return null;
        }

        const activeList = this.mode === 'guided' ? this.guidedPoints : this.openPoints;

        const point: OhmsLawTrialPoint = {
            trialIndex: activeList.length + 1,
            conductor: this.conductor,
            targetVoltageV: this.voltageSupplyV,
            measuredVoltageV: a.voltageV,
            measuredCurrentMA: a.currentMA,
            measuredCurrentA: a.currentA,
            calculatedResistanceOhm: Number((a.voltageV / a.currentA).toFixed(2)),
            timestamp: Date.now(),
        };

        activeList.push(point);
        this.notify();
        return point;
    }

    public clearRecordedPoints(): void {
        if (this.mode === 'guided') {
            this.guidedPoints = [];
        } else {
            this.openPoints = [];
        }
        this.notify();
    }

    public resetExperiment(): void {
        this.voltageSupplyV = 0.0;
        this.switchClosed = false;
        this.conductor = 'X';
        this.autoWire();
        this.clearRecordedPoints();
        this.notify();
    }
}
