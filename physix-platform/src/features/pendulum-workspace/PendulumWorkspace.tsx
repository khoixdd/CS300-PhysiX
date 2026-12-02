import './pendulum-workspace.css';

import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronDown,
    Eye,
    FlaskConical,
    Info,
    LockKeyhole,
    Maximize,
    RotateCcw,
    Settings2,
    Sparkles,
    Timer,
    X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';

import LanguageSwitcher from '@/components/lab/LanguageSwitcher';
import Modal from '@/components/lab/Modal';
import PeriodPlot from '@/components/lab/PeriodPlot';
import { PHASE_COPY, UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';
import {
    CONTROL_REASONS,
    degToRad,
    getPendulumControls,
    getTrialPhase,
    GUIDED_OSCILLATION_COUNT,
    GUIDED_TRIAL_PLAN,
    isMeasurementLocked,
    kilogramsToGrams,
    type LabMode,
    matchesGuidedSetting,
    measuredPeriod,
    PAIR_TOPICS,
    type PendulumParameters,
    PendulumSimulation,
    radToDeg,
} from '@/experiments/simple-pendulum';
import AiContextualChatSidebar from '@/features/ai-assistant/AiContextualChatSidebar';
import TrialDataTable from '@/features/worksheet/TrialDataTable';
import GuidedLabScene from '@/rendering/scenes/GuidedLabScene';
import type { SceneQuality } from '@/rendering/scenes/labSceneConfig';
import { useWorksheetStore } from '@/store/useWorksheetStore';

/** Interval between live-reading refreshes during a swing (s). */
const UI_REFRESH_S = 1 / 15;
const INITIAL_PARAMETERS: PendulumParameters = { lengthM: 0.8, massKg: 0.1 };
const STAGES = [
    'Set conditions',
    'Prepare & release',
    'Start timer',
    'Observe & stop',
    'Review reading',
];

export default function PendulumWorkspace() {
    const { localize } = useLocale();

    const { mode: routeMode } = useParams();
    const mode: LabMode = routeMode === 'open' ? 'open' : 'guided';
    const navigate = useNavigate();
    const records = useWorksheetStore((state) =>
        mode === 'guided' ? state.guidedRecords : state.openRecords,
    );
    const unlocked = useWorksheetStore((state) => state.isExperimentUnlocked('simple-pendulum'));
    const assessment = useWorksheetStore((state) => state.assessment);
    const confirmReading = useWorksheetStore((state) => state.confirmReading);
    const setInteraction = useWorksheetStore((state) => state.setInteraction);
    const [sim] = useState(() => new PendulumSimulation(INITIAL_PARAMETERS));
    const [snapshot, setSnapshot] = useState(() => sim.getSnapshot());
    const [lengthText, setLengthText] = useState('0.80');
    const [massText, setMassText] = useState('100');
    const [errors, setErrors] = useState({ length: '', mass: '' });
    const [message, setMessage] = useState('');
    const [labels, setLabels] = useState(true);
    const [guideExpanded, setGuideExpanded] = useState(false);
    const [timerExpanded, setTimerExpanded] = useState(false);
    const [quality, setQuality] = useState<SceneQuality>('standard');
    const [resetView, setResetView] = useState(0);
    const [assistant, setAssistant] = useState(false);
    const [dataOpen, setDataOpen] = useState(false);
    const [dialog, setDialog] = useState<'restart' | 'exit' | null>(null);
    const bobControl = useRef<HTMLDivElement>(null);
    const sync = useCallback(() => {
        const next = sim.getSnapshot();
        setSnapshot(next);
        setInteraction(
            next.status === 'armed' || next.status === 'swinging',
            next.status === 'frozen',
        );
    }, [sim, setInteraction]);
    // Authoritative stepping is renderer-independent: the workspace owns the
    // clock so meshes and instruments are pure consumers of the simulation.
    useEffect(() => {
        let frame = 0;
        let previous = performance.now();
        let uiElapsed = 0;
        const tick = (now: number) => {
            const deltaS = Math.max(0, Math.min((now - previous) / 1000, 0.25));
            previous = now;
            if (sim.getSnapshot().status === 'swinging') {
                sim.advance(deltaS);
                uiElapsed += deltaS;
                // Live readings refresh ~15 times/s (Vision: ≥ 10/s). Carry the
                // remainder so slow frames do not stretch the interval.
                if (uiElapsed >= UI_REFRESH_S) {
                    uiElapsed = Math.min(uiElapsed - UI_REFRESH_S, UI_REFRESH_S);
                    sync();
                }
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [sim, sync]);
    const phase = getTrialPhase(snapshot);
    const locked = isMeasurementLocked(phase);
    /** Tooltip for every control locked during the measuring interval (PA3 UI Design 6.3). */
    const lockTitle = locked ? UI.measurementLock : undefined;
    const target = GUIDED_TRIAL_PLAN[Math.min(records.length, 5)];
    const pair = PAIR_TOPICS[Math.min(2, Math.floor(records.length / 2))];
    const copy = PHASE_COPY[phase];
    const match = matchesGuidedSetting(snapshot.parameters, target);
    const draftValid =
        lengthText.trim() !== '' &&
        massText.trim() !== '' &&
        Math.abs(Number(lengthText) - snapshot.parameters.lengthM) < 1e-12 &&
        Math.abs(Number(massText) / 1000 - snapshot.parameters.massKg) < 1e-12;
    const controls = getPendulumControls(phase, {
        settingsMatch: mode === 'open' || (match.lengthOk && match.massOk),
        draftValid,
        readingS: snapshot.stopwatch.readingS,
    });
    const canRun = controls.run.enabled;
    const canConfirm = controls.confirm.enabled;
    const step = Math.max(
        0,
        ['setup', 'armed', 'released', 'timing', 'provisional'].indexOf(phase),
    );
    const reset = useCallback(() => {
        sim.resetTrial();
        sync();
        setMessage('');
    }, [sim, sync]);
    useEffect(() => {
        const key = (event: KeyboardEvent) => {
            if (
                event.code !== 'KeyT' ||
                event.repeat ||
                event.ctrlKey ||
                event.metaKey ||
                event.altKey
            )
                return;
            if (
                event.target instanceof HTMLElement &&
                event.target.closest('input, textarea, select, [contenteditable="true"]')
            )
                return;
            if (sim.getSnapshot().status !== 'swinging') return;
            event.preventDefault();
            sim.toggleTimer();
            sync();
        };
        // Pause/Resume is not provided (PA3 UI Design 6.3). Learners who try a
        // common pause key get the reason instead of a silent no-op.
        const pauseAttempt = (event: KeyboardEvent) => {
            if (event.code !== 'KeyP' && event.code !== 'Space') return;
            if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
            if (
                event.target instanceof HTMLElement &&
                event.target.closest(
                    'button, input, textarea, select, [role="slider"], [contenteditable="true"]',
                )
            )
                return;
            const status = sim.getSnapshot().status;
            if (status !== 'armed' && status !== 'swinging') return;
            event.preventDefault();
            setMessage(CONTROL_REASONS.noPause);
        };
        const visibility = () => {
            if (document.hidden && sim.getSnapshot().status === 'swinging') {
                sim.resetTrial();
                sync();
                setMessage(
                    'The measurement was interrupted when this tab became hidden. Retry this trial; confirmed readings were kept.',
                );
            }
        };
        window.addEventListener('keydown', key);
        window.addEventListener('keydown', pauseAttempt);
        document.addEventListener('visibilitychange', visibility);
        return () => {
            window.removeEventListener('keydown', key);
            window.removeEventListener('keydown', pauseAttempt);
            document.removeEventListener('visibilitychange', visibility);
            sim.resetTrial();
            setInteraction(false);
        };
    }, [sim, sync, setInteraction]);
    useEffect(() => {
        if (phase === 'armed') bobControl.current?.focus();
    }, [phase]);
    const applyParameters = (lengthM: number, massKg: number) => {
        const action = sim.setParameters({ lengthM, massKg });
        if (!action.accepted) return false;
        setLengthText(
            Number(lengthM.toFixed(2)) === lengthM ? lengthM.toFixed(2) : String(lengthM),
        );
        setMassText(String(Number(kilogramsToGrams(massKg).toPrecision(12))));
        setErrors({ length: '', mass: '' });
        setMessage('');
        sync();
        return true;
    };
    const commitField = (field: 'length' | 'mass') => {
        const raw = field === 'length' ? lengthText : massText;
        const value = Number(raw);
        if (
            !raw.trim() ||
            !Number.isFinite(value) ||
            (field === 'length' ? value < 0.2 || value > 1.5 : value < 50 || value > 200)
        ) {
            setErrors((current) => ({
                ...current,
                [field]:
                    field === 'length'
                        ? 'Enter a number from 0.20 to 1.50 m. The last valid value is kept.'
                        : 'Enter a number from 50 to 200 g. The last valid value is kept.',
            }));
            return;
        }
        applyParameters(
            field === 'length' ? value : snapshot.parameters.lengthM,
            field === 'mass' ? value / 1000 : snapshot.parameters.massKg,
        );
    };
    const arm = () => {
        if (!canRun) return;
        setAssistant(false);
        const action = sim.arm();
        if (!action.accepted) setMessage('Check the trial settings before running.');
        sync();
    };
    const drag = useCallback(
        (angleRad: number) => {
            sim.setDragAngle(angleRad);
            sync();
        },
        [sim, sync],
    );
    const beginDrag = useCallback(() => {}, []);
    const release = useCallback(() => {
        const action = sim.release();
        setMessage(
            action.accepted
                ? ''
                : 'Hold the bob between 1° and 10° before releasing it. Adjust it and try again.',
        );
        sync();
    }, [sim, sync]);
    const record = () => {
        try {
            confirmReading(sim.getSnapshot(), mode);
            sim.resetTrial();
            sync();
            setMessage('');
            if (mode === 'guided' && records.length === 5) navigate('/results/guided');
        } catch (problem) {
            setMessage(
                problem instanceof Error ? problem.message : 'This reading could not be confirmed.',
            );
        }
    };
    const leave = () => {
        if (records.length || phase === 'provisional') setDialog('exit');
        else navigate('/experiments/simple-pendulum');
    };
    if (routeMode !== 'guided' && routeMode !== 'open')
        return localize(<Navigate to="/" replace />);
    if (mode === 'open' && !unlocked)
        return localize(<Navigate to="/experiments/simple-pendulum" replace />);
    if (mode === 'guided' && (records.length === 6 || assessment))
        return localize(<Navigate to="/results/guided" replace />);
    return localize(
        <main className={`pendulum-workspace${assistant ? ' assistant-open' : ''}`}>
            <header className="lab-header">
                <button
                    className="back-link"
                    disabled={locked}
                    title={locked ? UI.measurementLock : ''}
                    onClick={leave}
                >
                    <ArrowLeft size={17} />
                    Library
                </button>
                <span className="header-divider" />
                <div className="lab-header-title">
                    <FlaskConical size={18} />
                    <strong>Simple Pendulum</strong>
                    <span className={`mode-badge ${mode === 'open' ? 'open-mode' : ''}`}>
                        {mode === 'guided' ? UI.guided : UI.open}
                    </span>
                </div>
                <div className="lab-header-actions">
                    <LanguageSwitcher disabled={locked} title={lockTitle} />
                    <label className="scene-quality">
                        <span className="sr-only">Quality</span>
                        <select
                            aria-label="Quality"
                            value={quality}
                            disabled={locked}
                            title={lockTitle}
                            onChange={(event) =>
                                setQuality(event.target.value === 'high' ? 'high' : 'standard')
                            }
                        >
                            <option value="standard">Standard</option>
                            <option value="high">High</option>
                        </select>
                    </label>
                    <button
                        className="subtle-button"
                        disabled={locked}
                        title={lockTitle}
                        onClick={() => setResetView((value) => value + 1)}
                    >
                        <RotateCcw size={15} />
                        Default view
                    </button>
                    <button
                        className={`subtle-button ${labels ? 'selected' : ''}`}
                        disabled={locked}
                        title={lockTitle}
                        aria-pressed={labels}
                        onClick={() => setLabels((value) => !value)}
                    >
                        <Eye size={15} />
                        Apparatus labels
                    </button>
                    <button
                        className="icon-button"
                        disabled={locked}
                        title={lockTitle}
                        aria-label="Fullscreen"
                        onClick={() => {
                            if (document.fullscreenElement) void document.exitFullscreen();
                            else
                                void document.documentElement
                                    .requestFullscreen()
                                    .catch(() =>
                                        setMessage('Fullscreen is unavailable in this browser.'),
                                    );
                        }}
                    >
                        <Maximize size={17} />
                    </button>
                    <button
                        className="button dark small-button"
                        disabled={locked}
                        title={locked ? UI.measurementLock : ''}
                        aria-expanded={assistant}
                        onClick={() => setAssistant((open) => !open)}
                    >
                        <Sparkles size={16} />
                        Lab assistant
                    </button>
                </div>
            </header>
            {mode === 'guided' ? (
                <div className="guided-progress" aria-label="Guided trial progress">
                    <div className="trial-progress-label">
                        <span className="eyebrow">GUIDED INVESTIGATION</span>
                        <strong>
                            Trial {records.length + 1} <span>/ 6</span>
                        </strong>
                    </div>
                    <div className="trial-dots">
                        {GUIDED_TRIAL_PLAN.map((setting) => (
                            <span
                                key={setting.trial}
                                className={`trial-progress-dot ${setting.trial <= records.length ? 'done' : setting.trial === records.length + 1 ? 'current' : ''}`}
                                aria-current={
                                    setting.trial === records.length + 1 ? 'step' : undefined
                                }
                            >
                                {setting.trial <= records.length ? (
                                    <Check size={13} />
                                ) : (
                                    setting.trial
                                )}
                                <small>
                                    {setting.trial % 2 === 1
                                        ? PAIR_TOPICS[Math.floor((setting.trial - 1) / 2)].title
                                        : ''}
                                </small>
                            </span>
                        ))}
                    </div>
                    <div className="progress-topic">
                        <span className={`pair-symbol pair-${Math.floor(records.length / 2)}`}>
                            {pair.symbol}
                        </span>
                        <div>
                            <strong>{pair.variable}</strong>
                            <span>Trials {pair.trials.join(' & ')}</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="open-lab-banner">
                    <span className="mode-badge open-mode">OPEN LAB</span>
                    <p>Your conditions. Your investigation. Guided records are preserved.</p>
                    <span className="muted small">{UI.localSession}</span>
                </div>
            )}
            <section className="lab-stage" aria-label="Simple Pendulum experiment workspace">
                <div className="scene-container">
                    <GuidedLabScene
                        simulation={sim}
                        snapshot={snapshot}
                        onDragStart={beginDrag}
                        onDrag={drag}
                        onDragEnd={release}
                        labels={labels}
                        resetView={resetView}
                        cameraEnabled={!locked}
                        quality={quality}
                    />
                </div>
                <aside className="guidance-panel floating-panel">
                    <div className="guidance-stage">
                        <span className="eyebrow">
                            {mode === 'guided'
                                ? `TRIAL ${records.length + 1} / 6`
                                : 'YOUR INVESTIGATION'}
                        </span>
                        <span className={`phase-dot ${phase === 'timing' ? 'pulsing' : ''}`} />
                        {phase === 'timing'
                            ? 'Timing'
                            : phase === 'released'
                              ? 'Moving'
                              : phase === 'provisional'
                                ? 'Frozen'
                                : phase === 'error'
                                  ? 'Error'
                                  : 'Ready'}
                    </div>
                    <h1>
                        {mode === 'open' && phase === 'setup'
                            ? 'Your own investigation'
                            : copy.title}
                    </h1>
                    <p className="guidance-instruction">
                        {mode === 'open' && phase === 'setup'
                            ? 'Choose supported conditions freely. Run prepares a manual release and stopwatch measurement. There is no required trial plan or conclusion assessment.'
                            : copy.instruction}
                    </p>
                    {mode === 'guided' && (
                        <button
                            className="guide-toggle"
                            disabled={locked}
                            title={lockTitle}
                            aria-expanded={guideExpanded}
                            onClick={() => setGuideExpanded((value) => !value)}
                        >
                            {guideExpanded ? 'Hide guidance' : 'Show guidance'}
                            <ChevronDown size={14} />
                        </button>
                    )}
                    {mode === 'guided' && guideExpanded && (
                        <>
                            <div className="target-settings">
                                <div>
                                    <span className={`target-check ${match.lengthOk ? 'met' : ''}`}>
                                        {match.lengthOk && <Check size={12} />}
                                    </span>
                                    <span>
                                        Length <b>{target.lengthM.toFixed(2)} m</b>
                                    </span>
                                </div>
                                <div>
                                    <span className={`target-check ${match.massOk ? 'met' : ''}`}>
                                        {match.massOk && <Check size={12} />}
                                    </span>
                                    <span>
                                        Bob mass <b>{target.massKg * 1000} g</b>
                                    </span>
                                </div>
                                <div>
                                    <span className="target-angle">θ</span>
                                    <span>
                                        Requested release <b>{target.releaseAngleDeg}°</b>
                                    </span>
                                </div>
                            </div>
                            <ol className="step-list">
                                {STAGES.map((title, index) => (
                                    <li
                                        key={title}
                                        className={
                                            index < step ? 'done' : index === step ? 'current' : ''
                                        }
                                    >
                                        <span>
                                            {index < step ? <Check size={12} /> : index + 1}
                                        </span>
                                        {title}
                                    </li>
                                ))}
                            </ol>
                        </>
                    )}
                    {phase === 'armed' && (
                        <div
                            ref={bobControl}
                            role="slider"
                            tabIndex={0}
                            aria-label="Bob release angle"
                            aria-valuemin={-10}
                            aria-valuemax={10}
                            aria-valuenow={Number(radToDeg(snapshot.angleRad).toFixed(1))}
                            aria-valuetext={`${Math.abs(radToDeg(snapshot.angleRad)).toFixed(1)} degrees`}
                            className="bob-keyboard-control"
                            onKeyDown={(event) => {
                                if (['ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key))
                                    event.preventDefault();
                                if (event.key === 'ArrowLeft')
                                    drag(snapshot.angleRad - degToRad(0.5));
                                if (event.key === 'ArrowRight')
                                    drag(snapshot.angleRad + degToRad(0.5));
                                if (event.key === 'Enter') release();
                            }}
                        >
                            <span>
                                Bob angle{' '}
                                <strong>{Math.abs(radToDeg(snapshot.angleRad)).toFixed(1)}°</strong>
                            </span>
                            <small>Drag the bob, or use ← / → here and Enter to release.</small>
                        </div>
                    )}
                    {guideExpanded && (
                        <div className="guidance-tip">
                            <Info size={16} />
                            <p>
                                {locked
                                    ? phase === 'armed'
                                        ? 'Run is armed. The stopwatch stays at zero until you release the bob and start the timer.'
                                        : 'Only the stopwatch is available. Other experiment interactions are locked.'
                                    : 'Every confirmed trial is a snapshot. Retry keeps all confirmed measurements.'}
                            </p>
                        </div>
                    )}
                    {guideExpanded && (
                        <div className="guidance-assumptions">
                            <span className="eyebrow">THE LAB MODEL</span>
                            <span>g = 9.8 m/s² · no damping</span>
                            <span>Small release angles: 1°–10°</span>
                        </div>
                    )}
                </aside>
                <aside
                    className="measurement-panel floating-panel"
                    data-measuring={phase === 'released' || phase === 'timing'}
                >
                    <div className="section-heading">
                        <h2>
                            <Settings2 size={17} />
                            Trial conditions
                        </h2>
                        <ChevronDown size={17} />
                    </div>
                    {(phase === 'released' || phase === 'timing') && (
                        <p className="locked-conditions-summary">
                            l = {snapshot.parameters.lengthM.toFixed(2)} m <span>·</span> m ={' '}
                            {kilogramsToGrams(snapshot.parameters.massKg).toFixed(0)} g
                        </p>
                    )}
                    <fieldset className="parameter-fields" disabled={phase !== 'setup'}>
                        <label className="parameter-label" htmlFor="length-input">
                            <span>
                                <b>l</b> String length
                            </span>
                            {mode === 'guided' && <em>→ {target.lengthM.toFixed(2)} m</em>}
                        </label>
                        <input
                            aria-label="Length slider"
                            type="range"
                            min="0.2"
                            max="1.5"
                            step="0.01"
                            value={snapshot.parameters.lengthM}
                            onChange={(event) =>
                                applyParameters(
                                    Number(event.target.value),
                                    snapshot.parameters.massKg,
                                )
                            }
                        />
                        <div className={`precision-input ${errors.length ? 'invalid' : ''}`}>
                            <input
                                id="length-input"
                                aria-label="Length in metres"
                                aria-invalid={!!errors.length}
                                aria-describedby="length-error"
                                inputMode="decimal"
                                value={lengthText}
                                onChange={(event) => setLengthText(event.target.value)}
                                onBlur={() => commitField('length')}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter') event.currentTarget.blur();
                                }}
                            />
                            <span>m</span>
                        </div>
                        {errors.length && (
                            <p className="field-error" id="length-error" role="alert">
                                {errors.length}
                            </p>
                        )}
                        <label className="parameter-label" htmlFor="mass-input">
                            <span>
                                <b>m</b> Bob mass
                            </span>
                            {mode === 'guided' && <em>→ {target.massKg * 1000} g</em>}
                        </label>
                        <input
                            aria-label="Mass slider"
                            type="range"
                            min="50"
                            max="200"
                            step="10"
                            value={kilogramsToGrams(snapshot.parameters.massKg)}
                            onChange={(event) =>
                                applyParameters(
                                    snapshot.parameters.lengthM,
                                    Number(event.target.value) / 1000,
                                )
                            }
                        />
                        <div className={`precision-input ${errors.mass ? 'invalid' : ''}`}>
                            <input
                                id="mass-input"
                                aria-label="Mass in grams"
                                aria-invalid={!!errors.mass}
                                aria-describedby="mass-error"
                                inputMode="decimal"
                                value={massText}
                                onChange={(event) => setMassText(event.target.value)}
                                onBlur={() => commitField('mass')}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter') event.currentTarget.blur();
                                }}
                            />
                            <span>g</span>
                        </div>
                        {errors.mass && (
                            <p className="field-error" id="mass-error" role="alert">
                                {errors.mass}
                            </p>
                        )}
                    </fieldset>
                    <div className="release-readout">
                        <span>
                            θ₀ <span>Release angle</span>
                        </span>
                        <b>
                            {snapshot.releaseAngleRad !== null
                                ? `${Math.abs(radToDeg(snapshot.releaseAngleRad)).toFixed(1)}°`
                                : phase === 'armed'
                                  ? `${Math.abs(radToDeg(snapshot.angleRad)).toFixed(1)}°`
                                  : 'Set by dragging'}
                        </b>
                    </div>
                    <div className="instruments-heading">
                        <span className="eyebrow">Instruments</span>
                        <span>
                            {locked ? <LockKeyhole size={12} /> : <ChevronDown size={14} />}
                        </span>
                    </div>
                    <button
                        className="instrument-toggle"
                        aria-expanded={
                            timerExpanded ||
                            phase === 'released' ||
                            phase === 'timing' ||
                            phase === 'provisional'
                        }
                        disabled={locked}
                        title={lockTitle}
                        onClick={() => setTimerExpanded((value) => !value)}
                    >
                        <Timer size={16} />
                        <span>Stopwatch</span>
                        <ChevronDown size={14} />
                    </button>
                    {(timerExpanded ||
                        phase === 'released' ||
                        phase === 'timing' ||
                        phase === 'provisional') && (
                        <div className="stopwatch-panel">
                            <div className="section-heading">
                                <span className="eyebrow">
                                    <Timer size={14} /> YOUR STOPWATCH
                                </span>
                                <kbd>T</kbd>
                            </div>
                            <div
                                className={`stopwatch-cue ${phase === 'timing' ? 'is-timing' : ''}`}
                                id="stopwatch-instructions"
                                aria-live="polite"
                                aria-atomic="true"
                            >
                                {phase === 'provisional' ? (
                                    <>
                                        <strong>Both the bob and stopwatch are frozen.</strong>
                                        <p>
                                            Review this reading, then confirm it or retry the trial.
                                        </p>
                                    </>
                                ) : phase === 'timing' ? (
                                    <>
                                        <strong>Press T at the 10th full oscillation.</strong>
                                        <p>
                                            Each return through the vertical line from left to right
                                            counts as 1. Stop on return 10.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <strong>When should I press T?</strong>
                                        <p>
                                            After release, wait for the bob to cross the vertical
                                            line from left to right. Press T there and count 0.
                                        </p>
                                    </>
                                )}
                            </div>
                            <output className="stopwatch-reading" aria-label="Stopwatch reading">
                                {snapshot.stopwatch.readingS.toFixed(2)}
                                <small>s</small>
                            </output>
                            <div className="timer-meta">
                                <span>
                                    {phase === 'provisional'
                                        ? 'Frozen at your stop'
                                        : phase === 'timing'
                                          ? 'Count 10 complete oscillations'
                                          : 'Manual start and stop'}
                                </span>
                                <span>N = {GUIDED_OSCILLATION_COUNT}</span>
                            </div>
                            {phase === 'released' || phase === 'timing' ? (
                                <button
                                    className={`button full-width ${phase === 'timing' ? 'stop-button' : 'primary'}`}
                                    aria-describedby="stopwatch-instructions"
                                    onClick={() => {
                                        sim.toggleTimer();
                                        sync();
                                    }}
                                >
                                    <Timer size={16} />
                                    {phase === 'timing' ? UI.timerStop : UI.timerStart}
                                    <kbd>T</kbd>
                                </button>
                            ) : (
                                <div className="period-reading">
                                    <span>
                                        Measured period <small>t / 10</small>
                                    </span>
                                    <strong>
                                        {canConfirm
                                            ? measuredPeriod(
                                                  snapshot.stopwatch.readingS,
                                                  GUIDED_OSCILLATION_COUNT,
                                              ).toFixed(3)
                                            : '—'}{' '}
                                        <small>s</small>
                                    </strong>
                                </div>
                            )}
                            {phase !== 'provisional' && (
                                <div
                                    className="manual-counting-guide"
                                    aria-label="Manual oscillation counting guide"
                                >
                                    <div className="counting-milestones">
                                        <span className={phase !== 'timing' ? 'active' : ''}>
                                            <b>0</b>
                                            <span>Start · T</span>
                                        </span>
                                        <span>
                                            <b>1 … 9</b>
                                            <span>Same direction</span>
                                        </span>
                                        <span className={phase === 'timing' ? 'active' : ''}>
                                            <b>10</b>
                                            <span>Stop · T</span>
                                        </span>
                                    </div>
                                    <p>
                                        The opposite-direction crossing is only half a cycle. You
                                        count and stop manually; the app does not stop
                                        automatically.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                    <div className="workspace-records-heading">
                        <h3>Recorded trials</h3>
                        <span>{records.length} confirmed</span>
                    </div>
                    {records.length > 0 && <TrialDataTable records={records.slice(-2)} compact />}
                    {records.length > 0 && (
                        <button
                            className="text-link view-data-link"
                            disabled={locked}
                            title={lockTitle}
                            onClick={() => setDataOpen(true)}
                        >
                            View all recorded data <ArrowRight size={14} />
                        </button>
                    )}
                </aside>
                <div className="stage-caption">
                    <span className="caption-dot" />
                    Prepared 3D apparatus <span>·</span>
                    {locked ? 'Camera locked during measurement' : 'Drag to orbit · scroll to zoom'}
                </div>
                {message && (
                    <div className="workspace-alert" role="alert">
                        <Info size={17} />
                        <span>{message}</span>
                        <button
                            className="icon-button"
                            onClick={() => setMessage('')}
                            aria-label="Dismiss message"
                            disabled={locked}
                        >
                            <X size={16} />
                        </button>
                    </div>
                )}
                <div className="lab-action-bar">
                    <button
                        className="subtle-button"
                        disabled={locked}
                        title={lockTitle}
                        onClick={() => setResetView((value) => value + 1)}
                    >
                        <RotateCcw size={16} />
                        Default view
                    </button>
                    <span className="action-divider" />
                    <span className="action-status">
                        {phase === 'setup'
                            ? mode === 'open' || (match.lengthOk && match.massOk)
                                ? 'Conditions ready'
                                : 'Match the required settings'
                            : phase === 'armed'
                              ? 'Hold, drag and release the bob'
                              : phase === 'provisional'
                                ? 'Confirm or retry this reading'
                                : phase === 'error'
                                  ? 'Retry to recover'
                                  : 'Use the stopwatch above'}
                    </span>
                    {phase === 'setup' && (
                        <button
                            className="button primary"
                            disabled={!canRun}
                            title={controls.run.reason ?? undefined}
                            onClick={arm}
                        >
                            {UI.run}
                            <ArrowRight size={17} />
                        </button>
                    )}
                    {(phase === 'released' || phase === 'timing') && (
                        <span className="locked-interval-note" role="note">
                            <LockKeyhole size={14} />
                            No pause during measurement · Stop, then Retry if you lost count
                        </span>
                    )}
                    {phase === 'armed' && (
                        <span className="armed-status">
                            <LockKeyhole size={15} />
                            Release prepared
                        </span>
                    )}
                    {(phase === 'provisional' || phase === 'error') && (
                        <>
                            <button className="button secondary" onClick={reset}>
                                <RotateCcw size={15} />
                                {UI.retry}
                            </button>
                            {phase === 'provisional' && (
                                <button
                                    className="button primary"
                                    disabled={!canConfirm}
                                    title={controls.confirm.reason ?? undefined}
                                    onClick={record}
                                >
                                    {mode === 'open'
                                        ? 'Record trial'
                                        : records.length === 5
                                          ? UI.confirm
                                          : UI.next}
                                    <ArrowRight size={16} />
                                </button>
                            )}
                        </>
                    )}
                </div>
                <button
                    className="open-lab-trigger"
                    disabled={
                        locked ||
                        (mode === 'guided' && !unlocked) ||
                        (mode === 'open' && (!records.length || phase === 'provisional'))
                    }
                    title={
                        locked
                            ? UI.measurementLock
                            : mode === 'guided' && !unlocked
                              ? UI.lockedReason
                              : undefined
                    }
                    onClick={() =>
                        navigate(mode === 'open' ? '/results/open' : '/lab/pendulum/open')
                    }
                >
                    {mode === 'open' ? (
                        <>
                            <FlaskConical size={16} />
                            View Open Lab results
                        </>
                    ) : (
                        <>
                            <LockKeyhole size={16} />
                            {UI.open}
                            <span>{unlocked ? 'Unlocked' : 'Locked'}</span>
                        </>
                    )}
                </button>
            </section>
            <footer className="workspace-footer">
                <span>PhysiX · Explore physics through observation</span>
                <button disabled={locked} title={lockTitle} onClick={() => setDialog('restart')}>
                    <RotateCcw size={13} />
                    Restart experiment
                </button>
                <span>{UI.localSession}</span>
            </footer>
            {assistant && (
                <AiContextualChatSidebar
                    mode={mode}
                    phase={phase}
                    onClose={() => setAssistant(false)}
                    onApply={applyParameters}
                />
            )}
            {dataOpen && (
                <Modal
                    title="Confirmed measurements"
                    className="wide-modal"
                    onClose={() => setDataOpen(false)}
                >
                    <TrialDataTable records={records} />
                    <PeriodPlot records={records} />
                    <p className="muted small">
                        Only confirmed readings are shown. No theoretical answers are displayed
                        during Guided collection.
                    </p>
                    <div className="modal-actions">
                        <button className="button secondary" onClick={() => setDataOpen(false)}>
                            Return to experiment
                        </button>
                        {mode === 'open' && (
                            <button
                                className="button primary"
                                disabled={phase === 'provisional'}
                                onClick={() => navigate('/results/open')}
                            >
                                View results <ArrowRight size={15} />
                            </button>
                        )}
                    </div>
                </Modal>
            )}
            {dialog && (
                <Modal
                    title={
                        dialog === 'restart' ? 'Restart this experiment?' : 'Leave this experiment?'
                    }
                    onClose={() => setDialog(null)}
                >
                    <p>
                        {dialog === 'restart'
                            ? `This clears the ${records.length} confirmed readings in this ${mode === 'guided' ? 'Guided' : 'Open Lab'} attempt. Retry trial keeps confirmed readings instead.`
                            : 'Confirmed readings are kept for this browser session. An unconfirmed reading will be discarded. Reloading the page clears this session.'}
                    </p>
                    <div className="modal-actions">
                        <button className="button secondary" onClick={() => setDialog(null)}>
                            {dialog === 'exit' ? 'Stay here' : UI.cancel}
                        </button>
                        <button
                            className={`button ${dialog === 'restart' ? 'danger' : 'primary'}`}
                            onClick={() => {
                                if (dialog === 'restart') {
                                    useWorksheetStore.getState().restart(mode);
                                    reset();
                                    setDialog(null);
                                } else {
                                    sim.resetTrial();
                                    setInteraction(false);
                                    navigate('/experiments/simple-pendulum');
                                }
                            }}
                        >
                            {dialog === 'restart' ? UI.restart : 'Leave experiment'}
                        </button>
                    </div>
                </Modal>
            )}
        </main>,
    );
}
