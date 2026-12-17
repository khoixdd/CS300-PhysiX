import {
    getStandardValidWires,
    matchesVoltage,
    OHMS_LAW_STEPS,
    type OhmsLawSnapshot,
    type PortId,
} from '@/experiments/ohms-law';

import { terminalName } from './ohmsLawCopy';

const standard = getStandardValidWires();

export function missingSampleWires({ wires }: Pick<OhmsLawSnapshot, 'wires'>) {
    return standard.filter(
        (pair) =>
            !wires.some(
                (w) =>
                    (w.from === pair.from && w.to === pair.to) ||
                    (w.from === pair.to && w.to === pair.from),
            ),
    );
}

// Only suggest the sample route while the student's existing wires follow it.
// Alternative circuits are evaluated by the solver and its fault descriptions.
export function remainingConnections({ wires }: OhmsLawSnapshot) {
    const remaining = missingSampleWires({ wires });
    return remaining.length + wires.length === standard.length ? remaining : [];
}

export function nextTerminal(
    remaining: ReturnType<typeof remainingConnections>,
    active: PortId | null,
    vi: boolean,
) {
    const pair = active
        ? remaining.find((w) => w.from === active || w.to === active)
        : remaining[0];
    if (!pair)
        return active
            ? { port: active, text: vi ? 'Bấm lại để bỏ chọn' : 'Select again to deselect' }
            : null;
    const port = active === pair.from ? pair.to : pair.from;
    const label = terminalName(port, vi);
    return { port, text: vi ? 'Bấm ' + label : 'Select ' + label };
}

export function guidedCue(s: OhmsLawSnapshot, vi: boolean) {
    const hint = (target: string, en: string, vn: string) => ({ target, text: vi ? vn : en });
    if (s.guidedLocked) return null;
    if (s.provisionalPoint) return hint('confirm', 'Confirm the reading', 'Xác nhận số đo');
    if (s.stepCompleted)
        return s.guidedStep === OHMS_LAW_STEPS.length
            ? hint('results', 'View results', 'Xem kết quả')
            : hint('next', 'Next step', 'Bấm Tiếp theo');
    const conductor = OHMS_LAW_STEPS[s.guidedStep - 1].targetConductor;
    const change = s.conductor !== conductor;
    const open = change || !s.readiness.ready || s.stepRequirement === 'OPEN_SWITCH';
    if (open && s.switchClosed) return hint('switch', 'Open switch K', 'Ngắt khóa K');
    const voltage = (v: number) =>
        hint('voltage', 'Set the source to ' + v + ' V', 'Đặt nguồn ' + v + ' V');
    if ((open || s.stepRequirement === 'SOURCE_TO_ZERO') && !matchesVoltage(s.voltageSupplyV, 0))
        return voltage(0);
    if (change)
        return hint(
            'conductor',
            'Switch to conductor ' + conductor,
            'Đổi sang vật dẫn ' + conductor,
        );
    if (!s.readiness.ready)
        return hint(
            'wire',
            'Select two terminals to connect them.',
            'Bấm lần lượt hai chốt để nối dây.',
        );
    if (!s.switchClosed) return hint('switch', 'Close switch K', 'Đóng khóa K');
    if (s.nextTargetVoltageV !== null && !matchesVoltage(s.voltageSupplyV, s.nextTargetVoltageV))
        return voltage(s.nextTargetVoltageV);
    if (!s.recordBlock) return hint('record', 'Record the reading', 'Bấm Ghi số liệu');
    return null;
}
