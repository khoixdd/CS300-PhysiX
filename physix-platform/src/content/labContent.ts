import { LIBRARY_ONLY_EXPERIMENTS } from './plannedExperiments';

/** Stable IDs and English source keys; the visible UI defaults to Vietnamese. */
export const UI = {
    brand: 'PhysiX',
    library: 'Experiment library',
    help: 'Lab guide',
    back: 'Back to library',
    guided: 'Guided Lab',
    open: 'Open Lab',
    start: 'Start Guided',
    comingSoon: 'Coming soon',
    available: 'Available',
    run: 'Run',
    retry: 'Retry trial',
    next: 'Next trial',
    confirm: 'Confirm measurements',
    timerStart: 'Start timer',
    timerStop: 'Stop timer',
    results: 'View results',
    assistant: 'Lab assistant',
    restart: 'Restart experiment',
    exit: 'Exit experiment',
    export: 'Export report',
    download: 'Download PDF',
    cancel: 'Cancel',
    lockedReason: 'Complete this Guided experiment successfully to unlock Open Lab.',
    measurementLock: 'Measurement in progress. Only the stopwatch is available until you stop.',
    armedLock: 'Release preparation is armed. Only the bob can be adjusted.',
    localSession: 'This session only',
} as const;

export const CATALOG = [
    {
        id: 'simple-pendulum',
        useCaseId: 'UC03.1',
        introductionAvailable: true,
        title: 'Simple Pendulum',
        category: 'Mechanics',
        grade: 11,
        chapter: 'Oscillations',
        duration: '25–35 min',
        available: true,
        description:
            'Release, observe and measure. Explore how length, mass and initial angle affect the period.',
        apparatus: ['Support stand', 'String & bob', 'Ruler', 'Stopwatch'],
        objectives: [
            'Investigate three variables through six controlled trials.',
            'Time ten complete oscillations with a manual stopwatch.',
            'Compare your measurements and evaluate the small-angle model.',
        ],
        formula: 'T = 2π√(l/g)',
    },
    {
        id: 'ohms-law',
        useCaseId: 'UC03.2',
        introductionAvailable: true,
        title: 'Ohm’s Law',
        category: 'Electricity',
        grade: 11,
        chapter: 'Electric circuits',
        duration: '25–35 min',
        available: true,
        description:
            'Connect a circuit, measure voltage and current, and compare the behavior of conductors X and Y.',
        apparatus: ['DC power supply', 'Conductors X / Y', 'Ammeter', 'Voltmeter'],
        objectives: [
            'Identify series and parallel meter connections.',
            'Record voltage–current pairs for conductors X and Y.',
            'Compare I–U graphs and the resistance model.',
        ],
        formula: 'I = U/R',
    },
    {
        id: 'sound-frequency',
        useCaseId: 'UC03.8',
        introductionAvailable: true,
        title: 'Sound Frequency',
        category: 'Waves',
        grade: 11,
        chapter: 'Waves',
        duration: '20–30 min',
        available: false,
        description:
            'Observe a tuning fork waveform and use its measured period to determine the sound frequency.',
        apparatus: ['Tuning fork', 'Microphone', 'Oscilloscope'],
        objectives: [
            'Read a calibrated waveform.',
            'Measure the duration of a complete cycle.',
            'Determine the corresponding frequency.',
        ],
        formula: 'f = 1/T',
    },
    ...LIBRARY_ONLY_EXPERIMENTS,
] as const;
export const EXPERIMENT_CATEGORIES = [
    'All experiments',
    'Measurement',
    'Mechanics',
    'Waves',
    'Electricity',
    'Thermodynamics',
    'Magnetism',
] as const;
export type CatalogExperiment = (typeof CATALOG)[number];

