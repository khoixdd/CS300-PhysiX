import './pendulum-workspace.css';

import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronDown,
    FlaskConical,
    Info,
    LockKeyhole,
    MapPin,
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
import {
    InstructionGuide,
    LabHeader,
    LabWorkspace,
    StageBar,
    StageHint,
    StageToolbar,
} from '@/components/lab/workspace/LabWorkspace';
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
    isValidOscillationCount,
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
import GuidedLabScene, { type PendulumView } from '@/rendering/scenes/GuidedLabScene';
import type { SceneQuality } from '@/rendering/scenes/labSceneConfig';
import { useWorksheetStore } from '@/store/useWorksheetStore';

/** Interval between live-reading refreshes during a swing (s). */
const UI_REFRESH_S = 1 / 15;
const INITIAL_PARAMETERS: PendulumParameters = { lengthM: 0.8, massKg: 0.1 };
const INVALID_COUNT = 'Enter a positive whole number of oscillations, such as 5 or 20.';
const COUNTING_PHASES = [
    { position: 'center', direction: '→', label: 'Start at 0' },
    { position: 'right', direction: '', label: 'Rightmost point' },
    { position: 'center', direction: '←', label: 'Half a cycle' },
    { position: 'left', direction: '', label: 'Leftmost point' },
    { position: 'center', direction: '→', label: 'Count 1' },
];
const STAGES = [
    'Set conditions',
    'Prepare & release',
    'Start timer',
    'Observe & stop',
    'Review reading',
];
const ACTION_GUIDE = {
    armed: ['Drag the bob to {angle} and release.', 'Bob in the 3D view'],
    released: ['Press T when the bob crosses 0° from left to right.', 'Stopwatch on the right'],
    timing: ['Count {count} full cycles, then press T.', 'Stopwatch on the right'],
    provisional: ['Check the reading. Record it or measure again.', 'Action bar below the 3D view'],
    error: ['Retry this measurement.', 'Action bar below the 3D view'],
};

function TargetCue({ children }: { children: string }) {
    return (
        <span className="pendulum-target-cue" aria-hidden="true">
            {children}
            <ArrowRight size={20} strokeWidth={2.5} />
        </span>
    );
}

