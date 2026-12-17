import {
    ArrowUpRight,
    BookOpen,
    Check,
    Loader2,
    Lock,
    RotateCw,
    Send,
    Sparkles,
    WifiOff,
    X,
} from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { useLocale } from '@/content/localize';
import {
    askLiveAssistant,
    type AssistantErrorCode,
    isLiveAssistantConfigured,
    type LiveAssistantContext,
    type LiveAssistantReply,
    MAX_ASSISTANT_QUESTION_LENGTH,
    type SuggestedAction,
} from '@/services/aiAssistantService';

import type { SuggestionCheck } from './assistantLiveContext';

/**
 * Shared Level 2 assistant panel for every experiment workspace (UC05,
 * SCRUM-94, SAD v2.7.1 §4.4.5).
 *
 * - Vision NFR-U8: it opens beside the bench as a non-modal side panel (the
 *   workspace reserves its width with `.assistant-open`). Focus moves into it
 *   on open; Escape or the close button closes it; focus returns to the
 *   control that opened it.
 * - Suggested topics answer instantly from built-in guidance. A typed question
 *   goes with the live experiment context to the PhysiX server, which asks
 *   OpenAI GPT-4o mini (the key stays on the server).
 * - Request states: idle → sending → answered / unavailable. The loading state
 *   is rendered on Send (well within 200 ms); after 15 s, or on any failure,
 *   the panel shows the built-in guidance with Try again. The request is
 *   asynchronous, so the simulation, stopwatch and controls never wait for it.
 *   Leaving the workspace cancels it; a duplicate Send is ignored.
 * - Advisory only: a suggested setting change is shown as a card. It is applied
 *   only after Apply, and only if the workspace's validation accepts it against
 *   the live state; an answer for an earlier state is marked and its suggestion
 *   is discarded. The assistant never runs the stopwatch, wires or switches,
 *   records, confirms or deletes readings, completes steps or unlocks Open Lab.
 */
export interface LiveAssistantBinding {
    /** Live context of Table AI-A, rebuilt from the store on every render. */
    readonly context: LiveAssistantContext;
    /** Table AI-B: questions are not allowed while a measurement must not be disturbed. */
    readonly questionLock: string | null;
    readonly validate: (action: SuggestedAction) => SuggestionCheck;
    /** Dispatches the normal command; false when the experiment refuses it. */
    readonly apply: (action: SuggestedAction) => boolean;
    readonly describe: (action: SuggestedAction) => string;
}

export interface AssistantPanelProps {
    /**
     * Experiment and position, for example "Simple Pendulum · Guided · Trial 2/6".
     * A node keeps separate text runs, so each one can be translated on its own.
     */
    contextLine: ReactNode;
    /** Suggested questions; the first is shown when the panel opens. */
    topics: readonly string[];
    /** Built-in answer for a suggested topic or a typed question. */
    answerFor: (topic: string) => string;
    onClose: () => void;
    /** Optional experiment-specific card shown below the answer. */
    renderExtras?: (setFeedback: (message: string) => void) => ReactNode;
    /** Live AI binding of the workspace. */
    live?: LiveAssistantBinding;
    /** Overrides the build-time backend check (tests). */
    liveConfigured?: boolean;
    /** Replaces the network call (tests). */
    ask?: typeof askLiveAssistant;
}

type Exchange =
    | { readonly kind: 'built-in'; readonly question: string; readonly answer: string }
    | { readonly kind: 'sending'; readonly question: string }
    | {
          readonly kind: 'answered';
          readonly question: string;
          readonly reply: LiveAssistantReply;
      }
    | {
          readonly kind: 'unavailable';
          readonly question: string;
          readonly error: AssistantErrorCode;
          readonly guidance: string;
      };

type SuggestionStatus = 'open' | 'applied' | 'ignored' | 'rejected';

