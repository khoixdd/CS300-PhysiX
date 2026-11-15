/** Library-only entries transcribed from PA3 UC v2.3, UC03.3–UC03.17.
 * Missing textbook grade/lesson and duration metadata is intentionally unset.
 * These entries do not register a solver, workspace or introduction route.
 */
export type ExperimentArtworkKind =
    | 'uncertainty'
    | 'speed'
    | 'free-fall'
    | 'forces'
    | 'collision'
    | 'resonance'
    | 'battery'
    | 'heat-capacity'
    | 'fusion'
    | 'vaporization'
    | 'boyle'
    | 'charles'
    | 'magnetic-force'
    | 'induction';

export const PLANNED_EXPERIMENTS = [
    {
        id: 'measurement-uncertainty',
        useCaseId: 'UC03.3',
        title: 'Measurement Uncertainty',
        category: 'Measurement',
        artwork: 'uncertainty',
        description:
            'Repeat distance and travel-time measurements with a toy car; compare average speed and measurement uncertainty.',
    },
    {
        id: 'average-instantaneous-speed',
        useCaseId: 'UC03.4',
        title: 'Average and Instantaneous Speed',
        category: 'Mechanics',
        artwork: 'speed',
        description:
            'Use two photogates and the ball diameter to distinguish average speed from approximate instantaneous speed.',
    },
    {
        id: 'free-fall-acceleration',
        useCaseId: 'UC03.5',
        title: 'Free Fall Acceleration',
        category: 'Mechanics',
        artwork: 'free-fall',
        description:
            'Release a body from rest, measure its fall time at different heights, and investigate free-fall acceleration.',
    },
    {
        id: 'resultant-of-forces',
        useCaseId: 'UC03.6',
        title: 'Resultant of Forces',
        category: 'Mechanics',
        artwork: 'forces',
        description:
            'Explore the resultant of concurrent forces and of two parallel forces acting in the same direction.',
    },
    {
        id: 'momentum-in-collisions',
        useCaseId: 'UC03.7',
        title: 'Momentum in Collisions',
        category: 'Mechanics',
        artwork: 'collision',
        description:
            'Measure signed cart velocities before and after a collision, then compare the total momentum.',
    },
    {
        id: 'speed-of-sound-resonance',
        useCaseId: 'UC03.9',
        title: 'Speed of Sound by Resonance',
        category: 'Waves',
        artwork: 'resonance',
        description:
            'Find adjacent resonant air-column lengths at a known frequency to estimate the speed of sound.',
    },
    {
        id: 'battery-emf-internal-resistance',
        useCaseId: 'UC03.10',
        title: 'Battery EMF and Internal Resistance',
        category: 'Electricity',
        artwork: 'battery',
        description:
            'Compare old and new cells using terminal voltage–current graphs to estimate EMF and internal resistance.',
    },
    {
        id: 'specific-heat-capacity-water',
        useCaseId: 'UC03.11',
        title: 'Specific Heat Capacity of Water',
        category: 'Thermodynamics',
        artwork: 'heat-capacity',
        description:
            'Heat a measured mass of water electrically and use its temperature change to estimate specific heat capacity.',
    },
    {
        id: 'latent-heat-fusion-ice',
        useCaseId: 'UC03.12',
        title: 'Specific Latent Heat of Fusion of Ice',
        category: 'Thermodynamics',
        artwork: 'fusion',
        description:
            'Identify the melting interval of ice and estimate the energy required per unit mass for fusion.',
    },
    {
        id: 'latent-heat-vaporization-water',
        useCaseId: 'UC03.13',
        title: 'Specific Latent Heat of Vaporization of Water',
        category: 'Thermodynamics',
        artwork: 'vaporization',
        description:
            'Measure mass loss during steady boiling and relate it to electrical energy supplied to the water.',
    },
    {
        id: 'boyle-law',
        useCaseId: 'UC03.14',
        title: 'Boyle Law',
        category: 'Thermodynamics',
        artwork: 'boyle',
        description:
            'Change a fixed gas volume with a piston and investigate pressure–volume dependence at constant temperature.',
    },
    {
        id: 'charles-law',
        useCaseId: 'UC03.15',
        title: 'Charles Law',
        category: 'Thermodynamics',
        artwork: 'charles',
        description:
            'Compare gas volume in water baths at different temperatures while keeping pressure approximately constant.',
    },
    {
        id: 'magnetic-flux-density-force',
        useCaseId: 'UC03.16',
        title: 'Magnetic Flux Density from Force',
        category: 'Magnetism',
        artwork: 'magnetic-force',
        description:
            'Measure the force on a current-carrying conductor in a magnetic field to infer magnetic flux density.',
    },
    {
        id: 'electromagnetic-induction',
        useCaseId: 'UC03.17',
        title: 'Electromagnetic Induction',
        category: 'Magnetism',
        artwork: 'induction',
        description:
            'Move a magnet through a coil or switch an electromagnet and observe the direction of the induced current.',
    },
] as const satisfies readonly {
    id: string;
    useCaseId: string;
    title: string;
    category: string;
    artwork: ExperimentArtworkKind;
    description: string;
}[];

export const LIBRARY_ONLY_EXPERIMENTS = PLANNED_EXPERIMENTS.map((entry) => ({
    ...entry,
    available: false as const,
    introductionAvailable: false as const,
    duration: null,
}));
