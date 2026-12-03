import { ArrowUpRight, BookOpen, Send, Sparkles, WifiOff, X } from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { useLocale } from '@/content/localize';
import { MAX_ASSISTANT_QUESTION_LENGTH } from '@/services/aiAssistantService';

/**
 * Shared Level 2 assistant panel for every experiment workspace.
 *
 * - Vision NFR-U8: it opens beside the bench as a non-modal side panel (the
 *   workspace reserves its width with `.assistant-open`). Focus moves into it
 *   on open; Escape or the close button closes it; focus returns to the
 *   control that opened it.
 * - Advisory only: it shows guidance and never changes the simulation itself.
 *   A workspace may add a confirm-before-apply card through `renderExtras`,
 *   which must validate the change against the current state.
 * - The chrome uses English source copy translated by `localize()`. The
 *   experiment-specific strings (context, topics, answers) are passed in
 *   already localized, or as English source copy with VI dictionary entries.
 */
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
}

export default function AssistantPanel({
    contextLine,
    topics,
    answerFor,
    onClose,
    renderExtras,
}: AssistantPanelProps) {
    const { localize } = useLocale();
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

    const [topic, setTopic] = useState(topics[0] ?? '');
    const [question, setQuestion] = useState('');
    const [feedback, setFeedback] = useState('');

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
            <div className="assistant-body">
                <div className="offline-notice">
                    <WifiOff size={16} />
                    <div>
                        <strong>Live AI is not connected</strong>
                        <p>Built-in guidance is available. Your experiment continues normally.</p>
                    </div>
                </div>
                <span className="eyebrow">EXPLORE A QUESTION</span>
                <div className="suggested-questions">
                    {topics.map((text) => (
                        <button
                            key={text}
                            onClick={() => {
                                setTopic(text);
                                setFeedback('');
                            }}
                        >
                            {text}
                            <ArrowUpRight size={16} />
                        </button>
                    ))}
                </div>
                <div className="chat-question">{topic}</div>
                <div className="assistant-answer">
                    <BookOpen size={18} />
                    <div>
                        <span className="eyebrow">BUILT-IN GUIDANCE</span>
                        <p>{answerFor(topic)}</p>
                    </div>
                </div>
                {renderExtras?.(setFeedback)}
                {feedback && (
                    <p role="status" className="assistant-feedback">
                        {feedback}
                    </p>
                )}
            </div>
            <form
                className="assistant-input"
                onSubmit={(event) => {
                    event.preventDefault();
                    if (question.trim()) {
                        setTopic(question.trim());
                        setQuestion('');
                        setFeedback(
                            'Live AI is unavailable. The response above is built-in guidance, not a generated answer.',
                        );
                    }
                }}
            >
                <label className="sr-only" htmlFor="assistant-question">
                    Ask about this experiment
                </label>
                <input
                    id="assistant-question"
                    value={question}
                    maxLength={MAX_ASSISTANT_QUESTION_LENGTH}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="Ask about this experiment…"
                />
                <button
                    className="icon-button"
                    disabled={!question.trim()}
                    aria-label="Send question"
                >
                    <Send size={18} />
                </button>
            </form>
        </aside>,
    );
}
