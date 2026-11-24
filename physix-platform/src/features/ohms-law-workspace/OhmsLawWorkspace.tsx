import './ohms-law-workspace.css';

import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    FlaskConical,
    Info,
    Lightbulb,
    PlusCircle,
    RotateCcw,
    Sparkles,
    Zap,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';

import LanguageSwitcher from '@/components/lab/LanguageSwitcher';
import { useLocale } from '@/content/localize';
import {
    FAULT_DESCRIPTIONS,
    isStepCompleted,
    OHMS_LAW_STEPS,
    type OhmsLawSnapshot,
    TARGET_VOLTAGE_POINTS,
} from '@/experiments/ohms-law';
import { OhmsLawSimulation } from '@/experiments/ohms-law/OhmsLawExperiment';
import { OhmsLawLabScene } from '@/rendering/scenes/OhmsLawLabScene';
import { useWorksheetStore } from '@/store/useWorksheetStore';

/** I–U characteristic plot frame (SVG user units; the SVG scales to its card). */
const PLOT = { width: 320, height: 168, left: 34, right: 10, top: 12, bottom: 26 };
const PLOT_MAX_U = 12;
const PLOT_MAX_I = 1200;

const toPlot = (u: number, iMA: number) => ({
    x: PLOT.left + (u / PLOT_MAX_U) * (PLOT.width - PLOT.left - PLOT.right),
    y: PLOT.height - PLOT.bottom - (iMA / PLOT_MAX_I) * (PLOT.height - PLOT.top - PLOT.bottom),
});

