/**
 * Central experiment registry for PhysiX.
 */

export interface RegisteredExperiment {
    readonly id: string;
    readonly nameEn: string;
    readonly nameVi: string;
    readonly category: string;
    readonly path: string;
}

export const EXPERIMENT_REGISTRY: Record<string, RegisteredExperiment> = {
    'simple-pendulum': {
        id: 'simple-pendulum',
        nameEn: 'Simple Pendulum',
        nameVi: 'Con lắc đơn',
        category: 'Oscillations',
        path: '/lab/pendulum/guided',
    },
    'ohms-law': {
        id: 'ohms-law',
        nameEn: 'Ohm’s Law',
        nameVi: 'Định luật Ohm',
        category: 'Electricity',
        path: '/lab/ohms-law/guided',
    },
};
