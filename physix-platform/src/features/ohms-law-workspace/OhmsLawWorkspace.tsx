import './ohms-law-workspace.css';

import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Info,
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

export const OhmsLawWorkspace: React.FC = () => {
    const { mode } = useParams<{ mode?: string }>();
    const isGuided = mode !== 'open';
    const isUnlocked = useWorksheetStore((state) => state.isExperimentUnlocked('ohms-law'));
    const unlockExperiment = useWorksheetStore((state) => state.unlockExperiment);

    const { locale } = useLocale();
    const isVi = locale === 'vi';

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

    // SVG plotting coordinates for I-U characteristics
    // U axis: 0 to 12 V (width: 320 px)
    // I axis: 0 to 1200 mA (height: 180 px)
    const graphWidth = 320;
    const graphHeight = 160;
    const padding = 30;

    const toSvgCoords = (u: number, iMA: number) => {
        const x = padding + (u / 12) * (graphWidth - padding * 1.5);
        const y = graphHeight - padding - (iMA / 1200) * (graphHeight - padding * 1.5);
        return { x, y };
    };

    return (
        <div className="ohms-workspace">
            {/* Top Navigation Bar */}
            <header className="ohms-topbar">
                <div className="ohms-title-area">
                    <Link
                        to="/"
                        className="icon-button"
                        title={isVi ? 'Quay lại Thư viện' : 'Back to Library'}
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="ohms-title">
                            {isVi
                                ? 'Định luật Ohm — Đo điện trở vật dẫn'
                                : 'Ohm’s Law — Circuit & Resistance Measurement'}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                            {isVi
                                ? 'Vật lý 11 · Kết nối tri thức với cuộc sống'
                                : 'Grade 11 Physics · Electric Circuits'}
                        </div>
                    </div>
                    <span className={`ohms-badge ${isGuided ? 'badge-guided' : 'badge-open'}`}>
                        {isGuided
                            ? isVi
                                ? 'Thực hành có hướng dẫn'
                                : 'Guided Lab'
                            : isVi
                              ? 'Phòng thí nghiệm mở'
                              : 'Open Lab'}
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <LanguageSwitcher />
                    <button
                        className="button secondary"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                        onClick={() => sim.resetExperiment()}
                    >
                        <RotateCcw size={15} />
                        {isVi ? 'Đặt lại bàn thí nghiệm' : 'Reset Bench'}
                    </button>
                </div>
            </header>

            {/* Main Interactive Workbench Area */}
            <div className="ohms-content">
                {/* 3D Scene Viewport */}
                <div className="ohms-scene-area">
                    <OhmsLawLabScene
                        simulation={sim}
                        snapshot={snapshot}
                        onToggleSwitch={() => sim.toggleSwitch()}
                        onSelectConductor={(c) => sim.setConductor(c)}
                    />

                    {/* Left Floating HUD: Circuit Status & Guidance */}
                    <div className="ohms-hud-overlay">
                        {/* Circuit Diagnostics Banner */}
                        <div className={`ohms-status-banner status-${activeFault.severity}`}>
                            {activeFault.severity === 'danger' ? (
                                <AlertCircle size={22} style={{ flexShrink: 0 }} />
                            ) : activeFault.severity === 'success' ? (
                                <CheckCircle2 size={22} style={{ flexShrink: 0 }} />
                            ) : (
                                <Info size={22} style={{ flexShrink: 0 }} />
                            )}
                            <div>
                                <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>
                                    {isVi ? activeFault.titleVi : activeFault.titleEn}
                                </div>
                                <div style={{ opacity: 0.95 }}>
                                    {isVi ? activeFault.descriptionVi : activeFault.descriptionEn}
                                </div>
                                <div
                                    style={{
                                        marginTop: '0.35rem',
                                        fontStyle: 'italic',
                                        fontSize: '0.8rem',
                                    }}
                                >
                                    💡{' '}
                                    {isVi ? activeFault.remediationVi : activeFault.remediationEn}
                                </div>
                            </div>
                        </div>

                        {/* Interactive Wiring Guidance */}
                        <div className="ohms-hud-card">
                            <div
                                style={{
                                    fontSize: '0.85rem',
                                    color: '#94a3b8',
                                    marginBottom: '0.4rem',
                                }}
                            >
                                {isVi ? 'Cách nối dây mạch điện:' : 'Wiring Instructions:'}
                            </div>
                            <div style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
                                •{' '}
                                {isVi
                                    ? 'Nhấp lần lượt vào 2 chốt cắm (terminal) trên bàn để nối dây.'
                                    : 'Click 2 terminals on the bench to connect a wire.'}
                                <br />•{' '}
                                {isVi
                                    ? 'Nhấp vào dây đã nối để gỡ bỏ dây đó.'
                                    : 'Click on any existing wire to disconnect it.'}
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
                                <button
                                    className="button secondary"
                                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                                    onClick={() => sim.autoWire()}
                                >
                                    {isVi ? 'Nối dây tự động (Chuẩn)' : 'Auto-Wire Circuit'}
                                </button>
                                <button
                                    className="button secondary"
                                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                                    onClick={() => sim.clearWires()}
                                >
                                    {isVi ? 'Tháo hết dây' : 'Clear Wires'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Control & Telemetry Sidebar */}
                <div className="ohms-sidebar">
                    {/* Guided Procedure Stepper (if Guided mode) */}
                    {isGuided ? (
                        <div className="sidebar-section" style={{ background: '#172554' }}>
                            <div className="section-title" style={{ color: '#93c5fd' }}>
                                <span>{isVi ? activeStepDef.titleVi : activeStepDef.titleEn}</span>
                                <span style={{ fontSize: '0.8rem' }}>{currentStep}/6</span>
                            </div>
                            <p
                                style={{
                                    fontSize: '0.85rem',
                                    lineHeight: '1.45',
                                    color: '#e0f2fe',
                                }}
                            >
                                {isVi ? activeStepDef.instructionVi : activeStepDef.instructionEn}
                            </p>
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginTop: '0.75rem',
                                }}
                            >
                                <button
                                    className="button secondary"
                                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                                    disabled={currentStep <= 1}
                                    onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                                >
                                    <ChevronLeft size={16} /> {isVi ? 'Bước trước' : 'Previous'}
                                </button>
                                <button
                                    className={`button ${canAdvance ? 'primary' : 'secondary'}`}
                                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                                    disabled={currentStep >= 6 || !canAdvance}
                                    onClick={() => setCurrentStep((s) => Math.min(6, s + 1))}
                                >
                                    {isVi ? 'Tiếp theo' : 'Next Step'} <ChevronRight size={16} />
                                </button>
                            </div>

                            {/* Unlock Open Lab Card upon completing all 6 Guided steps */}
                            {isGuidedAllCompleted && (
                                <div
                                    style={{
                                        borderTop: '1px solid rgba(147, 197, 253, 0.3)',
                                        marginTop: '0.75rem',
                                        paddingTop: '0.75rem',
                                    }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                            color: '#4ade80',
                                            fontSize: '0.85rem',
                                            fontWeight: 600,
                                        }}
                                    >
                                        <CheckCircle2 size={16} />
                                        <span>
                                            {isVi
                                                ? 'Đã hoàn thành bài thực hành!'
                                                : 'Guided Protocol Complete!'}
                                        </span>
                                    </div>
                                    <p
                                        style={{
                                            fontSize: '0.8rem',
                                            color: '#cbd5e1',
                                            margin: '0.3rem 0',
                                        }}
                                    >
                                        {isVi
                                            ? 'Bạn đã đo đủ 5 điểm cho cả 2 vật dẫn. Hãy mở khóa Phòng thí nghiệm mở để tự do nghiên cứu.'
                                            : 'All measurement points confirmed. Unlock Open Lab to freely explore circuit configurations.'}
                                    </p>
                                    <div style={{ marginTop: '0.5rem' }}>
                                        {!isUnlocked ? (
                                            <button
                                                className="button primary"
                                                style={{
                                                    fontSize: '0.8rem',
                                                    padding: '0.4rem 0.8rem',
                                                    width: '100%',
                                                    justifyContent: 'center',
                                                }}
                                                onClick={() => unlockExperiment('ohms-law')}
                                            >
                                                <Sparkles size={15} />{' '}
                                                {isVi ? 'Mở khóa Open Lab' : 'Unlock Open Lab'}
                                            </button>
                                        ) : (
                                            <Link
                                                to="/lab/ohms-law/open"
                                                className="button primary"
                                                style={{
                                                    fontSize: '0.8rem',
                                                    padding: '0.4rem 0.8rem',
                                                    width: '100%',
                                                    justifyContent: 'center',
                                                }}
                                            >
                                                {isVi
                                                    ? 'Vào phòng thí nghiệm mở'
                                                    : 'Enter Open Lab'}{' '}
                                                <ChevronRight size={15} />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Open Lab Mode Control Hub */
                        <div
                            className="sidebar-section"
                            style={{ background: '#0f2942', border: '1px solid #0284c7' }}
                        >
                            <div className="section-title" style={{ color: '#38bdf8' }}>
                                <span>
                                    {isVi ? 'Phòng thí nghiệm mở (Open Lab)' : 'Open Lab Workspace'}
                                </span>
                                <span
                                    style={{
                                        fontSize: '0.75rem',
                                        color: '#4ade80',
                                        fontWeight: 600,
                                    }}
                                >
                                    ● UNLOCKED
                                </span>
                            </div>
                            <p style={{ fontSize: '0.8rem', lineHeight: '1.4', color: '#cbd5e1' }}>
                                {isVi
                                    ? 'Khám phá tự do: Tùy chỉnh nguồn điện 0-12V, tự do nối/tháo dây, đổi vật dẫn X và Y. Dữ liệu thí nghiệm mở lưu độc lập với bài thực hành có hướng dẫn.'
                                    : 'Explore freely: adjust power supply (0-12V), wire terminals, swap conductors X and Y. Open Lab records are kept separate from Guided progress.'}
                            </p>
                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                                <Link
                                    to="/lab/ohms-law/guided"
                                    className="button secondary"
                                    style={{
                                        fontSize: '0.8rem',
                                        padding: '0.35rem 0.6rem',
                                        flex: 1,
                                        justifyContent: 'center',
                                    }}
                                >
                                    <ChevronLeft size={15} />{' '}
                                    {isVi ? 'Về Hướng dẫn' : 'Guided Mode'}
                                </Link>
                                <button
                                    className="button secondary"
                                    style={{
                                        fontSize: '0.8rem',
                                        padding: '0.35rem 0.6rem',
                                        flex: 1,
                                        justifyContent: 'center',
                                    }}
                                    onClick={() => sim.clearRecordedPoints()}
                                >
                                    {isVi ? 'Xóa số liệu mở' : 'Clear Data'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Apparatus & Parameter Controls */}
                    <div className="sidebar-section">
                        <div className="section-title">
                            <span>
                                {isVi ? 'Điều khiển nguồn & Dụng cụ' : 'Power & Apparatus Controls'}
                            </span>
                        </div>

                        {/* Voltage Selection */}
                        <div style={{ marginBottom: '0.75rem' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    fontSize: '0.85rem',
                                    marginBottom: '0.3rem',
                                }}
                            >
                                <span>{isVi ? 'Điện áp nguồn DC:' : 'DC Voltage Supply:'}</span>
                                <strong style={{ color: '#fbbf24' }}>
                                    {snapshot.voltageSupplyV.toFixed(1)} V
                                </strong>
                            </div>
                            <div className="voltage-btn-group">
                                {TARGET_VOLTAGE_POINTS.map((v) => (
                                    <button
                                        key={v}
                                        className={`btn-v ${Math.abs(snapshot.voltageSupplyV - v) < 0.1 ? 'active' : ''}`}
                                        onClick={() => sim.setVoltageSupply(v)}
                                    >
                                        {v}V
                                    </button>
                                ))}
                                <button
                                    className={`btn-v ${snapshot.voltageSupplyV === 0 ? 'active' : ''}`}
                                    onClick={() => sim.setVoltageSupply(0)}
                                >
                                    0V
                                </button>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={12}
                                step={0.2}
                                value={snapshot.voltageSupplyV}
                                onChange={(e) => sim.setVoltageSupply(parseFloat(e.target.value))}
                                style={{ width: '100%', accentColor: '#0284c7' }}
                            />
                        </div>

                        {/* Switch & Conductor Selection */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr',
                                gap: '0.5rem',
                                marginBottom: '0.75rem',
                            }}
                        >
                            <button
                                className="button"
                                style={{
                                    background: snapshot.switchClosed ? '#dc2626' : '#16a34a',
                                    color: 'white',
                                    fontSize: '0.85rem',
                                    padding: '0.6rem 0.4rem',
                                    justifyContent: 'center',
                                }}
                                onClick={() => sim.toggleSwitch()}
                            >
                                <Zap size={16} />
                                {snapshot.switchClosed
                                    ? isVi
                                        ? 'Ngắt khóa K'
                                        : 'Open Switch'
                                    : isVi
                                      ? 'Đóng khóa K'
                                      : 'Close Switch'}
                            </button>

                            <button
                                className="button secondary"
                                style={{
                                    borderColor: snapshot.conductor === 'X' ? '#ef4444' : '#3b82f6',
                                    fontSize: '0.85rem',
                                    padding: '0.6rem 0.4rem',
                                    justifyContent: 'center',
                                }}
                                onClick={() =>
                                    sim.setConductor(snapshot.conductor === 'X' ? 'Y' : 'X')
                                }
                            >
                                {snapshot.conductor === 'X'
                                    ? isVi
                                        ? 'Vật dẫn X (20 Ω)'
                                        : 'Conductor X (20 Ω)'
                                    : isVi
                                      ? 'Vật dẫn Y (100 Ω)'
                                      : 'Conductor Y (100 Ω)'}
                            </button>
                        </div>

                        {/* Realistic vs Ideal meters toggle */}
                        <label
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '0.8rem',
                                color: '#94a3b8',
                                cursor: 'pointer',
                            }}
                        >
                            <input
                                type="checkbox"
                                checked={snapshot.realisticMeters}
                                onChange={() => sim.toggleRealisticMeters()}
                                style={{ accentColor: '#0284c7' }}
                            />
                            {isVi
                                ? 'Mô phỏng điện trở nội thực tế (R_A = 0.05 Ω, R_V = 10 MΩ)'
                                : 'Realistic meter internal resistance'}
                        </label>
                    </div>

                    {/* Live Multimeter Readout */}
                    <div className="sidebar-section">
                        <div className="section-title">
                            <span>
                                {isVi ? 'Số liệu đo trực tiếp' : 'Live Instrument Readings'}
                            </span>
                            <span
                                style={{
                                    fontSize: '0.8rem',
                                    color: snapshot.switchClosed ? '#4ade80' : '#f87171',
                                }}
                            >
                                {snapshot.switchClosed ? '● ACTIVE' : '○ DISCONNECTED'}
                            </span>
                        </div>

                        <div className="ohms-meter-readout">
                            <div className="meter-box">
                                <div className="meter-box-label">
                                    {isVi ? 'Hiệu điện thế (Vôn kế)' : 'Voltage (V)'}
                                </div>
                                <div className="meter-box-value val-volts">
                                    {snapshot.analysis.voltageV.toFixed(2)}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>V</div>
                            </div>
                            <div className="meter-box">
                                <div className="meter-box-label">
                                    {isVi ? 'Dòng điện (Ampe kế)' : 'Current (mA)'}
                                </div>
                                <div className="meter-box-value val-amps">
                                    {snapshot.analysis.currentMA.toFixed(1)}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                                    mA ({snapshot.analysis.currentA.toFixed(4)} A)
                                </div>
                            </div>
                        </div>

                        <div className="ohms-meter-readout" style={{ marginTop: '0.5rem' }}>
                            <div className="meter-box">
                                <div className="meter-box-label">
                                    {isVi ? 'Điện trở tính toán' : 'Calculated R = U/I'}
                                </div>
                                <div className="meter-box-value val-res">
                                    {snapshot.analysis.currentA > 0
                                        ? (
                                              snapshot.analysis.voltageV /
                                              snapshot.analysis.currentA
                                          ).toFixed(1)
                                        : '—'}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Ω</div>
                            </div>
                            <div className="meter-box">
                                <div className="meter-box-label">
                                    {isVi ? 'Công suất tiêu thụ' : 'Power P = U·I'}
                                </div>
                                <div className="meter-box-value val-power">
                                    {(snapshot.analysis.powerW * 1000).toFixed(0)}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>mW</div>
                            </div>
                        </div>

                        <button
                            className="btn-record"
                            disabled={
                                !snapshot.switchClosed ||
                                !snapshot.analysis.isValid ||
                                snapshot.analysis.currentA <= 0
                            }
                            onClick={() => sim.recordCurrentPoint()}
                        >
                            <PlusCircle size={18} />
                            {isVi ? 'Ghi số liệu vào bảng' : 'Record Measurement'}
                        </button>
                    </div>

                    {/* Data Table & I-U Characteristic Plot */}
                    <div className="sidebar-section" style={{ flex: 1 }}>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '0.75rem',
                            }}
                        >
                            <div className="section-title" style={{ margin: 0 }}>
                                <span>{isVi ? 'Bảng số liệu & Đồ thị' : 'Data Table & Plot'}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.25rem' }}>
                                <button
                                    className={`btn-v ${activeTab === 'X' ? 'active' : ''}`}
                                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                                    onClick={() => setActiveTab('X')}
                                >
                                    Vật dẫn X ({pointsX.length})
                                </button>
                                <button
                                    className={`btn-v ${activeTab === 'Y' ? 'active' : ''}`}
                                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                                    onClick={() => setActiveTab('Y')}
                                >
                                    Vật dẫn Y ({pointsY.length})
                                </button>
                            </div>
                        </div>

                        {/* Interactive SVG I-U Chart */}
                        <div className="graph-canvas-container" style={{ marginBottom: '0.75rem' }}>
                            <div
                                style={{
                                    fontSize: '0.75rem',
                                    color: '#94a3b8',
                                    alignSelf: 'flex-start',
                                    marginBottom: '0.3rem',
                                }}
                            >
                                Đồ thị I (mA) theo U (V) — Định luật Ohm:
                            </div>
                            <svg
                                width={graphWidth}
                                height={graphHeight}
                                style={{ background: '#090d16', borderRadius: '4px' }}
                            >
                                {/* Axes */}
                                <line
                                    x1={padding}
                                    y1={graphHeight - padding}
                                    x2={graphWidth - 10}
                                    y2={graphHeight - padding}
                                    stroke="#475569"
                                    strokeWidth="1.5"
                                />
                                <line
                                    x1={padding}
                                    y1={graphHeight - padding}
                                    x2={padding}
                                    y2={10}
                                    stroke="#475569"
                                    strokeWidth="1.5"
                                />
                                <text
                                    x={graphWidth - 20}
                                    y={graphHeight - padding - 6}
                                    fill="#94a3b8"
                                    fontSize="10"
                                >
                                    U (V)
                                </text>
                                <text x={padding + 5} y={15} fill="#94a3b8" fontSize="10">
                                    I (mA)
                                </text>

                                {/* Grid lines */}
                                {[2, 4, 6, 8, 10].map((v) => {
                                    const { x } = toSvgCoords(v, 0);
                                    return (
                                        <g key={v}>
                                            <line
                                                x1={x}
                                                y1={graphHeight - padding}
                                                x2={x}
                                                y2={10}
                                                stroke="#1e293b"
                                                strokeDasharray="2,2"
                                            />
                                            <text
                                                x={x}
                                                y={graphHeight - padding + 14}
                                                fill="#64748b"
                                                fontSize="9"
                                                textAnchor="middle"
                                            >
                                                {v}
                                            </text>
                                        </g>
                                    );
                                })}

                                {/* Theoretical reference slopes */}
                                {/* Line X: R=20 => I(10V) = 500 mA */}
                                {(() => {
                                    const p0 = toSvgCoords(0, 0);
                                    const pX = toSvgCoords(10, 500);
                                    const pY = toSvgCoords(10, 100);
                                    return (
                                        <>
                                            <line
                                                x1={p0.x}
                                                y1={p0.y}
                                                x2={pX.x}
                                                y2={pX.y}
                                                stroke="#f87171"
                                                strokeWidth="1.5"
                                                strokeDasharray="3,3"
                                                opacity="0.6"
                                            />
                                            <line
                                                x1={p0.x}
                                                y1={p0.y}
                                                x2={pY.x}
                                                y2={pY.y}
                                                stroke="#60a5fa"
                                                strokeWidth="1.5"
                                                strokeDasharray="3,3"
                                                opacity="0.6"
                                            />
                                        </>
                                    );
                                })()}

                                {/* Plotted measurement dots for Conductor X */}
                                {pointsX.map((pt, idx) => {
                                    const { x, y } = toSvgCoords(
                                        pt.measuredVoltageV,
                                        pt.measuredCurrentMA,
                                    );
                                    return (
                                        <circle
                                            key={`x_${idx}`}
                                            cx={x}
                                            cy={y}
                                            r="4"
                                            fill="#ef4444"
                                            stroke="#ffffff"
                                            strokeWidth="1"
                                        />
                                    );
                                })}

                                {/* Plotted measurement dots for Conductor Y */}
                                {pointsY.map((pt, idx) => {
                                    const { x, y } = toSvgCoords(
                                        pt.measuredVoltageV,
                                        pt.measuredCurrentMA,
                                    );
                                    return (
                                        <circle
                                            key={`y_${idx}`}
                                            cx={x}
                                            cy={y}
                                            r="4"
                                            fill="#3b82f6"
                                            stroke="#ffffff"
                                            strokeWidth="1"
                                        />
                                    );
                                })}
                            </svg>
                            <div
                                style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    fontSize: '0.7rem',
                                    marginTop: '0.3rem',
                                    color: '#94a3b8',
                                }}
                            >
                                <span style={{ color: '#ef4444' }}>● Conductor X (20 Ω)</span>
                                <span style={{ color: '#3b82f6' }}>● Conductor Y (100 Ω)</span>
                            </div>
                        </div>

                        {/* Measurement Data Table */}
                        <div className="data-table-container">
                            <table className="ohms-table">
                                <thead>
                                    <tr>
                                        <th style={{ textAlign: 'center' }}>#</th>
                                        <th>U (V)</th>
                                        <th>I (mA)</th>
                                        <th>R = U/I (Ω)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activePoints.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                style={{
                                                    textAlign: 'center',
                                                    color: '#64748b',
                                                    padding: '1rem',
                                                }}
                                            >
                                                {isVi
                                                    ? 'Chưa có số liệu. Bấm "Ghi số liệu" để lưu điểm đo.'
                                                    : 'No data recorded yet.'}
                                            </td>
                                        </tr>
                                    ) : (
                                        activePoints.map((p, idx) => (
                                            <tr key={idx}>
                                                <td
                                                    style={{
                                                        textAlign: 'center',
                                                        color: '#94a3b8',
                                                    }}
                                                >
                                                    {idx + 1}
                                                </td>
                                                <td style={{ color: '#fbbf24', fontWeight: 600 }}>
                                                    {p.measuredVoltageV.toFixed(2)}
                                                </td>
                                                <td style={{ color: '#38bdf8' }}>
                                                    {p.measuredCurrentMA.toFixed(1)}
                                                </td>
                                                <td style={{ color: '#a78bfa', fontWeight: 600 }}>
                                                    {p.calculatedResistanceOhm.toFixed(1)}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OhmsLawWorkspace;
