import './lab-workspace.css';

import {
    AlertTriangle,
    Check,
    CheckCircle2,
    Eye,
    FlaskConical,
    Hand,
    ListChecks,
    Maximize,
    Minimize,
    MousePointerClick,
    PanelLeftClose,
    PanelLeftOpen,
    PanelRightClose,
    PanelRightOpen,
    RotateCcw,
} from 'lucide-react';
import { type ReactNode, useCallback, useEffect, useId, useState } from 'react';

import { useLocale } from '@/content/localize';

/* ------------------------------------------------------------ panel state */

type Side = 'left' | 'right';
type PanelState = Record<Side, boolean>;

function readPanels(storageKey: string): PanelState {
    // Narrow laptops start with the instructions folded so the bench has room.
    const fallback: PanelState = {
        left: typeof window === 'undefined' || window.innerWidth >= 1100,
        right: true,
    };
    try {
        const raw = window.localStorage.getItem(`physix.panels.${storageKey}`);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw) as Partial<PanelState>;
        return {
            left: typeof parsed.left === 'boolean' ? parsed.left : fallback.left,
            right: typeof parsed.right === 'boolean' ? parsed.right : fallback.right,
        };
    } catch {
        return fallback;
    }
}

/** Open/closed state of the two side panels, remembered per experiment. */
function usePanels(storageKey: string) {
    const [open, setOpen] = useState<PanelState>(() => readPanels(storageKey));
    const toggle = useCallback(
        (side: Side) =>
            setOpen((current) => {
                const next = { ...current, [side]: !current[side] };
                try {
                    window.localStorage.setItem(
                        `physix.panels.${storageKey}`,
                        JSON.stringify(next),
                    );
                } catch {
                    /* Storage can be blocked; the toggle still works for this visit. */
                }
                return next;
            }),
        [storageKey],
    );
    return { open, toggle };
}

/* ----------------------------------------------------------------- header */

export function LabHeader({
    back,
    title,
    subtitle,
    mode,
    openMode = false,
    actions,
    actionsClassName = '',
}: {
    back: ReactNode;
    title: string;
    subtitle?: string;
    mode: string;
    openMode?: boolean;
    actions: ReactNode;
    actionsClassName?: string;
}) {
    return (
        <header className="lab-header">
            {back}
            <span className="header-divider" aria-hidden="true" />
            <div className="lab-header-title">
                <FlaskConical size={18} aria-hidden="true" />
                <div className="lab-header-text">
                    <strong>{title}</strong>
                    {subtitle && <span>{subtitle}</span>}
                </div>
                <span className={`mode-badge ${openMode ? 'open-mode' : ''}`}>{mode}</span>
            </div>
            <div className={`lab-header-actions ${actionsClassName}`}>{actions}</div>
        </header>
    );
}

/* ------------------------------------------------------------ side panels */

function SidePanel({
    side,
    title,
    open,
    onToggle,
    className = '',
    children,
}: {
    side: Side;
    title: string;
    open: boolean;
    onToggle: () => void;
    className?: string;
    children: ReactNode;
}) {
    const { t } = useLocale();
    const bodyId = useId();
    const label = open ? t(`Hide ${title.toLowerCase()}`) : t(`Show ${title.toLowerCase()}`);
    const Icon =
        side === 'left'
            ? open
                ? PanelLeftClose
                : PanelLeftOpen
            : open
              ? PanelRightClose
              : PanelRightOpen;
    return (
        <aside
            className={`lab-panel lab-panel-${side} ${className}`}
            data-open={open}
            aria-label={t(title)}
        >
            <div className="lab-panel-bar">
                <h2 className="lab-panel-title">{t(title)}</h2>
                <button
                    type="button"
                    className="icon-button lab-panel-toggle"
                    aria-expanded={open}
                    aria-controls={bodyId}
                    aria-label={label}
                    title={label}
                    onClick={onToggle}
                >
                    <Icon size={17} />
                </button>
            </div>
            {/* The body scrolls; it is focusable so keyboard users can scroll it
                even when it holds no controls (WCAG 2.1.1, axe scrollable-region-focusable). */}
            <div
                id={bodyId}
                className="lab-panel-body"
                hidden={!open}
                tabIndex={0}
                role="region"
                aria-label={t(title)}
            >
                {children}
            </div>
        </aside>
    );
}