export default function PendulumWorkspace() {
    const { localize, t } = useLocale();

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
    const [countText, setCountText] = useState(String(GUIDED_OSCILLATION_COUNT));
    const oscillationCount = mode === 'guided' ? GUIDED_OSCILLATION_COUNT : Number(countText);
    const countValid = isValidOscillationCount(oscillationCount);
    const [errors, setErrors] = useState({ length: '', mass: '' });
    const [message, setMessage] = useState('');
    const [labels, setLabels] = useState(true);
    const [timerExpanded, setTimerExpanded] = useState(false);
    const [quality, setQuality] = useState<SceneQuality>('standard');
    const [view, setView] = useState<{ name: PendulumView } | null>(null);
    const [assistant, setAssistant] = useState(false);
    const [dataOpen, setDataOpen] = useState(false);
    const [dialog, setDialog] = useState<'restart' | 'exit' | null>(null);
    const bobControl = useRef<HTMLDivElement>(null);
    const conditions = useRef<HTMLElement>(null);
    const stopwatch = useRef<HTMLDivElement>(null);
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
    const match = matchesGuidedSetting(snapshot.parameters, target);
    const lengthValid =
        lengthText.trim() !== '' &&
        Math.abs(Number(lengthText) - snapshot.parameters.lengthM) < 1e-12;
    const massValid =
        massText.trim() !== '' &&
        Math.abs(Number(massText) / 1000 - snapshot.parameters.massKg) < 1e-12;
    const controls = getPendulumControls(phase, {
        settingsMatch: mode === 'open' || (match.lengthOk && match.massOk),
        draftValid: lengthValid && massValid && countValid,
        readingS: snapshot.stopwatch.readingS,
    });
    const canRun = controls.run.enabled;
    // Moving a cue between fields during a native range drag can break pointer capture.
    const [draggingLength, setDraggingLength] = useState(false);
    const nextTarget =
        phase !== 'setup' || canRun
            ? null
            : !lengthValid || (mode === 'guided' && !match.lengthOk)
              ? 'length'
              : !massValid || (mode === 'guided' && !match.massOk)
                ? 'mass'
                : 'count';
    const setupTarget = draggingLength && phase === 'setup' ? 'length' : nextTarget;
    const canConfirm = controls.confirm.enabled;
    const step = Math.max(
        0,
        ['setup', 'armed', 'released', 'timing', 'provisional'].indexOf(phase),
    );
    const reset = useCallback(() => {
        sim.resetTrial();
        sync();
        setMessage('');
    }, [sim, sync, setMessage]);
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
                    'button, input, textarea, select, summary, [role="slider"], [contenteditable="true"]',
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
        // Scroll only the desktop panel, including when an expanded guide pushes the
        // timer down. Leave space beside the bottom bar for the floating cue.
        const reveal = () => {
            if (window.innerWidth <= 760) return;
            if (phase === 'setup') conditions.current?.scrollIntoView({ block: 'start' });
            if (phase === 'released' || phase === 'timing' || phase === 'provisional')
                stopwatch.current?.scrollIntoView({ block: 'nearest' });
        };
        reveal();
        window.addEventListener('resize', reveal);
        return () => window.removeEventListener('resize', reveal);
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
    }, [sim, sync, setMessage]);
    const record = () => {
        try {
            confirmReading(sim.getSnapshot(), mode, oscillationCount);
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
    const guide = PHASE_COPY[phase].guide;
    const guideLabels = {
        steps: t('What to do'),
        where: t('Where to interact'),
        expect: t('Expected result'),
        mistakes: t('Common mistakes'),
    };
    const openSetup = mode === 'open' && phase === 'setup';
    const openReview = mode === 'open' && phase === 'provisional';
    const cycleText = (source: string) => {
        const text = t(source).replace('{count}', countValid ? String(oscillationCount) : 'N');
        return oscillationCount === 1 ? text.replace('cycles', 'cycle') : text;
    };
    const releaseTarget = mode === 'guided' ? target.releaseAngleDeg + '°' : '1°–10°';
    const instructions = {
        steps: (openSetup
            ? ['Set the length, mass and oscillation count N, then select Run.']
            : openReview
              ? [
                    guide.steps[0],
                    'Select Record trial to save the reading, or Retry trial to measure again.',
                ]
              : guide.steps
        ).map(cycleText),
        where: t(guide.where),
        expect: t(
            openSetup
                ? PHASE_COPY.armed.guide.expect
                : openReview
                  ? 'The confirmed reading appears under Recorded trials.'
                  : guide.expect,
        ),
        mistakes: guide.mistakes.map(t),
    };
    const measuring = phase === 'released' || phase === 'timing';
    const compactConditions = measuring || phase === 'provisional';
    const showStopwatch = timerExpanded || compactConditions;
    const [nextAction, actionLocation] =
        phase === 'setup'
            ? canRun
                ? ['Select Run, then drag and release the bob.', 'Action bar below the 3D view']
                : openSetup
                  ? [
                        'Set the length, mass and oscillation count N.',
                        'Trial conditions on the right',
                    ]
                  : ['Set the length and mass.', 'Trial conditions on the right']
            : ACTION_GUIDE[phase];
    const phaseProgress = localize(
        <ol className="pendulum-phase-progress" aria-label="Trial steps">
            {STAGES.map((title, index) => (
                <li
                    key={title}
                    className={index < step ? 'done' : index === step ? 'current' : ''}
                    aria-current={index === step ? 'step' : undefined}
                    title={title}
                >
                    <span className="pendulum-phase-marker" aria-hidden="true">
                        {index < step ? <Check size={11} /> : index + 1}
                    </span>
                    <span className="pendulum-phase-label">{title}</span>
                </li>
            ))}
        </ol>,
    );

    const header = (
        <LabHeader
            back={localize(
                <button
                    className="back-link"
                    disabled={locked}
                    title={locked ? UI.measurementLock : ''}
                    onClick={leave}
                >
                    <ArrowLeft size={17} />
                    Library
                </button>,
            )}
            title={t('Simple Pendulum')}
            subtitle={t('Grade 11 Physics · Oscillations')}
            mode={t(mode === 'guided' ? UI.guided : UI.open)}
            openMode={mode === 'open'}
            actions={localize(
                <>
                    <LanguageSwitcher disabled={locked} title={lockTitle} />
                    <button
                        className="button dark small-button"
                        disabled={locked}
                        title={locked ? UI.measurementLock : 'Lab assistant'}
                        aria-label="Lab assistant"
                        aria-expanded={assistant}
                        onClick={() => setAssistant((open) => !open)}
                    >
                        <Sparkles size={16} />
                        Assistant
                    </button>
                </>,
            )}
        />
    );

    const banner =
        mode === 'guided' ? (
            <div className="lab-progress guided-progress">
                <strong className="pendulum-trial-counter">
                    {t(`Trial ${records.length + 1}`)} / {GUIDED_TRIAL_PLAN.length}
                </strong>
                <ol className="pendulum-pairs" aria-label={t('Guided trial progress')}>
                    {PAIR_TOPICS.map((topic) => (
                        <li
                            key={topic.id}
                            aria-current={topic === pair ? 'step' : undefined}
                            className={records.length >= topic.trials[1] ? 'done' : undefined}
                        >
                            {records.length >= topic.trials[1] && (
                                <Check size={14} aria-hidden="true" />
                            )}
                            <b>{topic.trials.join('–')}</b> {t(topic.variable)}
                        </li>
                    ))}
                </ol>
                <div className="progress-topic">{phaseProgress}</div>
            </div>
        ) : (
            localize(
                <div className="open-lab-banner">
                    <span className="mode-badge open-mode">OPEN LAB</span>
                    {phaseProgress}
                </div>,
            )
        );

    const instructionPanel = localize(
        <>
            <div className="pendulum-next-action">
                <div role="status">
                    <h1>{cycleText(nextAction).replace('{angle}', releaseTarget)}</h1>
                    <p>
                        <MapPin size={15} aria-hidden="true" />
                        {actionLocation}
                    </p>
                </div>
                {mode === 'guided' && (
                    <div className="target-settings" aria-label="This trial’s targets">
                        <span>
                            {match.lengthOk && <Check size={13} />}Length{' '}
                            <b>{target.lengthM.toFixed(2)} m</b>
                        </span>
                        <span>
                            {match.massOk && <Check size={13} />}Bob mass{' '}
                            <b>{target.massKg * 1000} g</b>
                        </span>
                        {phase !== 'armed' && (
                            <span>
                                Requested release <b>{releaseTarget}</b>
                            </span>
                        )}
                    </div>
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
                            if (event.key === 'ArrowLeft') drag(snapshot.angleRad - degToRad(0.5));
                            if (event.key === 'ArrowRight') drag(snapshot.angleRad + degToRad(0.5));
                            if (event.key === 'Enter') release();
                        }}
                    >
                        <span>
                            Current angle{' '}
                            <strong>
                                {Number(Math.abs(radToDeg(snapshot.angleRad)).toFixed(1))}°
                            </strong>
                        </span>
                        <small>Use ← / → to adjust the angle and Enter to release.</small>
                    </div>
                )}
            </div>
            <details className="pendulum-instruction-details">
                <summary>Detailed instructions</summary>
                <InstructionGuide content={instructions} labels={guideLabels} />
                <div className="guidance-assumptions">
                    <span className="eyebrow">THE LAB MODEL</span>
                    <span>g = 9.8 m/s² · no damping</span>
                    <span>Small release angles: 1°–10°</span>
                </div>
            </details>
        </>,
    );

    const controlPanel = localize(
        <div className="measurement-panel" data-compact={compactConditions}>
            <section
                ref={conditions}
                className="lab-card"
                data-current-action={phase === 'setup' && !canRun}
            >
                <div className="lab-card-heading">
                    <h2 className="lab-card-title">
                        <Settings2 size={16} />
                        Trial conditions
                    </h2>
                </div>
                {compactConditions && (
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
                    </label>
                    {mode === 'guided' && (
                        <datalist id="guided-length-target">
                            <option value={target.lengthM} />
                        </datalist>
                    )}
                    <input
                        aria-label="Length slider"
                        list={mode === 'guided' ? 'guided-length-target' : undefined}
                        onPointerDown={() => setDraggingLength(mode === 'guided')}
                        onPointerUp={() => setDraggingLength(false)}
                        onPointerCancel={() => setDraggingLength(false)}
                        onLostPointerCapture={() => setDraggingLength(false)}
                        onBlur={() => setDraggingLength(false)}
                        type="range"
                        min="0.2"
                        max="1.5"
                        step="0.01"
                        value={snapshot.parameters.lengthM}
                        onChange={(event) =>
                            applyParameters(Number(event.target.value), snapshot.parameters.massKg)
                        }
                    />
                    <div
                        className={`precision-input ${errors.length ? 'invalid' : ''}`}
                        data-cue-target={setupTarget === 'length'}
                    >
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
                    {setupTarget === 'length' && (
                        <TargetCue>
                            {mode === 'guided'
                                ? t('Set length to {value} m').replace(
                                      '{value}',
                                      target.lengthM.toFixed(2),
                                  )
                                : t('Check the length')}
                        </TargetCue>
                    )}
                    {errors.length && (
                        <p className="field-error" id="length-error" role="alert">
                            {errors.length}
                        </p>
                    )}
                    <label className="parameter-label" htmlFor="mass-input">
                        <span>
                            <b>m</b> Bob mass
                        </span>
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
                    <div
                        className={`precision-input ${errors.mass ? 'invalid' : ''}`}
                        data-cue-target={setupTarget === 'mass'}
                    >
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
                    {setupTarget === 'mass' && (
                        <TargetCue>
                            {mode === 'guided'
                                ? t('Set mass to {value} g').replace(
                                      '{value}',
                                      String(kilogramsToGrams(target.massKg)),
                                  )
                                : t('Check the mass')}
                        </TargetCue>
                    )}
                    {errors.mass && (
                        <p className="field-error" id="mass-error" role="alert">
                            {errors.mass}
                        </p>
                    )}
                    {mode === 'open' && (
                        <>
                            <label className="parameter-label" htmlFor="oscillation-count">
                                Oscillation count (N)
                            </label>
                            <div
                                className={`precision-input ${countValid ? '' : 'invalid'}`}
                                data-cue-target={setupTarget === 'count'}
                            >
                                <input
                                    id="oscillation-count"
                                    inputMode="numeric"
                                    value={countText}
                                    aria-invalid={!countValid}
                                    aria-describedby={countValid ? undefined : 'oscillation-error'}
                                    onChange={(event) => setCountText(event.target.value)}
                                />
                            </div>
                            {setupTarget === 'count' && (
                                <TargetCue>{t('Check the oscillation count')}</TargetCue>
                            )}
                            {!countValid && (
                                <p className="field-error" id="oscillation-error" role="alert">
                                    {INVALID_COUNT}
                                </p>
                            )}
                        </>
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
            </section>
            <section className="lab-card" data-current-action={measuring}>
                <button
                    className="instrument-toggle"
                    aria-expanded={showStopwatch}
                    disabled={locked}
                    title={lockTitle}
                    onClick={() => setTimerExpanded((value) => !value)}
                >
                    <Timer size={16} />
                    <span>Stopwatch</span>
                    {locked ? <LockKeyhole size={13} /> : <ChevronDown size={14} />}
                </button>
                <details className="manual-counting-guide">
                    <summary>How to count one oscillation</summary>
                    <ol
                        className="counting-milestones"
                        aria-label="Manual oscillation counting guide"
                    >
                        {COUNTING_PHASES.map(({ position, direction, label }) => (
                            <li key={label}>
                                <span
                                    className="counting-frame"
                                    data-position={position}
                                    aria-hidden="true"
                                >
                                    <span className="counting-arm" />
                                    <span className="counting-direction">{direction}</span>
                                </span>
                                <span>{label}</span>
                            </li>
                        ))}
                    </ol>
                    <p>
                        {cycleText(
                            'Press T when the bob crosses 0° from left to right. Skip the reverse crossing. Each return in the same direction completes one cycle. Press T again after {count} cycles.',
                        )}
                    </p>
                    <p>
                        Leftmost point → rightmost point → leftmost point is also one full cycle.
                        For this measurement, use the centre crossing as your reference.
                    </p>
                </details>
                {showStopwatch && (
                    <div ref={stopwatch} className="stopwatch-panel">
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
                                    <p>Review this reading, then confirm it or retry the trial.</p>
                                </>
                            ) : phase === 'timing' ? (
                                <>
                                    <strong>
                                        {cycleText('Press T after {count} full cycles.')}
                                    </strong>
                                    <p>
                                        Count each left-to-right return through the vertical line.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <strong>When should I press T?</strong>
                                    <p>
                                        Press T as the bob crosses 0° from left to right. Start
                                        counting from zero.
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
                                      ? 'Count complete oscillations'
                                      : 'Manual start and stop'}
                            </span>
                            {countValid && <span>N = {oscillationCount}</span>}
                        </div>
                        {measuring ? (
                            <>
                                <button
                                    data-cue-target="true"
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
                                <TargetCue>
                                    {phase === 'timing'
                                        ? cycleText('Stop after {count} cycles')
                                        : t('Start at 0° moving right')}
                                </TargetCue>
                            </>
                        ) : (
                            <div className="period-reading">
                                <span>
                                    Measured period{' '}
                                    <small>t / {countValid ? oscillationCount : 'N'}</small>
                                </span>
                                <strong>
                                    {canConfirm
                                        ? measuredPeriod(
                                              snapshot.stopwatch.readingS,
                                              oscillationCount,
                                          ).toFixed(3)
                                        : '—'}{' '}
                                    <small>s</small>
                                </strong>
                            </div>
                        )}
                    </div>
                )}
            </section>
            <section className="lab-card">
                <div className="workspace-records-heading">
                    <h3>Recorded trials</h3>
                    <span>{records.length} confirmed</span>
                </div>
                <small className="pendulum-session-note">{UI.localSession}</small>
                {records.length > 0 ? (
                    <TrialDataTable records={records.slice(-2)} compact />
                ) : (
                    <p className="table-empty">Confirmed readings appear here.</p>
                )}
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
            </section>
        </div>,
    );

    const stage = (
        <>
            <div className="lab-stage-view">
                <div className="scene-container">
                    <GuidedLabScene
                        simulation={sim}
                        snapshot={snapshot}
                        onDragStart={beginDrag}
                        onDrag={drag}
                        onDragEnd={release}
                        labels={labels}
                        view={view}
                        quality={quality}
                        bobCue={
                            phase === 'armed'
                                ? t('Drag to {angle} and release').replace('{angle}', releaseTarget)
                                : undefined
                        }
                    />
                </div>
                <StageToolbar
                    onResetView={() => setView({ name: 'default' })}
                    viewPicker={
                        <label className="stage-tool stage-quality">
                            <select
                                aria-label={t('Camera views')}
                                value=""
                                onChange={(event) =>
                                    setView({ name: event.target.value as PendulumView })
                                }
                            >
                                <option disabled value="">
                                    {t('Camera views')}
                                </option>
                                <option value="room">{t('Wide view')}</option>
                                <option value="bench">{t('Bench view')}</option>
                                <option value="scale">{t('Protractor close-up')}</option>
                            </select>
                        </label>
                    }
                    labels={labels}
                    onToggleLabels={() => setLabels((value) => !value)}
                    quality={quality}
                    onQuality={setQuality}
                />
                {!canRun && !canConfirm && !measuring && <StageHint />}
                {message &&
                    localize(
                        <div className="stage-overlay">
                            <div
                                className="stage-message tone-warning workspace-alert"
                                role="alert"
                            >
                                <Info size={17} />
                                <p>{message}</p>
                                <button
                                    className="icon-button"
                                    onClick={() => setMessage('')}
                                    aria-label="Dismiss message"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>,
                    )}
            </div>
            {localize(
                <StageBar
                    status={
                        <>
                            <button
                                className="pendulum-restart"
                                disabled={locked}
                                title={t(lockTitle ?? UI.restart)}
                                aria-label={t(UI.restart)}
                                onClick={() => setDialog('restart')}
                            >
                                <RotateCcw size={15} />
                                <span>{t(UI.restart)}</span>
                            </button>
                            {!measuring && (
                                <span className="pendulum-status-copy">
                                    {t(
                                        phase === 'setup'
                                            ? !countValid
                                                ? INVALID_COUNT
                                                : canRun
                                                  ? 'Conditions ready. Select Run.'
                                                  : 'Match the required length and mass first.'
                                            : phase === 'armed'
                                              ? 'Hold, drag and release the bob.'
                                              : phase === 'provisional'
                                                ? 'Confirm or retry this reading.'
                                                : 'Retry to recover.',
                                    )}
                                </span>
                            )}
                        </>
                    }
                >
                    {phase === 'setup' && (
                        <button
                            className="button primary"
                            data-action-cue={canRun ? t('Run here') : undefined}
                            disabled={!canRun}
                            title={countValid ? (controls.run.reason ?? undefined) : INVALID_COUNT}
                            onClick={arm}
                        >
                            {UI.run}
                            <ArrowRight size={17} />
                        </button>
                    )}
                    {measuring && (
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
                        <button className="button secondary" onClick={reset}>
                            <RotateCcw size={15} />
                            {UI.retry}
                        </button>
                    )}
                    {phase === 'provisional' && (
                        <button
                            className="button primary"
                            disabled={!canConfirm}
                            data-action-cue={canConfirm ? t('Save the reading here') : undefined}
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
                </StageBar>,
            )}
        </>
    );

    return (
        <LabWorkspace
            className="pendulum-workspace"
            storageKey="pendulum"
            assistantOpen={assistant}
            header={header}
            banner={banner}
            left={{ title: 'Instructions', className: 'guidance-panel', content: instructionPanel }}
            right={{ title: 'Controls & data', content: controlPanel }}
            stageLabel={t('Simple Pendulum experiment workspace')}
            stage={stage}
        >
            {assistant && (
                <AiContextualChatSidebar
                    mode={mode}
                    phase={phase}
                    snapshot={snapshot}
                    records={records}
                    onClose={() => setAssistant(false)}
                    onApply={applyParameters}
                />
            )}
            {dataOpen &&
                localize(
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
                    </Modal>,
                )}
            {dialog &&
                localize(
                    <Modal
                        title={
                            dialog === 'restart'
                                ? 'Restart this experiment?'
                                : 'Leave this experiment?'
                        }
                        onClose={() => setDialog(null)}
                    >
                        <p>
                            {dialog === 'restart'
                                ? `This clears the ${records.length} confirmed readings in this ${mode === 'guided' ? 'Guided' : 'Open Lab'} attempt. Retry trial keeps confirmed readings instead.`
                                : 'Confirmed readings survive a reload in this tab. An unconfirmed reading will be discarded.'}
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
                    </Modal>,
                )}
        </LabWorkspace>
    );
}