export const OhmsLawWorkspace: React.FC = () => {
    const { mode } = useParams<{ mode?: string }>();
    const isGuided = mode !== 'open';
    const isUnlocked = useWorksheetStore((state) => state.isExperimentUnlocked('ohms-law'));
    const unlockExperiment = useWorksheetStore((state) => state.unlockExperiment);

    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const tr = (en: string, vi: string) => (isVi ? vi : en);

    // Simulation domain instance
    const sim = useMemo(() => new OhmsLawSimulation('X', isGuided ? 'guided' : 'open'), [isGuided]);
    const [snapshot, setSnapshot] = useState<OhmsLawSnapshot>(() => sim.getSnapshot());
    const [currentStep, setCurrentStep] = useState<number>(1);
    const [activeTab, setActiveTab] = useState<'X' | 'Y'>('X');

    useEffect(() => {
        sim.setMode(isGuided ? 'guided' : 'open');
    }, [sim, isGuided]);

    useEffect(() => {
        const unsubscribe = sim.subscribe((next) => setSnapshot(next));
        return () => unsubscribe();
    }, [sim]);

    // Protect direct navigation to Open Lab if locked
    if (!isGuided && !isUnlocked) {
        return <Navigate to="/experiments/ohms-law" replace />;
    }

    const activeFault = FAULT_DESCRIPTIONS[snapshot.analysis.faultCode];
    const activeStepDef =
        OHMS_LAW_STEPS.find((s) => s.stepIndex === currentStep) || OHMS_LAW_STEPS[0];
    const canAdvance = isStepCompleted(
        currentStep,
        snapshot.analysis,
        snapshot.recordedPoints,
        snapshot.conductor,
        snapshot.switchClosed,
    );
    const isGuidedAllCompleted = isStepCompleted(
        6,
        snapshot.analysis,
        snapshot.recordedPoints,
        snapshot.conductor,
        snapshot.switchClosed,
    );

    const pointsX = snapshot.recordedPoints.filter((p) => p.conductor === 'X');
    const pointsY = snapshot.recordedPoints.filter((p) => p.conductor === 'Y');
    const activePoints = activeTab === 'X' ? pointsX : pointsY;
    const canRecord =
        snapshot.switchClosed && snapshot.analysis.isValid && snapshot.analysis.currentA > 0;
    const calculatedR =
        snapshot.analysis.currentA > 0
            ? (snapshot.analysis.voltageV / snapshot.analysis.currentA).toFixed(1)
            : '—';
    const FaultIcon =
        activeFault.severity === 'danger'
            ? AlertCircle
            : activeFault.severity === 'success'
              ? CheckCircle2
              : Info;
    const conductorLabel = (id: 'X' | 'Y') =>
        id === 'X'
            ? tr('Conductor X (20 Ω)', 'Vật dẫn X (20 Ω)')
            : tr('Conductor Y (100 Ω)', 'Vật dẫn Y (100 Ω)');
    const origin = toPlot(0, 0);
    const refX = toPlot(10, 500);
    const refY = toPlot(10, 100);

    return (
        <main className="ohms-workspace">
            <header className="ohms-header">
                <Link
                    to="/"
                    className="back-link"
                    title={tr('Back to Library', 'Quay lại Thư viện')}
                >
                    <ArrowLeft size={16} />
                    <span className="ohms-back-label">{tr('Library', 'Thư viện')}</span>
                </Link>
                <span className="ohms-divider" aria-hidden="true" />
                <div className="ohms-title">
                    <FlaskConical size={17} aria-hidden="true" />
                    <div className="ohms-title-text">
                        <strong>
                            {tr(
                                'Ohm’s Law — Circuit & Resistance Measurement',
                                'Định luật Ohm — Đo điện trở vật dẫn',
                            )}
                        </strong>
                        <span>
                            {tr(
                                'Grade 11 Physics · Electric Circuits',
                                'Vật lý 11 · Kết nối tri thức với cuộc sống',
                            )}
                        </span>
                    </div>
                    <span className={`ohms-mode ${isGuided ? '' : 'is-open'}`}>
                        {isGuided
                            ? tr('Guided Lab', 'Thực hành có hướng dẫn')
                            : tr('Open Lab', 'Phòng thí nghiệm mở')}
                    </span>
                </div>
                <div className="ohms-header-actions">
                    <LanguageSwitcher />
                    <button
                        className="button secondary small-button"
                        onClick={() => sim.resetExperiment()}
                    >
                        <RotateCcw size={14} />
                        {tr('Reset Bench', 'Đặt lại bàn thí nghiệm')}
                    </button>
                </div>
            </header>

            <div className="ohms-body">
                <section
                    className="ohms-stage"
                    aria-label={tr(
                        "Ohm's Law experiment workspace",
                        'Bàn thí nghiệm định luật Ohm',
                    )}
                >
                    <div className="ohms-scene">
                        <OhmsLawLabScene
                            simulation={sim}
                            snapshot={snapshot}
                            onToggleSwitch={() => sim.toggleSwitch()}
                            onSelectConductor={(c) => sim.setConductor(c)}
                        />
                    </div>

                    <div className="ohms-hud">
                        <div
                            className={`ohms-status status-${activeFault.severity}`}
                            role="status"
                            aria-live="polite"
                        >
                            <FaultIcon size={18} aria-hidden="true" />
                            <div>
                                <strong>{isVi ? activeFault.titleVi : activeFault.titleEn}</strong>
                                <p>
                                    {isVi ? activeFault.descriptionVi : activeFault.descriptionEn}
                                </p>
                                <p className="ohms-status-hint">
                                    <Lightbulb size={13} aria-hidden="true" />
                                    {isVi ? activeFault.remediationVi : activeFault.remediationEn}
                                </p>
                            </div>
                        </div>

                        <div className="ohms-card ohms-wiring">
                            <span className="eyebrow">
                                {tr('Wiring instructions', 'Cách nối dây mạch điện')}
                            </span>
                            <ul>
                                <li>
                                    {tr(
                                        'Click 2 terminals on the bench to connect a wire.',
                                        'Nhấp lần lượt vào 2 chốt cắm (terminal) trên bàn để nối dây.',
                                    )}
                                </li>
                                <li>
                                    {tr(
                                        'Click on any existing wire to disconnect it.',
                                        'Nhấp vào dây đã nối để gỡ bỏ dây đó.',
                                    )}
                                </li>
                            </ul>
                            <div className="ohms-button-row">
                                <button
                                    className="button secondary small-button"
                                    onClick={() => sim.autoWire()}
                                >
                                    {tr('Auto-Wire Circuit', 'Nối dây tự động (Chuẩn)')}
                                </button>
                                <button
                                    className="button secondary small-button"
                                    onClick={() => sim.clearWires()}
                                >
                                    {tr('Clear Wires', 'Tháo hết dây')}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <aside
                    className="ohms-sidebar"
                    aria-label={tr('Lab controls', 'Điều khiển thí nghiệm')}
                >
                    {isGuided ? (
                        <section className="ohms-card ohms-step">
                            <div className="ohms-card-heading">
                                <span className="eyebrow">
                                    {tr('Guided procedure', 'Các bước thực hành')}
                                </span>
                                <span className="ohms-step-count">{currentStep}/6</span>
                            </div>
                            <div className="ohms-step-track" aria-hidden="true">
                                {OHMS_LAW_STEPS.map((step) => (
                                    <span
                                        key={step.stepIndex}
                                        className={
                                            step.stepIndex < currentStep
                                                ? 'is-done'
                                                : step.stepIndex === currentStep
                                                  ? 'is-current'
                                                  : ''
                                        }
                                    />
                                ))}
                            </div>
                            <h2>{isVi ? activeStepDef.titleVi : activeStepDef.titleEn}</h2>
                            <p>
                                {isVi ? activeStepDef.instructionVi : activeStepDef.instructionEn}
                            </p>
                            <div className="ohms-step-nav">
                                <button
                                    className="button secondary small-button"
                                    disabled={currentStep <= 1}
                                    onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                                >
                                    <ChevronLeft size={15} /> {tr('Previous', 'Bước trước')}
                                </button>
                                <button
                                    className={`button small-button ${canAdvance ? 'primary' : 'secondary'}`}
                                    disabled={currentStep >= 6 || !canAdvance}
                                    onClick={() => setCurrentStep((s) => Math.min(6, s + 1))}
                                >
                                    {tr('Next Step', 'Tiếp theo')} <ChevronRight size={15} />
                                </button>
                            </div>

                            {isGuidedAllCompleted && (
                                <div className="ohms-complete">
                                    <strong>
                                        <CheckCircle2 size={16} />
                                        {tr(
                                            'Guided Protocol Complete!',
                                            'Đã hoàn thành bài thực hành!',
                                        )}
                                    </strong>
                                    <p>
                                        {tr(
                                            'All measurement points confirmed. Unlock Open Lab to freely explore circuit configurations.',
                                            'Bạn đã đo đủ 5 điểm cho cả 2 vật dẫn. Hãy mở khóa Phòng thí nghiệm mở để tự do nghiên cứu.',
                                        )}
                                    </p>
                                    {!isUnlocked ? (
                                        <button
                                            className="button primary full-width"
                                            onClick={() => unlockExperiment('ohms-law')}
                                        >
                                            <Sparkles size={15} />
                                            {tr('Unlock Open Lab', 'Mở khóa Open Lab')}
                                        </button>
                                    ) : (
                                        <Link
                                            to="/lab/ohms-law/open"
                                            className="button primary full-width"
                                        >
                                            {tr('Enter Open Lab', 'Vào phòng thí nghiệm mở')}
                                            <ChevronRight size={15} />
                                        </Link>
                                    )}
                                </div>
                            )}
                        </section>
                    ) : (
                        <section className="ohms-card ohms-step is-open">
                            <div className="ohms-card-heading">
                                <span className="eyebrow">
                                    {tr('Open Lab Workspace', 'Phòng thí nghiệm mở (Open Lab)')}
                                </span>
                                <span className="ohms-pill is-success">
                                    {tr('Unlocked', 'Đã mở khóa')}
                                </span>
                            </div>
                            <p>
                                {tr(
                                    'Explore freely: adjust power supply (0-12V), wire terminals, swap conductors X and Y. Open Lab records are kept separate from Guided progress.',
                                    'Khám phá tự do: Tùy chỉnh nguồn điện 0-12V, tự do nối/tháo dây, đổi vật dẫn X và Y. Dữ liệu thí nghiệm mở lưu độc lập với bài thực hành có hướng dẫn.',
                                )}
                            </p>
                            <div className="ohms-step-nav">
                                <Link
                                    to="/lab/ohms-law/guided"
                                    className="button secondary small-button"
                                >
                                    <ChevronLeft size={15} />
                                    {tr('Guided Mode', 'Về Hướng dẫn')}
                                </Link>
                                <button
                                    className="button secondary small-button"
                                    onClick={() => sim.clearRecordedPoints()}
                                >
                                    {tr('Clear Data', 'Xóa số liệu mở')}
                                </button>
                            </div>
                        </section>
                    )}

                    <section className="ohms-card">
                        <h2 className="ohms-card-title">
                            {tr('Power & Apparatus Controls', 'Điều khiển nguồn & Dụng cụ')}
                        </h2>
                        <div className="ohms-field-row">
                            <label htmlFor="ohms-supply">
                                {tr('DC Voltage Supply', 'Điện áp nguồn DC')}
                            </label>
                            <output className="ohms-value value-volt" htmlFor="ohms-supply">
                                {snapshot.voltageSupplyV.toFixed(1)} V
                            </output>
                        </div>
                        <div
                            className="ohms-segmented"
                            role="group"
                            aria-label={tr('Voltage presets', 'Mức điện áp')}
                        >
                            {[0, ...TARGET_VOLTAGE_POINTS].map((v) => (
                                <button
                                    key={v}
                                    className={
                                        Math.abs(snapshot.voltageSupplyV - v) < 0.1
                                            ? 'is-active'
                                            : ''
                                    }
                                    aria-pressed={Math.abs(snapshot.voltageSupplyV - v) < 0.1}
                                    onClick={() => sim.setVoltageSupply(v)}
                                >
                                    {v}V
                                </button>
                            ))}
                        </div>
                        <input
                            id="ohms-supply"
                            className="ohms-range"
                            type="range"
                            min={0}
                            max={12}
                            step={0.2}
                            value={snapshot.voltageSupplyV}
                            onChange={(e) => sim.setVoltageSupply(parseFloat(e.target.value))}
                        />
                        <div className="ohms-toggle-grid">
                            <button
                                className={`button ${snapshot.switchClosed ? 'secondary ohms-switch-closed' : 'primary'}`}
                                aria-pressed={snapshot.switchClosed}
                                onClick={() => sim.toggleSwitch()}
                            >
                                <Zap size={15} />
                                {snapshot.switchClosed
                                    ? tr('Open Switch', 'Ngắt khóa K')
                                    : tr('Close Switch', 'Đóng khóa K')}
                            </button>
                            <button
                                className={`button secondary ohms-conductor is-${snapshot.conductor.toLowerCase()}`}
                                onClick={() =>
                                    sim.setConductor(snapshot.conductor === 'X' ? 'Y' : 'X')
                                }
                            >
                                <span className="ohms-swatch" aria-hidden="true" />
                                {conductorLabel(snapshot.conductor)}
                            </button>
                        </div>
                        <label className="ohms-check">
                            <input
                                type="checkbox"
                                checked={snapshot.realisticMeters}
                                onChange={() => sim.toggleRealisticMeters()}
                            />
                            {tr(
                                'Realistic meter internal resistance',
                                'Mô phỏng điện trở nội thực tế (R_A = 0.05 Ω, R_V = 10 MΩ)',
                            )}
                        </label>
                    </section>

                    <section className="ohms-card">
                        <div className="ohms-card-heading">
                            <h2 className="ohms-card-title">
                                {tr('Live Instrument Readings', 'Số liệu đo trực tiếp')}
                            </h2>
                            <span
                                className={`ohms-pill ${snapshot.switchClosed ? 'is-success' : 'is-muted'}`}
                            >
                                {snapshot.switchClosed
                                    ? tr('Active', 'Đang đo')
                                    : tr('Disconnected', 'Ngắt mạch')}
                            </span>
                        </div>
                        <dl className="ohms-readings">
                            <div>
                                <dt>{tr('Voltage (V)', 'Hiệu điện thế (Vôn kế)')}</dt>
                                <dd className="value-volt">
                                    {snapshot.analysis.voltageV.toFixed(2)}
                                    <small>V</small>
                                </dd>
                            </div>
                            <div>
                                <dt>{tr('Current (mA)', 'Dòng điện (Ampe kế)')}</dt>
                                <dd className="value-amp">
                                    {snapshot.analysis.currentMA.toFixed(1)}
                                    <small>mA</small>
                                </dd>
                                <span className="ohms-reading-note">
                                    {snapshot.analysis.currentA.toFixed(4)} A
                                </span>
                            </div>
                            <div>
                                <dt>{tr('Calculated R = U/I', 'Điện trở tính toán')}</dt>
                                <dd className="value-ohm">
                                    {calculatedR}
                                    <small>Ω</small>
                                </dd>
                            </div>
                            <div>
                                <dt>{tr('Power P = U·I', 'Công suất tiêu thụ')}</dt>
                                <dd className="value-watt">
                                    {(snapshot.analysis.powerW * 1000).toFixed(0)}
                                    <small>mW</small>
                                </dd>
                            </div>
                        </dl>
                        <button
                            className="button primary full-width"
                            disabled={!canRecord}
                            onClick={() => sim.recordCurrentPoint()}
                        >
                            <PlusCircle size={16} />
                            {tr('Record Measurement', 'Ghi số liệu vào bảng')}
                        </button>
                    </section>

                    <section className="ohms-card">
                        <div className="ohms-card-heading">
                            <h2 className="ohms-card-title">
                                {tr('Data Table & Plot', 'Bảng số liệu & Đồ thị')}
                            </h2>
                            <div
                                className="ohms-tabs"
                                role="group"
                                aria-label={tr('Conductor', 'Vật dẫn')}
                            >
                                {(['X', 'Y'] as const).map((id) => (
                                    <button
                                        key={id}
                                        className={activeTab === id ? 'is-active' : ''}
                                        aria-pressed={activeTab === id}
                                        onClick={() => setActiveTab(id)}
                                    >
                                        {tr('Conductor', 'Vật dẫn')} {id} (
                                        {id === 'X' ? pointsX.length : pointsY.length})
                                    </button>
                                ))}
                            </div>
                        </div>

                        <figure className="ohms-plot">
                            <figcaption>
                                {tr(
                                    'Current I (mA) versus voltage U (V)',
                                    'Đồ thị I (mA) theo U (V)',
                                )}
                            </figcaption>
                            <svg
                                viewBox={`0 0 ${PLOT.width} ${PLOT.height}`}
                                role="img"
                                aria-label={tr('I–U characteristic', 'Đặc tuyến I–U')}
                            >
                                {[2, 4, 6, 8, 10, 12].map((v) => {
                                    const { x } = toPlot(v, 0);
                                    return (
                                        <g key={v}>
                                            <line
                                                className="plot-grid"
                                                x1={x}
                                                y1={PLOT.top}
                                                x2={x}
                                                y2={origin.y}
                                            />
                                            <text
                                                className="plot-label"
                                                x={x}
                                                y={origin.y + 14}
                                                textAnchor="middle"
                                            >
                                                {v}
                                            </text>
                                        </g>
                                    );
                                })}
                                {[300, 600, 900, 1200].map((i) => {
                                    const { y } = toPlot(0, i);
                                    return (
                                        <g key={i}>
                                            <line
                                                className="plot-grid"
                                                x1={PLOT.left}
                                                y1={y}
                                                x2={PLOT.width - PLOT.right}
                                                y2={y}
                                            />
                                            <text
                                                className="plot-label"
                                                x={PLOT.left - 5}
                                                y={y + 3}
                                                textAnchor="end"
                                            >
                                                {i}
                                            </text>
                                        </g>
                                    );
                                })}
                                <line
                                    className="plot-axis"
                                    x1={PLOT.left}
                                    y1={origin.y}
                                    x2={PLOT.width - PLOT.right}
                                    y2={origin.y}
                                />
                                <line
                                    className="plot-axis"
                                    x1={PLOT.left}
                                    y1={PLOT.top}
                                    x2={PLOT.left}
                                    y2={origin.y}
                                />
                                <line
                                    className="plot-ref is-x"
                                    x1={origin.x}
                                    y1={origin.y}
                                    x2={refX.x}
                                    y2={refX.y}
                                />
                                <line
                                    className="plot-ref is-y"
                                    x1={origin.x}
                                    y1={origin.y}
                                    x2={refY.x}
                                    y2={refY.y}
                                />
                                {pointsX.map((pt, idx) => {
                                    const { x, y } = toPlot(
                                        pt.measuredVoltageV,
                                        pt.measuredCurrentMA,
                                    );
                                    return (
                                        <circle
                                            key={`x_${idx}`}
                                            className="plot-point is-x"
                                            cx={x}
                                            cy={y}
                                            r="4"
                                        />
                                    );
                                })}
                                {pointsY.map((pt, idx) => {
                                    const { x, y } = toPlot(
                                        pt.measuredVoltageV,
                                        pt.measuredCurrentMA,
                                    );
                                    return (
                                        <circle
                                            key={`y_${idx}`}
                                            className="plot-point is-y"
                                            cx={x}
                                            cy={y}
                                            r="4"
                                        />
                                    );
                                })}
                            </svg>
                            <div className="ohms-legend">
                                <span className="is-x">{conductorLabel('X')}</span>
                                <span className="is-y">{conductorLabel('Y')}</span>
                            </div>
                        </figure>

                        <div className="ohms-table-wrap">
                            <table className="ohms-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>U (V)</th>
                                        <th>I (mA)</th>
                                        <th>R = U/I (Ω)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activePoints.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="ohms-table-empty">
                                                {tr(
                                                    'No data recorded yet.',
                                                    'Chưa có số liệu. Bấm "Ghi số liệu" để lưu điểm đo.',
                                                )}
                                            </td>
                                        </tr>
                                    ) : (
                                        activePoints.map((p, idx) => (
                                            <tr key={idx}>
                                                <td>{idx + 1}</td>
                                                <td className="value-volt">
                                                    {p.measuredVoltageV.toFixed(2)}
                                                </td>
                                                <td className="value-amp">
                                                    {p.measuredCurrentMA.toFixed(1)}
                                                </td>
                                                <td className="value-ohm">
                                                    {p.calculatedResistanceOhm.toFixed(1)}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </aside>
            </div>
        </main>
    );
};

export default OhmsLawWorkspace;
