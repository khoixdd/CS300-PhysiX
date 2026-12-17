import './ohms-law-workspace.css';

import {
    AlertCircle,
    ArrowLeft,
    BarChart3,
    Check,
    CheckCircle2,
    ChevronRight,
    Gauge,
    Info,
    Lightbulb,
    PlugZap,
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
import {
    InstructionGuide,
    LabHeader,
    LabWorkspace,
    ProgressStrip,
    StageBar,
    StageHint,
    StageToolbar,
} from '@/components/lab/workspace/LabWorkspace';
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

import OhmsDiagram from './OhmsDiagram';
import { guidedCue, nextTerminal, remainingConnections } from './ohmsGuidance';
import OhmsIUPlot from './OhmsIUPlot';
import { noticeText, problemCopy, requirementText } from './ohmsLawCopy';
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
    const [labels, setLabels] = useState(true);
    const [resetView, setResetView] = useState(0);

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

    const cue = isGuided ? guidedCue(snapshot, isVi) : null;
    const remaining = cue?.target === 'wire' ? remainingConnections(snapshot) : [];
    const target = cue?.target;
    const highlight = (name: string) => target === name || undefined;
    const cueAnchor = React.useRef<HTMLDivElement>(null);
    useEffect(() => {
        const field = cueAnchor.current?.querySelector<HTMLElement>('[data-ohms-target]');
        if (!field) return;
        const panel = field.closest('.lab-panel-body');
        if (!panel) return;
        const bounds = field.getBoundingClientRect(),
            area = panel.getBoundingClientRect();
        if (bounds.bottom > area.bottom - 12 || bounds.top < area.top + 12)
            panel.scrollTop += bounds.top - area.top - area.height / 2 + bounds.height / 2;
    }, [target, assistant]);

    // Protect direct navigation to Open Lab if locked
    if (!isGuided && !isUnlocked) {
        return <Navigate to="/experiments/ohms-law" replace />;
    }

    const analysis = snapshot.analysis;
    const readiness = snapshot.readiness;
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
    const conductorLabel = (id: ConductorId) =>
        id === 'X'
            ? tr('Conductor X (20 Ω)', 'Vật dẫn X (20 Ω)')
            : tr('Conductor Y (100 Ω)', 'Vật dẫn Y (100 Ω)');
    const hasRecords = snapshot.recordedPoints.length > 0 || (isGuided && snapshot.guidedStep > 1);
    const resultsPath = `/results/ohms-law/${isGuided ? 'guided' : 'open'}`;
    const checks = readiness.checks;
    const checkItems: [boolean, string][] = [
        [
            checks.noShortCircuit,
            tr(
                'No short circuit, bypass wire or meter in parallel',
                'Không đoản mạch, không dây nối tắt, không mắc ampe kế song song',
            ),
        ],
        [
            checks.loopComplete,
            tr(
                'Main loop closed: source → K → ammeter → conductor → source',
                'Mạch chính khép kín: nguồn → K → ampe kế → vật dẫn → nguồn',
            ),
        ],
        [checks.ammeterInSeries, tr('Ammeter in series', 'Ampe kế mắc nối tiếp')],
        [
            checks.ammeterPolarityCorrect,
            tr('Current enters the ammeter at red (+)', 'Dòng điện đi vào ampe kế ở chốt + (đỏ)'),
        ],
        [
            checks.voltmeterInParallel,
            tr('Voltmeter across the conductor', 'Vôn kế mắc song song với vật dẫn'),
        ],
        [
            checks.polarityCorrect,
            tr(
                'Voltmeter red (+) on the conductor’s + side',
                'Chốt + (đỏ) của vôn kế ở phía + của vật dẫn',
            ),
        ],
    ];

    // One status for the bench: the first wiring problem with its fix, or the
    // circuit state once the wiring is correct.
    const status = (() => {
        if (readiness.problem) {
            const copy = problemCopy(readiness.problem, isVi);
            return {
                tone: copy.severity,
                title: copy.title,
                text: copy.explanation,
                hint: copy.fix,
            };
        }
        if (analysis.faultCode === 'SWITCH_OPEN')
            return {
                tone: 'info' as const,
                title: tr('Wiring correct · switch K is open', 'Mạch nối đúng · khóa K đang mở'),
                text: tr(
                    'No current flows while K is open (I = 0 mA).',
                    'Khi khóa K mở, chưa có dòng điện (I = 0 mA).',
                ),
                hint: tr(
                    'Close K (click the knife switch or Close Switch) when the step asks you to measure.',
                    'Đóng khóa K (nhấp cầu dao hoặc nút "Đóng khóa K") khi bước thực hành yêu cầu đo.',
                ),
            };
        if (analysis.faultCode === 'NONE')
            return {
                tone: 'success' as const,
                title: tr('Circuit closed and working', 'Mạch kín, hoạt động tốt'),
                text: `U = ${analysis.voltageV.toFixed(2)} V · I = ${analysis.currentMA.toFixed(1)} mA`,
                hint: tr(
                    'Set the source to the planned voltage, then Record trial.',
                    'Chỉnh nguồn đến mức điện áp cần đo rồi bấm "Ghi số liệu".',
                ),
            };
        const fault = FAULT_DESCRIPTIONS[analysis.faultCode];
        return {
            tone: fault.severity,
            title: isVi ? fault.titleVi : fault.titleEn,
            text: isVi ? fault.descriptionVi : fault.descriptionEn,
            hint: isVi ? fault.remediationVi : fault.remediationEn,
        };
    })();
    const StatusIcon =
        status.tone === 'danger'
            ? AlertCircle
            : status.tone === 'success'
              ? CheckCircle2
              : status.tone === 'warning'
                ? AlertCircle
                : Info;

    const doReset = () => {
        if (isGuided) restartGuided();
        else sim.resetExperiment();
        setConfirmReset(false);
    };

    const header = (
        <LabHeader
            back={
                <Link
                    to="/experiments/ohms-law"
                    className="back-link"
                    title={tr('Back to introduction', 'Quay lại phần giới thiệu')}
                >
                    <ArrowLeft size={16} />
                    <span className="ohms-back-label">{tr('Introduction', 'Giới thiệu')}</span>
                </Link>
            }
            title={tr(
                'Ohm’s Law — Circuit & Resistance Measurement',
                'Định luật Ohm — Đo điện trở vật dẫn',
            )}
            subtitle={tr(
                'Grade 11 Physics · Lesson 23',
                'Vật lí 11 · Bài 23 · Kết nối tri thức với cuộc sống',
            )}
            mode={
                isGuided
                    ? tr('Guided Lab', 'Thực hành có hướng dẫn')
                    : tr('Open Lab', 'Phòng thí nghiệm mở')
            }
            openMode={!isGuided}
            actionsClassName="ohms-header-actions"
            actions={
                <>
                    <LanguageSwitcher />
                    <button
                        className="button dark small-button ohms-assistant-trigger"
                        aria-label={tr('Lab assistant', 'Trợ lý thí nghiệm')}
                        title={tr('Lab assistant', 'Trợ lý thí nghiệm')}
                        aria-expanded={assistant}
                        onClick={() => setAssistant((open) => !open)}
                    >
                        <Sparkles size={15} aria-hidden="true" />
                        <span>{tr('Assistant', 'Trợ lý')}</span>
                    </button>
                </>
            }
        />
    );

    const banner = isGuided ? (
        <ProgressStrip
            label={tr('Guided procedure progress', 'Tiến độ các bước thực hành')}
            eyebrow={tr('GUIDED PROCEDURE', 'CÁC BƯỚC THỰC HÀNH')}
            counter={`${tr('Step', 'Bước')} ${snapshot.guidedStep}`}
            total={GUIDED_STEP_COUNT}
            items={OHMS_LAW_STEPS.map((s) => ({
                key: s.stepIndex,
                marker: s.stepIndex,
                label: `${tr('Step', 'Bước')} ${s.stepIndex}: ${isVi ? s.titleVi : s.titleEn}`,
                state:
                    snapshot.guidedLocked || s.stepIndex < snapshot.guidedStep
                        ? 'done'
                        : s.stepIndex === snapshot.guidedStep
                          ? 'current'
                          : 'todo',
            }))}
            aside={
                <div className="ohms-series-progress">
                    {(['X', 'Y'] as const).map((id) => (
                        <span key={id} className={`ohms-series-chip is-${id.toLowerCase()}`}>
                            {conductorLabel(id)}:{' '}
                            <b>
                                {countOf(id)}/{POINTS_PER_SERIES}
                            </b>
                        </span>
                    ))}
                </div>
            }
        />
    ) : (
        <div className="open-lab-banner">
            <span className="mode-badge open-mode">OPEN LAB</span>
            <p>
                {tr(
                    'Your circuit, your settings. Guided readings are kept separately.',
                    'Mạch của bạn, thông số của bạn. Số liệu bài có hướng dẫn được lưu riêng.',
                )}
            </p>
        </div>
    );

    const guideLabels = {
        steps: tr('What to do', 'Cần làm'),
        where: tr('Where to interact', 'Thao tác ở đâu'),
        expect: tr('Expected result', 'Kết quả mong đợi'),
        mistakes: tr('Common mistakes', 'Lỗi thường gặp'),
    };

    const wiringTip = tr(
        'Open K before editing. Select two terminals to connect them, or select a wire to remove it.',
        'Ngắt khóa K để sửa mạch. Bấm hai chốt để nối, bấm dây để gỡ.',
    );
    const wiringChecklist = (
        <details className="lab-instruction-details">
            <summary>{tr('Wiring checklist', 'Kiểm tra từng kết nối')}</summary>
            <ul className="ohms-checklist" aria-label={tr('Circuit check', 'Kiểm tra mạch')}>
                {checkItems.map(([ok, text]) => (
                    <li key={text} className={ok ? 'is-ok' : 'is-bad'}>
                        {ok ? <Check size={13} /> : <XIcon size={13} />}
                        {text}
                    </li>
                ))}
            </ul>
        </details>
    );
    const firstStep = snapshot.guidedStep === 1;
    const circuitCheck = (
        <section className="lab-card ohms-wiring" aria-label={tr('Circuit check', 'Kiểm tra mạch')}>
            <div className="lab-card-heading">
                <h2 className="lab-card-title">
                    <PlugZap size={16} />
                    {tr('Wiring & circuit check', 'Nối dây & kiểm tra mạch')}
                </h2>
            </div>
            <p className="ohms-rules">{wiringTip}</p>

            {wiringChecklist}
        </section>
    );

    const circuitStatus = (
        <div
            className={`stage-message tone-${status.tone} ohms-status`}
            role="status"
            aria-live="polite"
        >
            <StatusIcon size={18} aria-hidden="true" />
            <div>
                <strong>{status.title}</strong>
                <p>{status.text}</p>
                <p className="ohms-status-hint">
                    <Lightbulb size={13} aria-hidden="true" />
                    {status.hint}
                </p>
            </div>
        </div>
    );
    const stepTitle = [
        tr('Wire and check conductor X', 'Nối dây và kiểm tra mạch với vật dẫn X'),
        tr('Check the circuit', 'Kiểm tra mạch'),
        tr('Measure conductor X', 'Đo vật dẫn X'),
        tr('Switch to conductor Y', 'Đổi sang vật dẫn Y'),
        tr('Measure conductor Y', 'Đo vật dẫn Y'),
        tr('Finish measuring', 'Kết thúc đo'),
    ][step.stepIndex - 1];
    const diagram = <OhmsDiagram snapshot={snapshot} isVi={isVi} />;
    const instructionPanel = isGuided ? (
        <>
            <section className="ohms-step" aria-label={tr('Current step', 'Bước hiện tại')}>
                <h2>
                    {tr('Step', 'Bước')} {step.stepIndex}: {stepTitle}
                </h2>
                {firstStep && <p className="ohms-current-action">{wiringTip}</p>}
                {cue && !(firstStep && target === 'wire' && remaining.length > 0) && (
                    <p className="ohms-current-action" aria-live="polite">
                        {target === 'wire' && !remaining.length
                            ? tr('Check the wiring below.', 'Kiểm tra lỗi nối dây bên dưới.')
                            : cue.text}
                    </p>
                )}
            </section>
            {target === 'wire' && !remaining.length && circuitStatus}
            {diagram}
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
                    <Link to="/lab/ohms-law/open" className="button primary full-width">
                        {tr('Enter Open Lab', 'Vào phòng thí nghiệm mở')}
                        <ChevronRight size={15} />
                    </Link>
                </div>
            ) : (
                <details className="lab-instruction-details">
                    <summary>{tr('Detailed instructions', 'Hướng dẫn chi tiết')}</summary>
                    <p>{isVi ? step.instructionVi : step.instructionEn}</p>
                    <InstructionGuide
                        content={isVi ? step.guide.vi : step.guide.en}
                        labels={guideLabels}
                    />
                </details>
            )}
            {firstStep ? (
                wiringChecklist
            ) : target === 'wire' ? (
                circuitCheck
            ) : (
                <details className="lab-instruction-details">
                    <summary>{tr('Check wiring', 'Kiểm tra dây nối')}</summary>
                    {circuitStatus}
                    {circuitCheck}
                </details>
            )}
        </>
    ) : (
        <>
            <section className="ohms-step is-open">
                <span className="eyebrow">
                    {tr('Open Lab Workspace', 'Phòng thí nghiệm mở (Open Lab)')}
                </span>
                <p>
                    {tr(
                        'Explore freely: any source setting from 0 to 12 V, your own wiring, conductor X or Y. Open K before rewiring. Open Lab records are kept separate from Guided progress.',
                        'Khám phá tự do: chỉnh nguồn 0–12 V, tự nối dây, đổi vật dẫn X hoặc Y. Ngắt khóa K trước khi sửa mạch. Số liệu thí nghiệm mở được lưu riêng với bài thực hành có hướng dẫn.',
                    )}
                </p>
                <div className="ohms-step-nav">
                    <Link to="/lab/ohms-law/guided" className="button secondary small-button">
                        {tr('Guided Mode', 'Về Hướng dẫn')}
                    </Link>
                </div>
            </section>
            {diagram}
            {circuitStatus}
            {circuitCheck}
        </>
    );

    const controlPanel = (
        <div className="ohms-control-stack" ref={cueAnchor}>
            <section className="lab-card">
                <div className="lab-card-heading">
                    <h2 className="lab-card-title">
                        <Zap size={16} />
                        {tr('Power & Apparatus Controls', 'Nguồn và dụng cụ')}
                    </h2>
                </div>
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
                    data-ohms-target={highlight('voltage')}
                    role="group"
                    aria-label={tr('Voltage presets', 'Mức điện áp')}
                >
                    {[0, ...TARGET_VOLTAGE_POINTS].map((v) => (
                        <button
                            key={v}
                            className={[
                                Math.abs(snapshot.voltageSupplyV - v) < 0.05 ? 'is-active' : '',
                                (target === 'voltage'
                                    ? (snapshot.nextTargetVoltageV ?? 0)
                                    : snapshot.nextTargetVoltageV) === v
                                    ? 'is-target'
                                    : '',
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
                {/* Fine control only where any setting is allowed; Guided uses the planned presets. */}
                {!isGuided && (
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
                        aria-label={tr('Source voltage (fine)', 'Điện áp nguồn (chỉnh tinh)')}
                        onChange={(e) => sim.setVoltageSupply(parseFloat(e.target.value))}
                    />
                )}
                <div className="ohms-toggle-grid">
                    <button
                        className={`button ${snapshot.switchClosed ? 'secondary ohms-switch-closed' : 'primary'}`}
                        data-ohms-target={highlight('switch')}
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
                        data-ohms-target={highlight('conductor')}
                        onClick={() => sim.setConductor(snapshot.conductor === 'X' ? 'Y' : 'X')}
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
                        'Realistic meter internal resistance (R_A = 0.05 Ω, R_V = 10 MΩ)',
                        'Mô phỏng điện trở trong thực tế của đồng hồ (R_A = 0.05 Ω, R_V = 10 MΩ)',
                    )}
                </label>
            </section>

            <section className="lab-card">
                <div className="lab-card-heading">
                    <h2 className="lab-card-title">
                        <Gauge size={16} />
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
                        <span className="ohms-reading-note">{analysis.currentA.toFixed(4)} A</span>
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
                    data-ohms-target={highlight('record')}
                    disabled={!canRecord}
                    onClick={() => sim.recordCurrentPoint()}
                >
                    <PlusCircle size={16} />
                    {tr('Record trial', 'Ghi số liệu')}
                </button>
                {snapshot.recordBlock &&
                    !pendingLock &&
                    snapshot.recordBlock.code !== 'RECORD_NOT_IN_THIS_STEP' && (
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
                                {tr('Source', 'Nguồn')} {provisional.targetVoltageV.toFixed(1)} V ·
                                U = {provisional.measuredVoltageV.toFixed(2)} V · I ={' '}
                                {provisional.measuredCurrentMA.toFixed(1)} mA
                            </span>
                            <small>
                                {tr(
                                    'Confirm to save or measure again to discard.',
                                    'Xác nhận để lưu hoặc Đo lại để bỏ số đo này.',
                                )}
                            </small>
                        </p>
                        <div className="ohms-button-row">
                            <button
                                className="button primary small-button"
                                data-ohms-target={highlight('confirm')}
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

            <section className="lab-card">
                <div className="lab-card-heading">
                    <h2 className="lab-card-title">
                        <BarChart3 size={16} />
                        {tr('Data Table & I–U Graph', 'Bảng số liệu & Đồ thị I–U')}
                    </h2>
                    <div className="ohms-tabs" role="group" aria-label={tr('Conductor', 'Vật dẫn')}>
                        {(['X', 'Y'] as const).map((id) => (
                            <button
                                key={id}
                                className={activeTab === id ? 'is-active' : ''}
                                aria-pressed={activeTab === id}
                                onClick={() => setTabChoice({ when: snapshot.conductor, tab: id })}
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
            {cue &&
                ['switch', 'voltage', 'record', 'confirm', 'conductor'].includes(cue.target) && (
                    <span className="ohms-target-cue" aria-hidden="true">
                        {cue.text}
                    </span>
                )}
        </div>
    );

    const barStatus = !isGuided
        ? tr(
              'Open Lab: record any setting; readings stay separate from the Guided attempt.',
              'Phòng thí nghiệm mở: ghi ở mức tùy chọn; số liệu được lưu riêng với bài có hướng dẫn.',
          )
        : snapshot.guidedLocked
          ? tr('Guided attempt passed.', 'Đã hoàn thành bài thực hành.')
          : snapshot.stepCompleted
            ? lastStep
                ? tr(
                      'Measurements complete. Continue to results and conclusions.',
                      'Đã đo xong. Chuyển sang phần kết quả và kết luận.',
                  )
                : tr('Step complete. Select Next step.', 'Đã xong bước này. Bấm "Tiếp theo".')
            : target === 'wire' && remaining.length
              ? tr(
                    'Follow the highlighted terminals or use Auto-wire.',
                    'Nối theo gợi ý trên bàn hoặc bấm Nối dây mẫu.',
                )
              : snapshot.nextTargetVoltageV !== null && target !== 'wire'
                ? tr(
                      'Read U in volts and I in milliamps before recording.',
                      'Đọc U (V) và I (mA) trước khi ghi số liệu.',
                  )
                : requirementText(snapshot.stepRequirement, isVi);

    const resetLabel = isGuided
        ? tr('Restart attempt', 'Làm lại từ đầu')
        : tr('Reset Bench', 'Đặt lại bàn thí nghiệm');
    const stage = (
        <>
            <div className="lab-stage-view ohms-stage">
                <div className="scene-container ohms-scene">
                    <OhmsLawLabScene
                        portHint={
                            remaining.length
                                ? (active) => nextTerminal(remaining, active, isVi)
                                : undefined
                        }
                        simulation={sim}
                        snapshot={snapshot}
                        labels={labels}
                        resetView={resetView}
                        onToggleSwitch={() => sim.toggleSwitch()}
                        onSelectConductor={(c) => sim.setConductor(c)}
                    />
                </div>
                <StageToolbar
                    onResetView={() => setResetView((value) => value + 1)}
                    labels={labels}
                    onToggleLabels={() => setLabels((value) => !value)}
                />
                <StageHint />
                <div className="stage-overlay">
                    {snapshot.notice && (
                        <div className="stage-message tone-warning ohms-notice" role="alert">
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
                </div>
            </div>
            <StageBar
                status={
                    <>
                        <button
                            className="ohms-reset"
                            onClick={() => (hasRecords ? setConfirmReset(true) : doReset())}
                            aria-label={resetLabel}
                            title={resetLabel}
                        >
                            <RotateCcw size={15} />
                            <span>{resetLabel}</span>
                        </button>
                        <div className="ohms-wire-actions">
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
                        <span
                            className={`ohms-step-status ${snapshot.stepCompleted ? 'is-ok' : ''}`}
                        >
                            {barStatus}
                        </span>
                    </>
                }
            >
                {isGuided && !snapshot.guidedLocked && lastStep && (
                    <button
                        className="button primary"
                        disabled={!snapshot.stepCompleted || pendingLock}
                        title={lockTitle}
                        data-action-cue={target === 'results' ? cue?.text : undefined}
                        onClick={() => navigate(resultsPath)}
                    >
                        <BarChart3 size={15} />
                        {tr('Results & conclusions', 'Xem kết quả & kết luận')}
                    </button>
                )}
                {isGuided && !snapshot.guidedLocked && !lastStep && (
                    <button
                        className={`button ${snapshot.stepCompleted ? 'primary' : 'secondary'}`}
                        disabled={!snapshot.stepCompleted || pendingLock}
                        title={lockTitle}
                        data-action-cue={target === 'next' ? cue?.text : undefined}
                        onClick={() => sim.advanceStep()}
                    >
                        {tr('Next step', 'Tiếp theo')}
                        <ChevronRight size={15} />
                    </button>
                )}
                {!isGuided && (
                    <Link to={resultsPath} className="button primary">
                        <BarChart3 size={15} />
                        {tr('Results', 'Kết quả')}
                    </Link>
                )}
            </StageBar>
        </>
    );

    return (
        <LabWorkspace
            className="ohms-workspace"
            storageKey="ohms-law"
            assistantOpen={assistant}
            header={header}
            banner={banner}
            left={{
                title: 'Instructions',
                className: 'ohms-instructions',
                content: instructionPanel,
            }}
            right={{
                title: 'Controls & data',
                className: 'ohms-sidebar',
                content: controlPanel,
            }}
            stageLabel={tr("Ohm's Law experiment workspace", 'Bàn thí nghiệm định luật Ohm')}
            stage={stage}
        >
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
                    onSetVoltage={(volts) => sim.setVoltageSupply(volts).ok}
                    onSetConductor={(conductor) => sim.setConductor(conductor).ok}
                />
            )}
        </LabWorkspace>
    );
};

export default OhmsLawWorkspace;
