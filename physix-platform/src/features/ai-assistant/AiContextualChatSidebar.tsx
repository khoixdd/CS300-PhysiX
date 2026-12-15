import { ArrowUpRight, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { GUIDED_TRIAL_PLAN, type LabMode } from '@/experiments/simple-pendulum';
import { useWorksheetStore } from '@/store/useWorksheetStore';

import AssistantPanel from './AssistantPanel';

const TOPICS = ['What should I do next?', 'How does the timer work?', 'What affects the period?'];

/** Simple Pendulum assistant: built-in guidance plus a confirm-before-apply setting suggestion. */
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
    const count = useWorksheetStore((state) => state.guidedRecords.length);
    const target = GUIDED_TRIAL_PLAN[Math.min(count, 5)];
    const answerFor = (topic: string) =>
        topic.includes('period')
            ? 'For this small-angle pendulum model, T = 2π√(l/g). Length affects the period; bob mass does not. Compare your own timed readings before drawing a conclusion.'
            : topic.includes('timer')
              ? 'Press T or Start timer as the bob crosses the centre from left to right. Count 0 there. Count each return in the same direction, then stop at N shown beside the stopwatch.'
              : phase === 'setup' && mode === 'guided'
                ? `Prepare trial ${count + 1}: set the length to ${target.lengthM.toFixed(2)} m and mass to ${target.massKg * 1000} g. Then select Run, drag the bob to ${target.releaseAngleDeg}° and release it.`
                : phase === 'provisional'
                  ? 'Your reading has stopped but is not confirmed yet. Retry discards this reading only. Next trial or Confirm measurements commits it and preserves the recorded values.'
                  : 'Use the experiment instructions and recorded observations. In Open Lab you choose supported conditions freely; physical validity and immutable records still apply.';
    return (
        <AssistantPanel
            contextLine={
                <>
                    Simple Pendulum ·{' '}
                    {mode === 'guided' ? `Guided · Trial ${Math.min(count + 1, 6)}/6` : 'Open Lab'}
                </>
            }
            topics={TOPICS}
            answerFor={answerFor}
            onClose={onClose}
            renderExtras={(setFeedback) =>
                phase === 'setup' &&
                mode === 'guided' &&
                count < 6 && (
                    <SettingSuggestion
                        lengthM={target.lengthM}
                        massKg={target.massKg}
                        onApply={(lengthM, massKg) =>
                            setFeedback(
                                onApply(lengthM, massKg)
                                    ? 'Settings applied after validation.'
                                    : 'This change is not available in the current experiment state.',
                            )
                        }
                    />
                )
            }
        />
    );
}

/** Proposed trial settings; applied only after explicit confirmation and revalidation. */
function SettingSuggestion({
    lengthM,
    massKg,
    onApply,
}: {
    lengthM: number;
    massKg: number;
    onApply: (lengthM: number, massKg: number) => void;
}) {
    const [review, setReview] = useState(false);
    const firstAction = useRef<HTMLButtonElement>(null);
    const previousReview = useRef(review);
    // The clicked button unmounts on each transition. Keep Escape inside the panel.
    useEffect(() => {
        if (previousReview.current !== review) firstAction.current?.focus();
        previousReview.current = review;
    }, [review]);
    return (
        <div className="suggestion-card">
            <span className="eyebrow">OPTIONAL SETTING CHANGE</span>
            <h3>Prepare this trial’s length & mass</h3>
            <p>
                {lengthM.toFixed(2)} m · {massKg * 1000} g
            </p>
            {review ? (
                <>
                    <p>
                        Apply these settings? The current state and parameter bounds will be checked
                        again.
                    </p>
                    <div className="button-row">
                        <button
                            ref={firstAction}
                            className="button secondary"
                            onClick={() => setReview(false)}
                        >
                            Ignore
                        </button>
                        <button
                            className="button primary"
                            onClick={() => {
                                onApply(lengthM, massKg);
                                setReview(false);
                            }}
                        >
                            <Check size={15} />
                            Confirm & apply
                        </button>
                    </div>
                </>
            ) : (
                <button ref={firstAction} className="text-link" onClick={() => setReview(true)}>
                    Review suggestion <ArrowUpRight size={15} />
                </button>
            )}
        </div>
    );
}