/* ---------------------------------------------------------------- shell */

export interface PanelSpec {
    /** English source title, for example "Instructions" (translated here). */
    title: string;
    className?: string;
    content: ReactNode;
}

/**
 * Shared experiment workspace: header, optional progress strip, a collapsible
 * instruction panel on the left, the 3D stage in the middle and a collapsible
 * control panel on the right, then a footer. Collapsing a panel gives its
 * width to the stage; the 3D canvas follows its container's size, so the
 * viewport grows without a reload.
 */
export function LabWorkspace({
    className,
    storageKey,
    assistantOpen,
    header,
    banner,
    left,
    right,
    stageLabel,
    stage,
    footer,
    children,
}: {
    className: string;
    storageKey: string;
    assistantOpen: boolean;
    header: ReactNode;
    banner?: ReactNode;
    left: PanelSpec;
    right: PanelSpec;
    stageLabel: string;
    stage: ReactNode;
    footer?: ReactNode;
    children?: ReactNode;
}) {
    const { open, toggle } = usePanels(storageKey);
    return (
        <main
            className={`lab-workspace ${className}${assistantOpen ? ' assistant-open' : ''}`}
            data-left={open.left ? 'open' : 'closed'}
            data-right={open.right ? 'open' : 'closed'}
        >
            {header}
            {banner}
            <div className="lab-body">
                <SidePanel
                    side="left"
                    title={left.title}
                    className={left.className}
                    open={open.left}
                    onToggle={() => toggle('left')}
                >
                    {left.content}
                </SidePanel>
                <section className="lab-stage-area" aria-label={stageLabel}>
                    {stage}
                </section>
                <SidePanel
                    side="right"
                    title={right.title}
                    className={right.className}
                    open={open.right}
                    onToggle={() => toggle('right')}
                >
                    {right.content}
                </SidePanel>
            </div>
            {footer}
            {children}
        </main>
    );
}

/* ---------------------------------------------------------- stage parts */

