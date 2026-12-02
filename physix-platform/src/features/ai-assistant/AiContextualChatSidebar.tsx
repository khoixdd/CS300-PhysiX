import { ArrowUpRight, BookOpen, Check, Send, Sparkles, WifiOff, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { useLocale } from '@/content/localize';
import { GUIDED_TRIAL_PLAN, type LabMode } from '@/experiments/simple-pendulum';
import { useWorksheetStore } from '@/store/useWorksheetStore';

export default function AiContextualChatSidebar({
    mode,
    phase,
    onClose,
    onApply,
}: {
    mode: LabMode;
    phase: string;
    onClose: () => void;
    onApply: (lengthM: number, massKg: number) => boolean;
}) {
    const { localize } = useLocale();
    const panel = useRef<HTMLElement>(null);
    // Vision NFR-U8: focus moves into the panel when it opens and returns to
    // the control that opened it when it closes (if that control can still
    // take focus, e.g. it is not disabled by a running measurement).
    useEffect(() => {
        const opener =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
        panel.current?.focus();
        return () => {
            if (opener?.isConnected && !opener.matches(':disabled')) opener.focus();
        };
    }, []);

    const count = useWorksheetStore((state) => state.guidedRecords.length);
    const target = GUIDED_TRIAL_PLAN[Math.min(count, 5)];
    const [topic, setTopic] = useState('What should I do next?');
    const [question, setQuestion] = useState('');
    const [review, setReview] = useState(false);
    const [feedback, setFeedback] = useState('');
    const response = topic.includes('period')
        ? 'For this small-angle pendulum model, T = 2π√(l/g). Length affects the period; bob mass does not. Compare your own timed readings before drawing a conclusion.'
        : topic.includes('timer')
          ? 'Run only prepares the bob. After releasing it, start the stopwatch yourself with T or Start timer. Count ten full oscillations, then use T or Stop timer. The system does not count or stop for you.'
          : phase === 'setup' && mode === 'guided'
            ? `Prepare trial ${count + 1}: set the length to ${target.lengthM.toFixed(2)} m and mass to ${target.massKg * 1000} g. Then select Run, drag the bob to ${target.releaseAngleDeg}° and release it.`
            : phase === 'provisional'
              ? 'Your reading has stopped but is not confirmed yet. Retry discards this reading only. Next trial or Confirm measurements commits it and preserves the recorded values.'
              : 'Use the experiment instructions and recorded observations. In Open Lab you choose supported conditions freely; physical validity and immutable records still apply.';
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
                    <p>
                        Simple Pendulum ·{' '}
                        {mode === 'guided'
                            ? `Guided · Trial ${Math.min(count + 1, 6)}/6`
                            : 'Open Lab'}
                    </p>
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
                    {[
                        'What should I do next?',
                        'How does the timer work?',
                        'What affects the period?',
                    ].map((text) => (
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
                        <p>{response}</p>
                    </div>
                </div>
                {phase === 'setup' && mode === 'guided' && count < 6 && (
                    <div className="suggestion-card">
                        <span className="eyebrow">OPTIONAL SETTING CHANGE</span>
                        <h3>Prepare this trial’s length & mass</h3>
                        <p>
                            {target.lengthM.toFixed(2)} m · {target.massKg * 1000} g
                        </p>
                        {review ? (
                            <>
                                <p>
                                    Apply these settings? The current state and parameter bounds
                                    will be checked again.
                                </p>
                                <div className="button-row">
                                    <button
                                        className="button secondary"
                                        onClick={() => setReview(false)}
                                    >
                                        Ignore
                                    </button>
                                    <button
                                        className="button primary"
                                        onClick={() => {
                                            setFeedback(
                                                onApply(target.lengthM, target.massKg)
                                                    ? 'Settings applied after validation.'
                                                    : 'This change is not available in the current experiment state.',
                                            );
                                            setReview(false);
                                        }}
                                    >
                                        <Check size={15} />
                                        Confirm & apply
                                    </button>
                                </div>
                            </>
                        ) : (
                            <button className="text-link" onClick={() => setReview(true)}>
                                Review suggestion <ArrowUpRight size={15} />
                            </button>
                        )}
                    </div>
                )}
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
                    maxLength={500}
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
