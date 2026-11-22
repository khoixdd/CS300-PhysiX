/**
 * Ohm's Law — typed fault definitions and pedagogical feedback.
 */

import type { CircuitFaultCode } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

export interface FaultDescription {
    readonly code: CircuitFaultCode;
    readonly titleEn: string;
    readonly titleVi: string;
    readonly descriptionEn: string;
    readonly descriptionVi: string;
    readonly remediationEn: string;
    readonly remediationVi: string;
    readonly severity: 'danger' | 'warning' | 'info' | 'success';
}

export const FAULT_DESCRIPTIONS: Record<CircuitFaultCode, FaultDescription> = {
    NONE: {
        code: 'NONE',
        titleEn: 'Circuit Operational',
        titleVi: 'Mạch điện hoạt động tốt',
        descriptionEn: 'The circuit is closed with valid series and parallel connections.',
        descriptionVi: 'Mạch điện kín với các cách mắc nối tiếp và song song hoàn toàn chính xác.',
        remediationEn: 'You can now take measurements or adjust the voltage supply.',
        remediationVi: 'Bạn có thể ghi nhận số liệu hoặc điều chỉnh điện áp nguồn.',
        severity: 'success',
    },
    SWITCH_OPEN: {
        code: 'SWITCH_OPEN',
        titleEn: 'Switch Open (Open Circuit)',
        titleVi: 'Khóa K đang mở (Hở mạch)',
        descriptionEn:
            'The switch is open, breaking the circuit loop. Current cannot flow (I = 0 mA).',
        descriptionVi:
            'Khóa K đang mở làm ngắt mạch điện. Dòng điện không thể chạy qua (I = 0 mA).',
        remediationEn: 'Click the knife switch to close it when you are ready to measure.',
        remediationVi: 'Bấm vào cần gạt khóa K để đóng mạch khi bạn đã sẵn sàng đo.',
        severity: 'info',
    },
    OPEN_CIRCUIT: {
        code: 'OPEN_CIRCUIT',
        titleEn: 'Open Circuit',
        titleVi: 'Mạch điện hở',
        descriptionEn: 'The circuit is disconnected. Current cannot flow (I = 0 mA).',
        descriptionVi: 'Mạch điện bị ngắt quãng. Dòng điện không thể chạy qua (I = 0 mA).',
        remediationEn: 'Ensure all wires are connected to complete the loop.',
        remediationVi: 'Đảm bảo các dây dẫn đã được nối kín mạch.',
        severity: 'info',
    },
    SHORT_CIRCUIT: {
        code: 'SHORT_CIRCUIT',
        titleEn: 'Short Circuit Detected!',
        titleVi: 'Nguy hiểm: Đoản mạch!',
        descriptionEn:
            'Supply terminals are connected with near-zero resistance, which would cause dangerous heating and damage equipment.',
        descriptionVi:
            'Hai cực nguồn điện bị nối tắt với điện trở gần bằng 0, dòng điện tăng vọt có thể gây cháy hỏng thiết bị.',
        remediationEn:
            'Emergency breaker tripped. Disconnect direct wire and ensure resistor is in series.',
        remediationVi:
            'Cầu chì bảo vệ đã ngắt. Hãy tháo dây nối tắt và mắc điện trở vào mạch chính.',
        severity: 'danger',
    },
    AMMETER_PARALLEL: {
        code: 'AMMETER_PARALLEL',
        titleEn: 'Ammeter in Parallel (Miswiring)',
        titleVi: 'Lỗi: Mắc ampe kế song song',
        descriptionEn:
            'Ammeters have near-zero internal resistance. Connecting in parallel shorts out the component.',
        descriptionVi:
            'Ampe kế có điện trở rất nhỏ (0.05 Ω). Mắc song song sẽ làm dòng điện bỏ qua vật dẫn.',
        remediationEn:
            'Move the ammeter so it is connected in series with the main circuit branch.',
        remediationVi: 'Hãy tháo ampe kế và mắc nối tiếp trên dây dẫn của mạch chính.',
        severity: 'danger',
    },
    VOLTMETER_SERIES: {
        code: 'VOLTMETER_SERIES',
        titleEn: 'Voltmeter in Series (Miswiring)',
        titleVi: 'Lỗi: Mắc vôn kế nối tiếp',
        descriptionEn:
            'Voltmeters have high resistance (~10 MΩ). In series, it blocks almost all current from reaching the resistor.',
        descriptionVi:
            'Vôn kế có điện trở cực lớn (~10 MΩ). Mắc nối tiếp sẽ chặn hầu hết dòng điện trong mạch.',
        remediationEn:
            'Connect the voltmeter in parallel across the two terminals of the resistor.',
        remediationVi: 'Hãy mắc vôn kế song song vào hai đầu của vật dẫn cần đo.',
        severity: 'warning',
    },
    REVERSED_POLARITY: {
        code: 'REVERSED_POLARITY',
        titleEn: 'Reversed Meter Polarity',
        titleVi: 'Cảnh báo: Đảo ngược cực đo',
        descriptionEn:
            'The meter terminals are inverted relative to current flow. Red terminal (+) must connect to positive potential.',
        descriptionVi:
            'Các cực đo đang bị mắc ngược chiều dòng điện. Chốt dương (+) màu đỏ phải hướng về cực dương của nguồn.',
        remediationEn:
            'Swap the meter connection wires so the needle deflects in the positive direction.',
        remediationVi: 'Đổi chỗ hai đầu dây cắm để kim đo quay theo chiều dương thuận.',
        severity: 'warning',
    },
    INCOMPLETE_WIRING: {
        code: 'INCOMPLETE_WIRING',
        titleEn: 'Incomplete Circuit',
        titleVi: 'Mạch điện chưa hoàn chỉnh',
        descriptionEn: 'One or more required circuit components are not connected.',
        descriptionVi: 'Một hoặc nhiều thiết bị bắt buộc trong mạch chưa được nối dây.',
        remediationEn:
            'Follow the wiring diagram to connect power supply, switch, ammeter, resistor, and voltmeter.',
        remediationVi: 'Hãy nhìn sơ đồ mạch để nối nguồn, công tắc, ampe kế, vật dẫn và vôn kế.',
        severity: 'info',
    },
};
