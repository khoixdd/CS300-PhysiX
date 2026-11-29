import { describe, expect, it } from 'vitest';

import { translateText } from '../../src/content/localize';
import {
    CONTROL_REASONS,
    getPendulumControls,
    isMeasurementLocked,
    type PendulumControl,
    type TrialPhase,
} from '../../src/experiments/simple-pendulum';

/** PA3 UI Design v1.1, Section 6.3: state × control availability. */
const TABLE: [
    string,
    TrialPhase,
    { settingsMatch: boolean; draftValid: boolean; readingS: number },
    Record<PendulumControl, boolean>,
][] = [
    [
        '1. setup, mismatch',
        'setup',
        { settingsMatch: false, draftValid: true, readingS: 0 },
        {
            run: false,
            startTimer: false,
            stopTimer: false,
            retry: false,
            confirm: false,
            workspace: true,
        },
    ],
    [
        '2. setup, match',
        'setup',
        { settingsMatch: true, draftValid: true, readingS: 0 },
        {
            run: true,
            startTimer: false,
            stopTimer: false,
            retry: false,
            confirm: false,
            workspace: true,
        },
    ],
    [
        '3. release prepared',
        'armed',
        { settingsMatch: true, draftValid: true, readingS: 0 },
        {
            run: false,
            startTimer: false,
            stopTimer: false,
            retry: false,
            confirm: false,
            workspace: false,
        },
    ],
    [
        '4. moving, stopwatch at zero',
        'released',
        { settingsMatch: true, draftValid: true, readingS: 0 },
        {
            run: false,
            startTimer: true,
            stopTimer: false,
            retry: false,
            confirm: false,
            workspace: false,
        },
    ],
    [
        '5. timing (locked interval)',
        'timing',
        { settingsMatch: true, draftValid: true, readingS: 3.2 },
        {
            run: false,
            startTimer: false,
            stopTimer: true,
            retry: false,
            confirm: false,
            workspace: false,
        },
    ],
    [
        '6. provisional reading',
        'provisional',
        { settingsMatch: true, draftValid: true, readingS: 14.2 },
        {
            run: false,
            startTimer: false,
            stopTimer: false,
            retry: true,
            confirm: true,
            workspace: true,
        },
    ],
    [
        '7. simulation error',
        'error',
        { settingsMatch: true, draftValid: true, readingS: 0 },
        {
            run: false,
            startTimer: false,
            stopTimer: false,
            retry: true,
            confirm: false,
            workspace: true,
        },
    ],
];

describe('Simple Pendulum control availability (PA3 UI Design 6.3)', () => {
    it.each(TABLE)('%s', (_label, phase, context, expected) => {
        const controls = getPendulumControls(phase, context);
        for (const [control, enabled] of Object.entries(expected)) {
            const state = controls[control as PendulumControl];
            expect(state.enabled, control).toBe(enabled);
            // Every disabled control explains why; enabled ones carry no reason.
            if (enabled) expect(state.reason, control).toBeNull();
            else expect(state.reason, control).toBeTruthy();
        }
    });

    it('allows only Stop timer inside the locked measuring interval', () => {
        const controls = getPendulumControls('timing', {
            settingsMatch: true,
            draftValid: true,
            readingS: 1,
        });
        const enabled = Object.entries(controls)
            .filter(([, s]) => s.enabled)
            .map(([k]) => k);
        expect(enabled).toEqual(['stopTimer']);
        expect(controls.workspace.reason).toBe(CONTROL_REASONS.measuring);
    });

    it('locks the workspace from Run until Stop timer only', () => {
        expect(
            (['setup', 'armed', 'released', 'timing', 'provisional', 'error'] as TrialPhase[]).map(
                isMeasurementLocked,
            ),
        ).toEqual([false, true, true, true, false, false]);
    });

    it('keeps Next trial disabled for a zero reading and explains invalid input before Run', () => {
        expect(
            getPendulumControls('provisional', {
                settingsMatch: true,
                draftValid: true,
                readingS: 0,
            }).confirm,
        ).toEqual({ enabled: false, reason: CONTROL_REASONS.needsReading });
        expect(
            getPendulumControls('setup', { settingsMatch: true, draftValid: false, readingS: 0 })
                .run.reason,
        ).toBe(CONTROL_REASONS.invalidDraft);
    });

    it('has a Vietnamese translation for every reason', () => {
        for (const reason of Object.values(CONTROL_REASONS)) {
            expect(translateText(reason, 'vi'), reason).not.toBe(reason);
        }
    });
});
