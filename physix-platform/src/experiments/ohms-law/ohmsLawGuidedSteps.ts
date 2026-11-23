/**
 * Ohm's Law Guided Experiment Steps & Protocols.
 *
 * Implements the 6-step guided laboratory procedure matching
 * Grade 11 Physics (SGK Kết nối tri thức với cuộc sống, Bài 24 / UC03.2).
 */

import type { CircuitAnalysisResult } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

export interface OhmsLawTrialPoint {
    readonly trialIndex: number;
    readonly conductor: 'X' | 'Y';
    readonly targetVoltageV: number;
    readonly measuredVoltageV: number;
    readonly measuredCurrentMA: number;
    readonly measuredCurrentA: number;
    readonly calculatedResistanceOhm: number;
    readonly timestamp: number;
}

export interface OhmsLawStep {
    readonly stepIndex: number;
    readonly titleEn: string;
    readonly titleVi: string;
    readonly instructionEn: string;
    readonly instructionVi: string;
    readonly hintEn: string;
    readonly hintVi: string;
    readonly targetConductor: 'X' | 'Y';
    readonly targetVoltageV?: number;
}

export const TARGET_VOLTAGE_POINTS = [2.0, 4.0, 6.0, 8.0, 10.0] as const;

export const OHMS_LAW_STEPS: readonly OhmsLawStep[] = [
    {
        stepIndex: 1,
        titleEn: 'Step 1: Inspect Apparatus & Prepare Circuit',
        titleVi: 'Bước 1: Quan sát dụng cụ & Chuẩn bị mạch',
        instructionEn:
            'Identify the DC power supply, knife switch, ammeter, voltmeter, and Conductor X (20 Ω). Make sure the power supply is set to 0V and switch is open.',
        instructionVi:
            'Nhận diện nguồn điện DC, khóa K, ampe kế, vôn kế và Vật dẫn X (20 Ω). Đảm bảo nguồn điện để 0V và khóa K đang mở.',
        hintEn: 'Click apparatus items in the 3D scene to inspect their specifications.',
        hintVi: 'Nhấp vào các thiết bị trên bàn 3D để xem thông số kỹ thuật.',
        targetConductor: 'X',
    },
    {
        stepIndex: 2,
        titleEn: 'Step 2: Circuit Assembly for Conductor X',
        titleVi: 'Bước 2: Mắc mạch điện với Vật dẫn X',
        instructionEn:
            'Connect the power supply, switch, ammeter (in series), Conductor X, and voltmeter (in parallel). Verify that no short-circuit occurs.',
        instructionVi:
            'Nối nguồn điện, khóa K, ampe kế (mắc nối tiếp), Vật dẫn X, và vôn kế (mắc song song). Kiểm tra để không xảy ra đoản mạch.',
        hintEn: 'You can connect wires manually or click "Auto-Wire Circuit" to assemble the standard circuit.',
        hintVi: 'Bạn có thể nối dây thủ công hoặc bấm "Nối dây tự động" để lập sơ đồ chuẩn.',
        targetConductor: 'X',
    },
    {
        stepIndex: 3,
        titleEn: 'Step 3: Voltage Sweep & Measurements (Conductor X)',
        titleVi: 'Bước 3: Tăng dần hiệu điện thế & Ghi số liệu (Vật dẫn X)',
        instructionEn:
            'Close the switch. Gradually increase the voltage across 5 points (2V, 4V, 6V, 8V, 10V) and record (U, I) values into the data table.',
        instructionVi:
            'Đóng khóa K. Tăng dần điện áp nguồn qua 5 điểm (2V, 4V, 6V, 8V, 10V) và bấm "Ghi số liệu" vào bảng thực hành.',
        hintEn: 'Use the voltage slider or +/- buttons to dial exact target voltages.',
        hintVi: 'Dùng thanh trượt hoặc các nút +/- để chỉnh đúng điện áp mục tiêu.',
        targetConductor: 'X',
    },
    {
        stepIndex: 4,
        titleEn: 'Step 4: Open Switch & Swap to Conductor Y',
        titleVi: 'Bước 4: Ngắt khóa K & Đổi sang Vật dẫn Y',
        instructionEn:
            'Open the switch for safety. Switch the test subject from Conductor X (20 Ω) to Conductor Y (100 Ω).',
        instructionVi:
            'Ngắt khóa K để đảm bảo an toàn. Chuyển đối tượng đo từ Vật dẫn X (20 Ω) sang Vật dẫn Y (100 Ω).',
        hintEn: 'Click the switch to open it, then select "Conductor Y" on the control panel.',
        hintVi: 'Bấm mở khóa K, sau đó chọn "Vật dẫn Y" trên bảng điều khiển.',
        targetConductor: 'Y',
    },
    {
        stepIndex: 5,
        titleEn: 'Step 5: Voltage Sweep & Measurements (Conductor Y)',
        titleVi: 'Bước 5: Đo đạc với Vật dẫn Y (100 Ω)',
        instructionEn:
            'Close the switch again. Sweep voltages (2V, 4V, 6V, 8V, 10V) and record the corresponding (U, I) data points for Conductor Y.',
        instructionVi:
            'Đóng khóa K. Tăng dần điện áp (2V, 4V, 6V, 8V, 10V) và ghi lại các điểm số liệu (U, I) cho Vật dẫn Y.',
        hintEn: 'Observe how the current is noticeably lower because Conductor Y has 5 times higher resistance.',
        hintVi: 'Quan sát thấy cường độ dòng điện giảm đi 5 lần vì điện trở của Y lớn gấp 5 lần X.',
        targetConductor: 'Y',
    },
    {
        stepIndex: 6,
        titleEn: 'Step 6: Analysis, I–U Graph & Ohm’s Law Verification',
        titleVi: 'Bước 6: Vẽ đồ thị I–U & Kết luận định luật Ohm',
        instructionEn:
            'Review the plotted I–U characteristic lines. Confirm that I is directly proportional to U (I ~ U) and verify R = U / I for both conductors.',
        instructionVi:
            'Xem đồ thị đặc tuyến I–U. Kết luận I tỉ lệ thuận với U (I ~ U) và kiểm chứng công thức R = U / I cho cả hai vật dẫn.',
        hintEn: 'Compare the slopes: a steeper slope indicates a smaller resistance (higher conductance).',
        hintVi: 'So sánh độ dốc: đường có độ dốc lớn hơn tương ứng với vật dẫn có điện trở nhỏ hơn.',
        targetConductor: 'Y',
    },
];

/** Validates whether current circuit state allows completing a given step */
export function isStepCompleted(
    stepIndex: number,
    analysis: CircuitAnalysisResult,
    recordedPoints: readonly OhmsLawTrialPoint[],
    conductor: 'X' | 'Y',
    switchClosed: boolean,
): boolean {
    const pointsX = recordedPoints.filter((p) => p.conductor === 'X');
    const pointsY = recordedPoints.filter((p) => p.conductor === 'Y');

    switch (stepIndex) {
        case 1:
            // Apparatus viewed, switch open, 0V
            return !switchClosed;
        case 2:
            // Valid wiring without short circuit
            return (
                analysis.isAmmeterInSeries &&
                analysis.isVoltmeterInParallel &&
                !analysis.isShortCircuit
            );
        case 3:
            // At least 5 points recorded for Conductor X
            return pointsX.length >= 5;
        case 4:
            // Switch open and conductor is Y
            return !switchClosed && conductor === 'Y';
        case 5:
            // At least 5 points recorded for Conductor Y
            return pointsY.length >= 5;
        case 6:
            // Both series complete
            return pointsX.length >= 5 && pointsY.length >= 5;
        default:
            return false;
    }
}
