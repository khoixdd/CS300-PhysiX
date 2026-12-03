import './ohms-law-workspace.css';

import {
    AlertCircle,
    ArrowLeft,
    BarChart3,
    Check,
    CheckCircle2,
    ChevronRight,
    Circle,
    FlaskConical,
    Info,
    Lightbulb,
    PlusCircle,
    RotateCcw,
    Sparkles,
    Undo2,
    X as XIcon,
    Zap,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';

import LanguageSwitcher from '@/components/lab/LanguageSwitcher';
import Modal from '@/components/lab/Modal';
import { useLocale } from '@/content/localize';
import {
    type ConductorId,
    FAULT_DESCRIPTIONS,
    GUIDED_STEP_COUNT,
    OHMS_LAW_STEPS,
    type OhmsLawSnapshot,
    POINTS_PER_SERIES,
    seriesPoints,
    TARGET_VOLTAGE_POINTS,
} from '@/experiments/ohms-law';
import OhmsLawAssistant from '@/features/ai-assistant/OhmsLawAssistant';
import { OhmsLawLabScene } from '@/rendering/scenes/OhmsLawLabScene';
import { getOhmsLawSimulation, useOhmsLawStore } from '@/store/useOhmsLawStore';
import { useWorksheetStore } from '@/store/useWorksheetStore';

import OhmsIUPlot from './OhmsIUPlot';
import { issueText, noticeText, requirementText } from './ohmsLawCopy';
import OhmsSeriesTable from './OhmsSeriesTable';

export const OhmsLawWorkspace: React.FC = () => {
    const { mode } = useParams<{ mode?: string }>();
    const isGuided = mode !== 'open';
    const navigate = useNavigate();
    const isUnlocked = useWorksheetStore((state) => state.isExperimentUnlocked('ohms-law'));
    const restartGuided = useOhmsLawStore((state) => state.restartGuided);

    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const tr = (en: string, vi: string) => (isVi ? vi : en);

    // One session simulation keeps the readings while moving to Results and back.
    const sim = getOhmsLawSimulation();
    const [snapshot, setSnapshot] = useState<OhmsLawSnapshot>(() => sim.getSnapshot());
    const [tabChoice, setTabChoice] = useState<{ when: ConductorId; tab: ConductorId } | null>(
        null,
    );
    const [confirmReset, setConfirmReset] = useState(false);
    // Level 2 assistant beside the bench (NFR-U8); advisory only.
    const [assistant, setAssistant] = useState(false);

    useEffect(() => {
        if (isGuided || isUnlocked) sim.setMode(isGuided ? 'guided' : 'open');
    }, [sim, isGuided, isUnlocked]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const unsubscribe = sim.subscribe((next) => setSnapshot(next));
        return () => unsubscribe();
    }, [sim]);

    // Protect direct navigation to Open Lab if locked
    if (!isGuided && !isUnlocked) {
        return <Navigate to="/experiments/ohms-law" replace />;
    }

    const analysis = snapshot.analysis;
    const activeFault = FAULT_DESCRIPTIONS[analysis.faultCode];
    const step = OHMS_LAW_STEPS[snapshot.guidedStep - 1] ?? OHMS_LAW_STEPS[0];
    const lastStep = snapshot.guidedStep >= GUIDED_STEP_COUNT;
    const activeTab =
        tabChoice && tabChoice.when === snapshot.conductor ? tabChoice.tab : snapshot.conductor;
    const countOf = (id: ConductorId) => seriesPoints(snapshot.recordedPoints, id).length;
    const canRecord = snapshot.recordBlock === null;
    // AF8: while a row is provisional the bench is locked until Confirm or Measure again.
    const provisional = snapshot.provisionalPoint;
    const pendingLock = provisional !== null;
    const lockTitle = pendingLock
        ? tr(
              'Confirm or measure again before changing the apparatus.',
              'Xác nhận hoặc đo lại trước khi thay đổi dụng cụ.',
          )
        : undefined;
    const calculatedR =
        analysis.currentA > 0 ? (analysis.voltageV / analysis.currentA).toFixed(1) : '—';
    const FaultIcon =
        activeFault.severity === 'danger'
            ? AlertCircle
            : activeFault.severity === 'success'
              ? CheckCircle2
              : Info;
    const conductorLabel = (id: ConductorId) =>
        id === 'X'
            ? tr('Conductor X (20 Ω)', 'Vật dẫn X (20 Ω)')
            : tr('Conductor Y (100 Ω)', 'Vật dẫn Y (100 Ω)');
    const hasRecords = snapshot.recordedPoints.length > 0 || (isGuided && snapshot.guidedStep > 1);
    const resultsPath = `/results/ohms-law/${isGuided ? 'guided' : 'open'}`;
    const checks = snapshot.readiness.checks;
    const checkItems: [boolean, string][] = [
        [
            checks.noShortCircuit,
            tr('No short circuit or bypass wire', 'Không đoản mạch, không dây nối tắt'),
        ],
        [
            checks.loopComplete,
            tr(
                'Main loop closed through K and the conductor',
                'Mạch chính khép kín qua khóa K và vật dẫn',
            ),
        ],
        [checks.ammeterInSeries, tr('Ammeter in series', 'Ampe kế mắc nối tiếp')],
        [
            checks.voltmeterInParallel,
            tr('Voltmeter across the conductor', 'Vôn kế mắc song song với vật dẫn'),
        ],
        [checks.polarityCorrect, tr('Voltmeter polarity correct', 'Vôn kế đúng cực')],
    ];

    const doReset = () => {
        if (isGuided) restartGuided();
        else sim.resetExperiment();
        setConfirmReset(false);
    };

    return (
        <main className={`ohms-workspace${assistant ? ' assistant-open' : ''}`}>
            <header className="ohms-header">
                <Link
                    to="/experiments/ohms-law"
                    className="back-link"
                    title={tr('Back to introduction', 'Quay lại phần giới thiệu')}
                >
                    <ArrowLeft size={16} />
                    <span className="ohms-back-label">{tr('Introduction', 'Giới thiệu')}</span>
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
                                'Grade 11 Physics · Lesson 23',
                                'Vật lí 11 · Bài 23 · Kết nối tri thức với cuộc sống',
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
                        className="button dark small-button ohms-assistant-trigger"
                        aria-expanded={assistant}
                        onClick={() => setAssistant((open) => !open)}
                    >
                        <Sparkles size={15} aria-hidden="true" />
                        <span>{tr('Lab assistant', 'Trợ lý thí nghiệm')}</span>
                    </button>
                    <button
                        className="button secondary small-button"
                        onClick={() => (hasRecords ? setConfirmReset(true) : doReset())}
                    >
                        <RotateCcw size={14} />
                        {isGuided
                            ? tr('Restart attempt', 'Làm lại từ đầu')
                            : tr('Reset Bench', 'Đặt lại bàn thí nghiệm')}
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
                        {snapshot.notice && (
                            <div className="ohms-notice" role="alert">
                                <AlertCircle size={17} aria-hidden="true" />
                                <p>{noticeText(snapshot.notice, isVi)}</p>
                                <button
                                    className="icon-button"
                                    aria-label={tr('Dismiss message', 'Đóng thông báo')}
                                    onClick={() => sim.dismissNotice()}
                                >
                                    <XIcon size={15} />
                                </button>
                            </div>
                        )}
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
                                {tr('Wiring & circuit check', 'Nối dây & kiểm tra mạch')}
                            </span>
                            <ul>
                                <li>
                                    {tr(
                                        'Click 2 terminals on the bench to connect a wire; click a wire to remove it.',
                                        'Nhấp lần lượt 2 chốt cắm trên bàn để nối dây; nhấp vào dây để gỡ.',
                                    )}
                                </li>
                                <li>
                                    {tr(
                                        'Wires and the conductor can only change while switch K is open.',
                                        'Chỉ nối/tháo dây và đổi vật dẫn khi khóa K đang mở.',
                                    )}
                                </li>
                            </ul>
                            <ul
                                className="ohms-checklist"
                                aria-label={tr('Circuit check', 'Kiểm tra mạch')}
                            >
                                {checkItems.map(([ok, text]) => (
                                    <li key={text} className={ok ? 'is-ok' : 'is-bad'}>
                                        {ok ? <Check size={13} /> : <XIcon size={13} />}
                                        {text}
                                    </li>
                                ))}
                            </ul>
                            {!snapshot.readiness.ready && snapshot.wires.length > 0 && (
                                <p className="ohms-check-issue">
                                    {tr('To fix: ', 'Cần sửa: ')}
                                    {issueText(snapshot.readiness.issue, isVi)}.
                                </p>
                            )}
                            <div className="ohms-button-row">
                                <button
                                    className="button secondary small-button"
                                    disabled={snapshot.switchClosed || pendingLock}
                                    title={lockTitle}
                                    onClick={() => sim.autoWire()}
                                >
                                    {tr('Auto-wire', 'Nối dây mẫu')}
                                </button>
                                <button
                                    className="button secondary small-button"
                                    disabled={snapshot.switchClosed || pendingLock}
                                    title={lockTitle}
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
                                <span className="ohms-step-count">
                                    {snapshot.guidedStep}/{GUIDED_STEP_COUNT}
                                </span>
                            </div>
                            <ol className="ohms-step-list">
                                {OHMS_LAW_STEPS.map((s) => {
                                    const state =
                                        s.stepIndex < snapshot.guidedStep
                                            ? 'is-done'
                                            : s.stepIndex === snapshot.guidedStep
                                              ? 'is-current'
                                              : 'is-locked';
                                    return (
                                        <li
                                            key={s.stepIndex}
                                            className={state}
                                            aria-current={
                                                state === 'is-current' ? 'step' : undefined
                                            }
                                        >
                                            <span className="ohms-step-dot" aria-hidden="true">
                                                {state === 'is-done' ? (
                                                    <Check size={12} />
                                                ) : state === 'is-current' ? (
                                                    s.stepIndex
                                                ) : (
                                                    <Circle size={8} />
                                                )}
                                            </span>
                                            {isVi ? s.titleVi : s.titleEn}
                                        </li>
                                    );
                                })}
                            </ol>
                            <h2>
                                {tr('Step', 'Bước')} {step.stepIndex}:{' '}
                                {isVi ? step.titleVi : step.titleEn}
                            </h2>
                            <p>{isVi ? step.instructionVi : step.instructionEn}</p>
                            <p className="ohms-step-hint">
                                <Lightbulb size={13} aria-hidden="true" />
                                {isVi ? step.hintVi : step.hintEn}
                            </p>
                            {snapshot.guidedLocked ? (
                                <div className="ohms-complete">
                                    <strong>
                                        <CheckCircle2 size={16} />
                                        {tr('Guided attempt passed', 'Đã hoàn thành bài thực hành')}
                                    </strong>
                                    <Link to={resultsPath} className="button secondary full-width">
                                        <BarChart3 size={15} />
                                        {tr('View results', 'Xem kết quả')}
                                    </Link>
                                    <Link
                                        to="/lab/ohms-law/open"
                                        className="button primary full-width"
                                    >
                                        {tr('Enter Open Lab', 'Vào phòng thí nghiệm mở')}
                                        <ChevronRight size={15} />
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <p
                                        className={`ohms-step-status ${snapshot.stepCompleted ? 'is-ok' : ''}`}
                                        role="status"
                                    >
                                        {snapshot.stepCompleted
                                            ? lastStep
                                                ? tr(
                                                      'Measurements complete. Continue to results and conclusions.',
                                                      'Đã đo xong. Chuyển sang phần kết quả và kết luận.',
                                                  )
                                                : tr(
                                                      'Step complete. Select Next step.',
                                                      'Đã xong bước này. Bấm "Tiếp theo".',
                                                  )
                                            : requirementText(snapshot.stepRequirement, isVi)}
                                    </p>
                                    <div className="ohms-step-nav">
                                        {lastStep ? (
                                            <button
                                                className="button primary small-button full-width"
                                                disabled={!snapshot.stepCompleted || pendingLock}
                                                title={lockTitle}
                                                onClick={() => navigate(resultsPath)}
                                            >
                                                <BarChart3 size={15} />
                                                {tr(
                                                    'Results & conclusions',
                                                    'Xem kết quả & kết luận',
                                                )}
                                            </button>
                                        ) : (
                                            <button
                                                className={`button small-button full-width ${snapshot.stepCompleted ? 'primary' : 'secondary'}`}
                                                disabled={!snapshot.stepCompleted || pendingLock}
                                                title={lockTitle}
                                                onClick={() => sim.advanceStep()}
                                            >
                                                {tr('Next step', 'Tiếp theo')}
                                                <ChevronRight size={15} />
                                            </button>
                                        )}
                                    </div>
                                </>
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
                                    'Explore freely: any source setting from 0 to 12 V, your own wiring, conductor X or Y. Open K before rewiring. Open Lab records are kept separate from Guided progress.',
                                    'Khám phá tự do: chỉnh nguồn 0–12 V, tự nối dây, đổi vật dẫn X hoặc Y. Ngắt khóa K trước khi sửa mạch. Số liệu thí nghiệm mở được lưu riêng với bài thực hành có hướng dẫn.',
                                )}
                            </p>
                            <div className="ohms-step-nav">
                                <Link
                                    to="/lab/ohms-law/guided"
                                    className="button secondary small-button"
                                >
                                    {tr('Guided Mode', 'Về Hướng dẫn')}
                                </Link>
                                <Link to={resultsPath} className="button primary small-button">
                                    <BarChart3 size={15} />
                                    {tr('Results', 'Kết quả')}
                                </Link>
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
                        {snapshot.nextTargetVoltageV !== null && (
                            <p className="ohms-next-target">
                                {tr('Next planned setting:', 'Mức điện áp cần đo tiếp:')}{' '}
                                <strong>{snapshot.nextTargetVoltageV.toFixed(0)} V</strong>
                            </p>
                        )}
                        <div
                            className="ohms-segmented"
                            role="group"
                            aria-label={tr('Voltage presets', 'Mức điện áp')}
                        >
                            {[0, ...TARGET_VOLTAGE_POINTS].map((v) => (
                                <button
                                    key={v}
                                    className={[
                                        Math.abs(snapshot.voltageSupplyV - v) < 0.05
                                            ? 'is-active'
                                            : '',
                                        snapshot.nextTargetVoltageV === v ? 'is-target' : '',
                                    ].join(' ')}
                                    aria-pressed={Math.abs(snapshot.voltageSupplyV - v) < 0.05}
                                    disabled={pendingLock}
                                    title={lockTitle}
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
                            disabled={pendingLock}
                            title={lockTitle}
                            onChange={(e) => sim.setVoltageSupply(parseFloat(e.target.value))}
                        />
                        <div className="ohms-toggle-grid">
                            <button
                                className={`button ${snapshot.switchClosed ? 'secondary ohms-switch-closed' : 'primary'}`}
                                aria-pressed={snapshot.switchClosed}
                                disabled={pendingLock}
                                title={lockTitle}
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
                                disabled={pendingLock}
                                title={
                                    lockTitle ??
                                    tr(
                                        'Change conductor (K open, source at 0 V)',
                                        'Đổi vật dẫn (khóa K mở, nguồn 0 V)',
                                    )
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
                                disabled={pendingLock}
                                onChange={() => sim.toggleRealisticMeters()}
                            />
                            {tr(
                                'Realistic meter internal resistance',
                                'Mô phỏng điện trở trong thực tế của đồng hồ (R_A = 0.05 Ω, R_V = 10 MΩ)',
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
                                <dt>{tr('Voltage U (voltmeter)', 'Hiệu điện thế U (vôn kế)')}</dt>
                                <dd className="value-volt">
                                    {analysis.voltageV.toFixed(2)}
                                    <small>V</small>
                                </dd>
                            </div>
                            <div>
                                <dt>{tr('Current I (ammeter)', 'Cường độ I (ampe kế)')}</dt>
                                <dd className="value-amp">
                                    {analysis.currentMA.toFixed(1)}
                                    <small>mA</small>
                                </dd>
                                <span className="ohms-reading-note">
                                    {analysis.currentA.toFixed(4)} A
                                </span>
                            </div>
                            <div>
                                <dt>{tr('Ratio U/I', 'Tỉ số U/I')}</dt>
                                <dd className="value-ohm">
                                    {calculatedR}
                                    <small>Ω</small>
                                </dd>
                            </div>
                            <div>
                                <dt>{tr('Power P = U·I', 'Công suất tiêu thụ')}</dt>
                                <dd className="value-watt">
                                    {(analysis.powerW * 1000).toFixed(0)}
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
                            {tr('Record trial', 'Ghi số liệu')}
                        </button>
                        {snapshot.recordBlock && !pendingLock && (
                            <p className="ohms-record-reason">
                                {noticeText(snapshot.recordBlock, isVi)}
                            </p>
                        )}
                        {provisional && (
                            <div className="ohms-provisional" role="status" aria-live="polite">
                                <p>
                                    <strong>
                                        {tr('Provisional reading', 'Số liệu tạm')} ·{' '}
                                        {conductorLabel(provisional.conductor)}
                                    </strong>
                                    <span>
                                        {tr('Source', 'Nguồn')}{' '}
                                        {provisional.targetVoltageV.toFixed(1)} V · U ={' '}
                                        {provisional.measuredVoltageV.toFixed(2)} V · I ={' '}
                                        {provisional.measuredCurrentMA.toFixed(1)} mA
                                    </span>
                                    <small>
                                        {tr(
                                            'Not in the table yet. Confirm to keep it, or measure again to discard only this reading.',
                                            'Chưa được đưa vào bảng. Bấm "Xác nhận" để giữ, hoặc "Đo lại" để bỏ riêng số liệu này.',
                                        )}
                                    </small>
                                </p>
                                <div className="ohms-button-row">
                                    <button
                                        className="button primary small-button"
                                        onClick={() => sim.confirmProvisional()}
                                    >
                                        <Check size={14} />
                                        {tr('Confirm', 'Xác nhận')}
                                    </button>
                                    <button
                                        className="button secondary small-button"
                                        onClick={() => sim.measureAgain()}
                                    >
                                        <Undo2 size={14} />
                                        {tr('Measure again', 'Đo lại')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>

                    <section className="ohms-card">
                        <div className="ohms-card-heading">
                            <h2 className="ohms-card-title">
                                {tr('Data Table & I–U Graph', 'Bảng số liệu & Đồ thị I–U')}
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
                                        onClick={() =>
                                            setTabChoice({ when: snapshot.conductor, tab: id })
                                        }
                                    >
                                        {id} ({countOf(id)}
                                        {isGuided ? `/${POINTS_PER_SERIES}` : ''})
                                    </button>
                                ))}
                            </div>
                        </div>

                        <OhmsIUPlot points={snapshot.recordedPoints} isVi={isVi} />
                        <p className="ohms-table-title">{conductorLabel(activeTab)}</p>
                        <OhmsSeriesTable
                            points={snapshot.recordedPoints}
                            conductor={activeTab}
                            guided={isGuided}
                            isVi={isVi}
                            highlightNext={isGuided && activeTab === step.targetConductor}
                            provisional={provisional}
                            compact
                        />
                    </section>
                </aside>
            </div>

            {confirmReset && (
                <Modal
                    title={
                        isGuided
                            ? tr('Restart this Guided attempt?', 'Làm lại bài thực hành?')
                            : tr('Reset the bench?', 'Đặt lại bàn thí nghiệm?')
                    }
                    onClose={() => setConfirmReset(false)}
                >
                    <p>
                        {isGuided
                            ? tr(
                                  'This clears every recorded reading and conclusion of this Guided attempt and returns to step 1. An Open Lab unlock earned in this session is kept.',
                                  'Thao tác này xóa toàn bộ số liệu và câu trả lời của lần thực hành này và quay về bước 1. Quyền vào phòng thí nghiệm mở đã mở trong phiên này vẫn được giữ.',
                              )
                            : tr(
                                  'This restores the standard circuit and clears the Open Lab readings. Guided readings are not affected.',
                                  'Thao tác này lắp lại mạch chuẩn và xóa số liệu thí nghiệm mở. Số liệu bài có hướng dẫn không bị ảnh hưởng.',
                              )}
                    </p>
                    <div className="modal-actions">
                        <button className="button secondary" onClick={() => setConfirmReset(false)}>
                            {tr('Cancel', 'Hủy')}
                        </button>
                        <button className="button primary" onClick={doReset}>
                            {isGuided ? tr('Restart', 'Làm lại') : tr('Reset', 'Đặt lại')}
                        </button>
                    </div>
                </Modal>
            )}
            {assistant && (
                <OhmsLawAssistant
                    snapshot={snapshot}
                    guided={isGuided}
                    onClose={() => setAssistant(false)}
                />
            )}
        </main>
    );
};

export default OhmsLawWorkspace;
