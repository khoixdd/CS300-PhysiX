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
        available: false,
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
    },
    armed: {
        title: 'Prepare and release',
        instruction:
            'Hold the bob, drag it to the requested angle and release. The motion starts on release; the stopwatch does not.',
    },
    released: {
        title: 'Start your stopwatch',
        instruction:
            'Wait for the bob to pass the vertical equilibrium line from left to right. Press T at that crossing and start counting from 0.',
    },
    timing: {
        title: 'Observe ten oscillations',
        instruction:
            'Count 1 each time the bob returns through equilibrium from left to right. Press T on the 10th return. Do not count the right-to-left crossing.',
    },
    provisional: {
        title: 'Review your reading',
        instruction:
            'This reading is provisional. Retry to measure again, or confirm it before moving to the next trial.',
    },
    error: {
        title: 'Measurement interrupted',
        instruction:
            'The current measurement could not be completed. Retry this trial; your confirmed records are preserved.',
    },
} as const;