function useOnline(): boolean {
    const [online, setOnline] = useState(() =>
        typeof navigator === 'undefined' ? true : navigator.onLine !== false,
    );
    useEffect(() => {
        const update = () => setOnline(navigator.onLine !== false);
        window.addEventListener('online', update);
        window.addEventListener('offline', update);
        return () => {
            window.removeEventListener('online', update);
            window.removeEventListener('offline', update);
        };
    }, []);
    return online;
}

const ERROR_DETAIL: Record<AssistantErrorCode, string> = {
    NOT_CONFIGURED: '',
    OFFLINE: 'You are offline.',
    TIMEOUT: 'The AI service did not answer in time.',
    PROVIDER_ERROR: 'The AI service did not answer.',
    RATE_LIMITED: 'Too many questions in a short time. Wait a minute, then try again.',
    INVALID_REQUEST: 'The question could not be sent. Shorten it and try again.',
    ABORTED: '',
};

export default function AssistantPanel({
    contextLine,
    topics,
    answerFor,
    onClose,
    renderExtras,
    live,
    liveConfigured,
    ask = askLiveAssistant,
}: AssistantPanelProps) {
    const { localize, locale } = useLocale();
    const tr = (en: string, vi: string) => (locale === 'vi' ? vi : en);
    const panel = useRef<HTMLElement>(null);
    // NFR-U8: focus moves into the panel when it opens and returns to the
    // control that opened it when it closes (if that control can still take
    // focus, e.g. it is not disabled by a running measurement).
    useEffect(() => {
        const opener =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
        panel.current?.focus();
        return () => {
            if (opener?.isConnected && !opener.matches(':disabled')) opener.focus();
        };
    }, []);

    const configured = Boolean(live) && (liveConfigured ?? isLiveAssistantConfigured());
    const online = useOnline();
    const first = topics[0] ?? '';
    const [exchange, setExchange] = useState<Exchange>({
        kind: 'built-in',
        question: first,
        answer: answerFor(first),
    });
    const [question, setQuestion] = useState('');
    const [feedback, setFeedback] = useState('');
    const [suggestion, setSuggestion] = useState<SuggestionStatus>('open');

    // One request at a time; leaving the workspace (unmount) cancels it.
    const pending = useRef<AbortController | null>(null);
    useEffect(() => () => pending.current?.abort(), []);

    const questionLock = live?.questionLock ?? null;
    const sending = exchange.kind === 'sending';

    const send = async (text: string) => {
        if (!live || pending.current || questionLock) return;
        const controller = new AbortController();
        pending.current = controller;
        setFeedback('');
        setSuggestion('open');
        // Rendered on this event, before any network work (loading ≤ 200 ms).
        setExchange({ kind: 'sending', question: text });
        const reply = await ask(live.context, text, { signal: controller.signal });
        if (pending.current !== controller) return;
        pending.current = null;
        if (reply.error === 'ABORTED') return;
        if (reply.source === 'provider' && reply.answer) {
            setExchange({ kind: 'answered', question: text, reply });
            return;
        }
        if (reply.answer && !reply.degraded && !reply.error) {
            // The server has no provider key: deterministic built-in guidance.
            setExchange({ kind: 'built-in', question: text, answer: reply.answer });
            setFeedback(
                'Live AI is not configured on the PhysiX server. The response above is built-in guidance, not a generated answer.',
            );
            return;
        }
        setExchange({
            kind: 'unavailable',
            question: text,
            error: reply.error ?? 'PROVIDER_ERROR',
            guidance: reply.answer ?? answerFor(text),
        });
    };

    const submitTyped = () => {
        const text = question.trim();
        if (!text || sending) return;
        setQuestion('');
        if (configured) {
            void send(text);
            return;
        }
        setExchange({ kind: 'built-in', question: text, answer: answerFor(text) });
        setSuggestion('open');
        setFeedback(
            'Live AI is unavailable. The response above is built-in guidance, not a generated answer.',
        );
    };

    // Stale answer (T-AI-14): the experiment changed after the question was sent.
    const reply = exchange.kind === 'answered' ? exchange.reply : null;
    // Applying the answer's own suggestion changes the state on purpose: not stale.
    const stale = Boolean(
        reply &&
        live &&
        suggestion !== 'applied' &&
        reply.contextRevision !== live.context.contextRevision,
    );
    const action = reply?.suggestion ?? null;
    const check = action && live ? live.validate(action) : null;

    const applySuggestion = () => {
        if (!action || !live) return;
        const verdict = live.validate(action);
        if (!verdict.ok) {
            setSuggestion('rejected');
            setFeedback(
                `${tr('This change cannot be applied:', 'Không thể áp dụng thay đổi này:')} ${verdict.reason}`,
            );
            return;
        }
        if (live.apply(action)) {
            setSuggestion('applied');
            setFeedback('Change applied.');
        } else {
            setSuggestion('rejected');
            setFeedback('This change is not available in the current experiment state.');
        }
    };

    const statusText = sending ? 'Asking the AI lab assistant…' : (questionLock ?? feedback);
    // UC05 alternative flow: offline disables the question box (built-in topics stay available).
    const inputDisabled = sending || Boolean(questionLock) || (configured && !online);

    return localize(
        <aside
            ref={panel}
            className="assistant-drawer"
            role="dialog"
            aria-modal="false"
            aria-label="Lab assistant"
            tabIndex={-1}
            onKeyDown={(event) => {
                if (event.key === 'Escape') {
                    event.stopPropagation();
                    onClose();
                }
            }}
        >
            <div className="assistant-header">
                <span className="assistant-symbol">
                    <Sparkles size={21} />
                </span>
                <div>
                    <h2>Your lab companion</h2>
                    <p>{contextLine}</p>
                </div>
                <button className="icon-button" onClick={onClose} aria-label="Close assistant">
                    <X size={19} />
                </button>
            </div>
            <div className="assistant-body" aria-busy={sending}>
                {!configured ? (
                    <div className="offline-notice">
                        <WifiOff size={16} />
                        <div>
                            <strong>Live AI is not connected</strong>
                            <p>
                                Built-in guidance is available. Your experiment continues normally.
                            </p>
                        </div>
                    </div>
                ) : !online ? (
                    <div className="offline-notice">
                        <WifiOff size={16} />
                        <div>
                            <strong>You are offline</strong>
                            <p>
                                Built-in guidance is available. Your experiment continues normally.
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="assistant-live-note">
                        <Sparkles size={13} />
                        Type a question to ask the live AI about your current experiment.
                    </p>
                )}
                <span className="eyebrow">EXPLORE A QUESTION</span>
                <div className="suggested-questions">
                    {topics.map((text) => (
                        <button
                            key={text}
                            disabled={sending}
                            onClick={() => {
                                setExchange({
                                    kind: 'built-in',
                                    question: text,
                                    answer: answerFor(text),
                                });
                                setSuggestion('open');
                                setFeedback('');
                            }}
                        >
                            {text}
                            <ArrowUpRight size={16} />
                        </button>
                    ))}
                </div>
                <div className="chat-question">{exchange.question}</div>

                {exchange.kind === 'sending' && (
                    <div className="assistant-answer assistant-loading" data-state="sending">
                        <Loader2 size={18} className="assistant-spinner" />
                        <div>
                            <span className="eyebrow">AI LAB ASSISTANT</span>
                            <p>Thinking about your experiment… The lab keeps running.</p>
                        </div>
                    </div>
                )}

                {exchange.kind === 'built-in' && (
                    <div className="assistant-answer" data-state="built-in">
                        <BookOpen size={18} />
                        <div>
                            <span className="eyebrow">BUILT-IN GUIDANCE</span>
                            <p>{exchange.answer}</p>
                        </div>
                    </div>
                )}

                {exchange.kind === 'answered' && (
                    <div className="assistant-answer" data-state="answered">
                        <Sparkles size={18} />
                        <div>
                            <span className="eyebrow">AI ANSWER</span>
                            {/* Generated text in the learner's language; never passed through the dictionary. */}
                            <p translate="no">{exchange.reply.answer}</p>
                            {stale && (
                                <p className="assistant-stale" data-testid="assistant-stale">
                                    This answer refers to an earlier state of the experiment.
                                </p>
                            )}
                            <p className="assistant-disclaimer">
                                AI answers can be wrong. Check with your textbook or teacher.
                            </p>
                        </div>
                    </div>
                )}

                {exchange.kind === 'unavailable' && (
                    <>
                        <div
                            className="offline-notice assistant-unavailable"
                            data-state="unavailable"
                        >
                            <WifiOff size={16} />
                            <div>
                                <strong>
                                    The AI lab assistant is not available right now. Your experiment
                                    is not affected.
                                </strong>
                                {ERROR_DETAIL[exchange.error] && (
                                    <p>{ERROR_DETAIL[exchange.error]}</p>
                                )}
                            </div>
                        </div>
                        <div className="assistant-answer" data-state="built-in">
                            <BookOpen size={18} />
                            <div>
                                <span className="eyebrow">BUILT-IN GUIDANCE</span>
                                <p translate="no">{exchange.guidance}</p>
                            </div>
                        </div>
                        <button
                            className="button secondary small-button assistant-retry"
                            disabled={Boolean(questionLock) || !online}
                            onClick={() => void send(exchange.question)}
                        >
                            <RotateCw size={14} />
                            Try again
                        </button>
                    </>
                )}

                {action && live && !stale && suggestion !== 'ignored' && (
                    <div
                        className="suggestion-card assistant-suggestion"
                        data-testid="ai-suggestion"
                    >
                        <span className="eyebrow">SUGGESTED CHANGE</span>
                        <h3 translate="no">{live.describe(action)}</h3>
                        {action.reason && <p translate="no">{action.reason}</p>}
                        {suggestion === 'open' && (
                            <>
                                <p>
                                    Nothing changes until you select Apply. The current state and
                                    limits are checked again first.
                                </p>
                                {check && !check.ok && check.code === 'LOCKED' && (
                                    <p className="assistant-lock">
                                        <Lock size={13} /> {check.reason}
                                    </p>
                                )}
                                <div className="button-row">
                                    <button
                                        className="button secondary"
                                        onClick={() => {
                                            setSuggestion('ignored');
                                            setFeedback('Suggestion ignored. Nothing was changed.');
                                        }}
                                    >
                                        Ignore
                                    </button>
                                    <button
                                        className="button primary"
                                        disabled={Boolean(
                                            check && !check.ok && check.code === 'LOCKED',
                                        )}
                                        onClick={applySuggestion}
                                    >
                                        <Check size={15} />
                                        Apply
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {renderExtras?.(setFeedback)}
                {statusText && (
                    <p role="status" className="assistant-feedback">
                        {statusText}
                    </p>
                )}
            </div>
            <form
                className="assistant-input"
                onSubmit={(event) => {
                    event.preventDefault();
                    submitTyped();
                }}
            >
                <label className="sr-only" htmlFor="assistant-question">
                    Ask about this experiment
                </label>
                <input
                    id="assistant-question"
                    value={question}
                    maxLength={MAX_ASSISTANT_QUESTION_LENGTH}
                    disabled={inputDisabled}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="Ask about this experiment…"
                />
                <button
                    className="icon-button"
                    disabled={!question.trim() || inputDisabled}
                    aria-label="Send question"
                >
                    {sending ? (
                        <Loader2 size={18} className="assistant-spinner" />
                    ) : (
                        <Send size={18} />
                    )}
                </button>
            </form>
        </aside>,
    );
}
