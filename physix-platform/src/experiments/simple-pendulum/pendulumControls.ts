/**
 * Control availability for the Guided/Open Simple Pendulum workspace.
 *
 * Mirrors the "States and Control Availability" table in the PA3 UI Design
 * document (Section 6.3) and UC03.1.2 alternative flows 2–3: from Run until
 * Stop timer the measuring interval is locked and only the stopwatch works.
 * Pause/Resume is deliberately not provided in any state.
 *
 * Reasons are English source copy; the UI localizes them like any other text.
 */
import type { TrialPhase } from './pendulumGuidedSteps';

export type PendulumControl =
    'run' | 'startTimer' | 'stopTimer' | 'retry' | 'confirm' | 'workspace';

export interface ControlState {
    readonly enabled: boolean;
    /** Why the control is disabled; null when it is enabled. */
    readonly reason: string | null;
}

export const CONTROL_REASONS = {
    settingsMismatch: 'Set the required length and mass for this trial before Run.',
    invalidDraft: 'Enter a valid length and mass before Run.',
    beforeRelease: 'Release the bob first. The stopwatch starts only after release.',
    timerNotRunning: 'The stopwatch is not running yet.',
    timerRunning: 'The stopwatch is already running. Stop it at the 10th full oscillation.',
    noReading: 'There is no reading to discard yet.',
    needsReading: 'Stop the stopwatch with a reading greater than zero first.',
    measuring: 'Measurement in progress. Only the stopwatch is available until you stop.',
    frozen: 'The bob and stopwatch are frozen. Retry trial or confirm this reading.',
    recover: 'Retry trial to recover from this error.',
    noPause:
        'Pause and Resume are not available: pausing would interrupt the measured interval. Stop the timer, then select Retry trial if you lost count.',
} as const;

const on: ControlState = { enabled: true, reason: null };
const off = (reason: string): ControlState => ({ enabled: false, reason });

/** True from Run until Stop timer (states 3–5 of the table). */
export function isMeasurementLocked(phase: TrialPhase): boolean {
    return phase === 'armed' || phase === 'released' || phase === 'timing';
}

export function getPendulumControls(
    phase: TrialPhase,
    context: {
        /** Guided: length and mass match the active trial. Open Lab: always true. */
        readonly settingsMatch: boolean;
        /** Both numeric fields hold the committed, valid values. */
        readonly draftValid: boolean;
        /** Current stopwatch reading in seconds. */
        readonly readingS: number;
    },
): Readonly<Record<PendulumControl, ControlState>> {
    const R = CONTROL_REASONS;
    switch (phase) {
        case 'setup':
            return {
                run: !context.draftValid
                    ? off(R.invalidDraft)
                    : !context.settingsMatch
                      ? off(R.settingsMismatch)
                      : on,
                startTimer: off(R.beforeRelease),
                stopTimer: off(R.timerNotRunning),
                retry: off(R.noReading),
                confirm: off(R.needsReading),
                workspace: on,
            };
        case 'armed':
            return {
                run: off(R.measuring),
                startTimer: off(R.beforeRelease),
                stopTimer: off(R.timerNotRunning),
                retry: off(R.measuring),
                confirm: off(R.measuring),
                workspace: off(R.measuring),
            };
        case 'released':
            return {
                run: off(R.measuring),
                startTimer: on,
                stopTimer: off(R.timerNotRunning),
                retry: off(R.measuring),
                confirm: off(R.measuring),
                workspace: off(R.measuring),
            };
        case 'timing':
            return {
                run: off(R.measuring),
                startTimer: off(R.timerRunning),
                stopTimer: on,
                retry: off(R.measuring),
                confirm: off(R.measuring),
                workspace: off(R.measuring),
            };
        case 'provisional':
            return {
                run: off(R.frozen),
                startTimer: off(R.frozen),
                stopTimer: off(R.frozen),
                retry: on,
                confirm: context.readingS > 0 ? on : off(R.needsReading),
                workspace: on,
            };
        case 'error':
            return {
                run: off(R.recover),
                startTimer: off(R.recover),
                stopTimer: off(R.recover),
                retry: on,
                confirm: off(R.recover),
                workspace: on,
            };
    }
}