/** View controls shared by every 3D stage (top-right of the scene). */
export function StageToolbar({
    onResetView,
    viewPicker,
    labels,
    onToggleLabels,
    quality,
    onQuality,
}: {
    onResetView: () => void;
    viewPicker?: ReactNode;
    labels: boolean;
    onToggleLabels: () => void;
    quality?: 'standard' | 'high';
    onQuality?: (quality: 'standard' | 'high') => void;
}) {
    const { t } = useLocale();
    const [fullscreen, setFullscreen] = useState(false);
    useEffect(() => {
        const sync = () => setFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener('fullscreenchange', sync);
        return () => document.removeEventListener('fullscreenchange', sync);
    }, []);
    return (
        <div className="stage-toolbar" role="toolbar" aria-label={t('View controls')}>
            {viewPicker}
            <button
                type="button"
                className="stage-tool"
                aria-label={t('Default view')}
                title={t('Default view')}
                onClick={onResetView}
            >
                <RotateCcw size={15} />
                {!viewPicker && <span>{t('Default view')}</span>}
            </button>
            <button
                type="button"
                className="stage-tool"
                aria-label={t('Apparatus labels')}
                aria-pressed={labels}
                onClick={onToggleLabels}
            >
                <Eye size={15} />
                <span>{t('Apparatus labels')}</span>
            </button>
            {quality && onQuality && (
                <label className="stage-tool stage-quality">
                    <span className="sr-only">{t('Quality')}</span>
                    <select
                        aria-label={t('Quality')}
                        value={quality}
                        onChange={(event) =>
                            onQuality(event.target.value === 'high' ? 'high' : 'standard')
                        }
                    >
                        <option value="standard">{t('Standard')}</option>
                        <option value="high">{t('High')}</option>
                    </select>
                </label>
            )}
            <button
                type="button"
                className="stage-tool icon-only"
                aria-label={t(fullscreen ? 'Exit fullscreen' : 'Fullscreen')}
                title={t(fullscreen ? 'Exit fullscreen' : 'Fullscreen')}
                onClick={() => {
                    if (document.fullscreenElement) void document.exitFullscreen();
                    else void document.documentElement.requestFullscreen().catch(() => undefined);
                }}
            >
                {fullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
            </button>
        </div>
    );
}

/** How to navigate the 3D view (the same wording on every stage). */
export function StageHint({ extra }: { extra?: string }) {
    const { t } = useLocale();
    return (
        <div className="stage-hint" aria-hidden="true">
            <MousePointerClick size={13} />
            <span>{t('Drag to rotate · Right-drag to pan · Scroll to zoom')}</span>
            {extra && (
                <>
                    <span className="stage-hint-sep">·</span>
                    <span>{extra}</span>
                </>
            )}
        </div>
    );
}

/** Bottom bar of the stage: a status message on the left, the main actions on the right. */
export function StageBar({ status, children }: { status: ReactNode; children?: ReactNode }) {
    return (
        <div className="lab-action-bar">
            <div className="action-status">{status}</div>
            <div className="action-buttons">{children}</div>
        </div>
    );
}

export function LabFooter({ children }: { children: ReactNode }) {
    return <footer className="workspace-footer">{children}</footer>;
}

/* ------------------------------------------------------------ progress */

export interface ProgressItem {
    key: string | number;
    /** Text inside the dot (number) when not done. */
    marker: ReactNode;
    /** Short caption under the dot, optional. */
    caption?: string;
    /** Accessible name of the step. */
    label: string;
    state: 'done' | 'current' | 'todo';
}

export function ProgressStrip({
    eyebrow,
    counter,
    total,
    items,
    aside,
    label,
}: {
    eyebrow?: string;
    counter: ReactNode;
    total: ReactNode;
    items: ProgressItem[];
    aside?: ReactNode;
    label: string;
}) {
    return (
        <div className="lab-progress guided-progress" aria-label={label}>
            <div className="trial-progress-label">
                {eyebrow && <span className="eyebrow">{eyebrow}</span>}
                <strong>
                    {counter} <span>/ {total}</span>
                </strong>
            </div>
            <ol className="trial-dots">
                {items.map((item) => (
                    <li
                        key={item.key}
                        className={`trial-progress-dot ${item.state === 'todo' ? '' : item.state}`}
                        aria-current={item.state === 'current' ? 'step' : undefined}
                        aria-label={item.label}
                        title={item.label}
                    >
                        {item.state === 'done' ? <Check size={13} /> : item.marker}
                        {item.caption && <small>{item.caption}</small>}
                    </li>
                ))}
            </ol>
            {aside && <div className="progress-topic">{aside}</div>}
        </div>
    );
}

/* -------------------------------------------------------- instructions */

export interface InstructionContent {
    /** What to do, in order. */
    steps: readonly string[];
    /** Where to interact (on the bench or in the panels). */
    where?: string;
    /** What the student should see when the step is done right. */
    expect?: string;
    /** Frequent mistakes and how to avoid them. */
    mistakes?: readonly string[];
}

/**
 * The same instruction layout for every experiment: numbered actions, where to
 * interact, the expected result, and common mistakes. Strings arrive already
 * in the display language.
 */
export function InstructionGuide({
    content,
    labels,
}: {
    content: InstructionContent;
    labels: { steps: string; where: string; expect: string; mistakes: string };
}) {
    return (
        <div className="instruction-guide">
            <section aria-label={labels.steps}>
                <h3 className="instruction-heading">
                    <ListChecks size={14} aria-hidden="true" />
                    {labels.steps}
                </h3>
                <ol className="instruction-steps">
                    {content.steps.map((step) => (
                        <li key={step}>{step}</li>
                    ))}
                </ol>
            </section>
            {content.where && (
                <section aria-label={labels.where}>
                    <h3 className="instruction-heading">
                        <Hand size={14} aria-hidden="true" />
                        {labels.where}
                    </h3>
                    <p>{content.where}</p>
                </section>
            )}
            {content.expect && (
                <section aria-label={labels.expect} className="instruction-expect">
                    <h3 className="instruction-heading">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        {labels.expect}
                    </h3>
                    <p>{content.expect}</p>
                </section>
            )}
            {content.mistakes && content.mistakes.length > 0 && (
                <section aria-label={labels.mistakes} className="instruction-mistakes">
                    <h3 className="instruction-heading">
                        <AlertTriangle size={14} aria-hidden="true" />
                        {labels.mistakes}
                    </h3>
                    <ul>
                        {content.mistakes.map((mistake) => (
                            <li key={mistake}>{mistake}</li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}