export const PHASE_COPY = {
    setup: {
        title: 'Set up your trial',
        instruction:
            'Match the required length and mass, then select Run. Measure length from the suspension point to the centre of the bob.',
        guide: {
            steps: [
                'Read this trial’s targets: string length l and bob mass m.',
                'Set l and m with the sliders, or type an exact value and press Enter or Tab to apply it.',
                'When both targets show a tick, select Run.',
            ],
            where: 'Trial conditions in the right-hand panel; Run in the bar under the 3D view.',
            expect: 'Run becomes available only when both values match this trial’s targets. The bob then waits for you to set the release angle.',
            mistakes: [
                'Measuring l to the top of the bob: the string length runs from the suspension point to the centre of the bob.',
                'Typing a value without pressing Enter or Tab: the previous value is kept until you leave the box.',
            ],
        },
    },
    armed: {
        title: 'Prepare and release',
        instruction:
            'Hold the bob, drag it to the requested angle and release. The motion starts on release; the stopwatch does not.',
        guide: {
            steps: [
                'Drag the bob sideways in the 3D view, or focus the angle control in this panel and use ← / →.',
                'Stop at the requested release angle; the θ label shows the current angle.',
                'Let go of the mouse button (or press Enter) to release the bob.',
            ],
            where: 'The bob in the 3D view, or the Bob release angle control in this panel.',
            expect: 'The bob swings freely after release. The stopwatch still shows 0.00 s, because you start it yourself.',
            mistakes: [
                'Releasing outside 1°–10°: the release is refused and you can adjust the angle again.',
                'Expecting the stopwatch to start on release: it does not.',
            ],
        },
    },
    released: {
        title: 'Start your stopwatch',
        instruction:
            'Wait for the bob to pass the vertical equilibrium line from left to right. Press T at that crossing and start counting from 0.',
        guide: {
            steps: [
                'Watch the bob cross the vertical equilibrium line.',
                'When it crosses from left to right, press T (or Start timer) and count 0.',
            ],
            where: 'The T key, or Start timer in the stopwatch card on the right.',
            expect: 'The stopwatch runs and the panel asks you to count ten full oscillations.',
            mistakes: [
                'Starting on a right-to-left crossing: every later count is then half an oscillation off.',
            ],
        },
    },
    timing: {
        title: 'Observe ten oscillations',
        instruction:
            'Count 1 each time the bob returns through equilibrium from left to right. Press T on the 10th return. Do not count the right-to-left crossing.',
        guide: {
            steps: [
                'Count 1 each time the bob passes equilibrium from left to right again.',
                'Press T (or Stop timer) exactly on count 10.',
            ],
            where: 'The T key, or Stop timer in the stopwatch card.',
            expect: 'The bob and the stopwatch freeze. The measured period is the reading divided by 10.',
            mistakes: [
                'Counting crossings in both directions: each of those is only half an oscillation.',
                'Losing count: stop the timer, then select Retry trial. Confirmed trials are kept.',
            ],
        },
    },
    provisional: {
        title: 'Review your reading',
        instruction:
            'This reading is provisional. Retry to measure again, or confirm it before moving to the next trial.',
        guide: {
            steps: [
                'Check the stopwatch reading and the measured period T = t / 10.',
                'Select Next trial (Confirm measurements on trial 6) to keep it, or Retry trial to measure again.',
            ],
            where: 'The bar under the 3D view.',
            expect: 'The confirmed reading appears under Recorded trials and the next trial’s targets are shown.',
            mistakes: [
                'Worrying that Retry deletes data: it discards only this provisional reading, never confirmed trials.',
            ],
        },
    },
    error: {
        title: 'Measurement interrupted',
        instruction:
            'The current measurement could not be completed. Retry this trial; your confirmed records are preserved.',
        guide: {
            steps: ['Select Retry trial to start this trial again.'],
            where: 'The bar under the 3D view.',
            expect: 'The trial restarts from its settings; your confirmed trials are kept.',
            mistakes: ['Switching to another tab during a measurement interrupts it.'],
        },
    },
} as const;
