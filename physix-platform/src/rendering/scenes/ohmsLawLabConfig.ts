import type { PortId } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

export const OHMS_PORT_POSITIONS: Record<PortId, [number, number, number]> = {
    ps_pos: [-1.08, 1.15, -0.28],
    ps_neg: [-1.32, 1.15, -0.28],
    sw_in: [-0.85, 1.04, 0.22],
    sw_out: [-0.55, 1.04, 0.22],
    res_in: [-0.25, 1.04, 0.0],
    res_out: [0.25, 1.04, 0.0],
    amm_pos: [0.65, 1.12, 0.35],
    amm_neg: [0.85, 1.12, 0.35],
    volt_pos: [0.65, 1.12, -0.25],
    volt_neg: [0.85, 1.12, -0.25],
};
