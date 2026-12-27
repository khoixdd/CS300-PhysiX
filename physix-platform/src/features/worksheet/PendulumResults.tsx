import {
    ArrowLeft,
    ArrowRight,
    Check,
    CheckCircle2,
    Download,
    FileText,
    FlaskConical,
    Info,
    LockKeyhole,
    RotateCcw,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';

import Modal from '@/components/lab/Modal';
import PeriodPlot from '@/components/lab/PeriodPlot';
import { UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';
import {
    assessGuidedMeasurements,
    CONCLUSION_GROUPS,
    GUIDED_ANGLE_TOLERANCE_DEG,
    GUIDED_TRIAL_PLAN,
    kilogramsToGrams,
    type LabMode,
    measuredPeriod,
    missingConclusionAnswers,
    PAIR_TOPICS,
    type PendulumTrialRecord,
    PERIOD_FORMULAS,
    radToDeg,
} from '@/experiments/simple-pendulum';
import { useWorksheetStore } from '@/store/useWorksheetStore';

import TrialDataTable from './TrialDataTable';

function PairReadings({
    records,
    ids,
}: {
    records: readonly PendulumTrialRecord[];
    ids: readonly number[];
}) {
    const { localize } = useLocale();

    return localize(
        <div className="paired-readings">
            {ids.map((id) => {
                const record = records.find((item) => item.trial === id);
                return (
                    <div className="reading-card" key={id}>
                        <span className="eyebrow">TRIAL {id}</span>
                        <strong>
                            {record
                                ? measuredPeriod(record.elapsedS, record.oscillationCount).toFixed(
                                      3,
                                  )
                                : '—'}{' '}
                            <small>s</small>
                        </strong>
                        <span>
                            {record
                                ? `${record.lengthM.toFixed(2)} m · ${kilogramsToGrams(record.massKg).toFixed(0)} g · ${Math.abs(radToDeg(record.releaseAngleRad)).toFixed(1)}°`
                                : 'Not recorded'}
                        </span>
                    </div>
                );
            })}
        </div>,
    );
}

export default function PendulumResults() {
    const { localize, locale } = useLocale();

    const { mode: routeMode } = useParams();
    const mode: LabMode = routeMode === 'open' ? 'open' : 'guided';
    const store = useWorksheetStore();
    const records = mode === 'guided' ? store.guidedRecords : store.openRecords;
    const navigate = useNavigate();
    const [selection, setSelection] = useState<readonly number[] | null>(null);
    const [restartOpen, setRestartOpen] = useState(false);
    const [error, setError] = useState('');
    const selected = selection ?? records.map((record) => record.trial);
    const complete = mode === 'guided' && records.length === GUIDED_TRIAL_PLAN.length;
    const assessment = mode === 'guided' ? store.assessment : null;
    // Display the returned domain assessment after submission. Before submission,
    // the same measurement module supplies comparison data, without UI formulas.
    const measurements =
        assessment?.measurements ?? (complete ? assessGuidedMeasurements(records) : null);
    const failed = assessment !== null && !assessment.passed;
    const missing = missingConclusionAnswers(store.answers);
    const choose = (trial: number) =>
        setSelection(
            selected.includes(trial) ? selected.filter((id) => id !== trial) : [...selected, trial],
        );
    const submit = () => {
        try {
            store.submit();
            setError('');
            document
                .getElementById('assessment-summary')
                ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (problem) {
            setError(problem instanceof Error ? problem.message : 'Assessment is unavailable.');
        }
    };
    if (routeMode !== 'guided' && routeMode !== 'open')
        return localize(<Navigate to="/" replace />);
    if (mode === 'open' && !store.openLabUnlocked)
        return localize(<Navigate to="/experiments/simple-pendulum" replace />);
    return localize(
        <main className="results-page page-container">
            <div className="results-breadcrumb">
                <span>
                    <FlaskConical size={16} />
                    Simple Pendulum
                </span>
                <span>/</span>
                <span>{mode === 'guided' ? UI.guided : UI.open}</span>
                <span>/</span>
                <strong>Results</strong>
            </div>
            <div className="results-title">
                <div>
                    <span className="eyebrow">FROM OBSERVATION TO UNDERSTANDING</span>
                    <h1>
                        Your measurements.
                        <br />
                        <span>Your conclusion.</span>
                    </h1>
                    <p>
                        {mode === 'guided'
                            ? 'Explore three controlled comparisons, then evaluate the model using your own observations.'
                            : 'Explore your self-selected trials. Open Lab records do not count towards Guided completion.'}
                    </p>
                </div>
                <div className="results-title-meta">
                    <span className="grade-pill">
                        {`${records.length} confirmed ${records.length === 1 ? 'trial' : 'trials'}`}
                    </span>
                    <span className="muted small">{UI.localSession}</span>
                    {(assessment?.passed || (mode === 'open' && records.length > 0)) && (
                        <Link className="button secondary" to={`/export/${mode}`}>
                            <Download size={16} />
                            {UI.export}
                        </Link>
                    )}
                </div>
            </div>
            {assessment && (
                <section
                    id="assessment-summary"
                    className={`assessment-banner ${assessment.passed ? 'passed' : 'failed'}`}
                    role="status"
                >
                    {assessment.passed ? <CheckCircle2 size={30} /> : <XCircle size={30} />}
                    <div>
                        <h2>
                            {assessment.passed
                                ? 'Guided investigation completed'
                                : 'This attempt did not pass'}
                        </h2>
                        <p>
                            {assessment.passed
                                ? 'All six measurements, three pair checks and four conclusion groups passed. Pendulum Open Lab is unlocked for this session.'
                                : 'Review the checks below. To try again, restart the complete experiment; individual trials or answers cannot be repaired in this assessed attempt.'}
                        </p>
                        {assessment.measurements.trials.map((result, index) => {
                            if (result.angleOk) return null;
                            const target = GUIDED_TRIAL_PLAN[index].releaseAngleDeg;
                            const actual = Math.abs(
                                radToDeg(records[index].releaseAngleRad),
                            ).toFixed(2);
                            return (
                                <p key={result.trial}>
                                    {locale === 'vi'
                                        ? `Lượt ${result.trial}: góc thả ${actual}°. Cần thả ở ${target}° ± ${GUIDED_ANGLE_TOLERANCE_DEG}°.`
                                        : `Trial ${result.trial}: released at ${actual}°. Aim for ${target}° ± ${GUIDED_ANGLE_TOLERANCE_DEG}°.`}
                                </p>
                            );
                        })}
                        <div className="assessment-totals">
                            <span>
                                Measurements:{' '}
                                {
                                    assessment.measurements.trials.filter((item) => item.passed)
                                        .length
                                }
                                /6
                            </span>
                            <span>
                                Pairs:{' '}
                                {assessment.measurements.pairs.filter((item) => item.passed).length}
                                /3
                            </span>
                            <span>
                                Conclusions:{' '}
                                {assessment.conclusions.filter((item) => item.passed).length}/4
                            </span>
                        </div>
                    </div>
                </section>
            )}
            {!records.length ? (
                <div className="empty-state">
                    <FileText size={35} />
                    <h2>No recorded measurements yet</h2>
                    <p>Return to the experiment and confirm a trial to see your data.</p>
                    <Link className="button primary" to={`/lab/pendulum/${mode}`}>
                        Go to experiment <ArrowRight size={16} />
                    </Link>
                </div>
            ) : (
                <>
                    <section className="results-data-grid" id="measurement-data">
                        <div className="surface-card">
                            <div className="card-heading">
                                <div>
                                    <span className="eyebrow">01 / OBSERVE</span>
                                    <h2>Recorded measurements</h2>
                                </div>
                                <span className="subtle-badge">
                                    {mode === 'guided' ? 'Guided' : 'Open Lab'}
                                </span>
                            </div>
                            <TrialDataTable
                                records={records}
                                reference={complete}
                                selected={selected}
                                onSelect={choose}
                            />
                            <div className="data-footnote">
                                <Info size={15} />
                                <span>
                                    Rows are confirmed snapshots. N is the requested count, not an
                                    automatic oscillation measurement.
                                </span>
                            </div>
                        </div>
                        <div className="surface-card chart-card">
                            <PeriodPlot
                                records={records}
                                reference={complete}
                                selected={selected}
                            />
                            <p className="muted small">
                                {selected.length} of {records.length} trials highlighted ·
                                measurements remain unchanged
                            </p>
                        </div>
                    </section>
                    {mode === 'guided' && (
                        <section className="comparison-section">
                            <div className="section-heading">
                                <div>
                                    <span className="eyebrow">02 / COMPARE</span>
                                    <h2>One variable at a time</h2>
                                    <p>
                                        Keep the controlled conditions in view when comparing each
                                        pair.
                                    </p>
                                </div>
                                <span className="muted small">Three pairs · three questions</span>
                            </div>
                            <div className="comparison-grid">
                                {PAIR_TOPICS.map((pair, index) => {
                                    const check = measurements?.pairs[index];
                                    return (
                                        <article className="surface-card pair-card" key={pair.id}>
                                            <span className={`pair-symbol pair-${index}`}>
                                                {pair.symbol}
                                            </span>
                                            <div className="pair-title">
                                                <h3>{pair.title}</h3>
                                                <span>Trials {pair.trials.join(' & ')}</span>
                                            </div>
                                            <PairReadings records={records} ids={pair.trials} />
                                            <p className="pair-held">Held constant: {pair.held}</p>
                                            {check && (
                                                <div className="pair-ratio">
                                                    <span>
                                                        Measured ratio{' '}
                                                        <b>{check.measuredRatio.toFixed(3)}</b>
                                                    </span>
                                                    <span>
                                                        Reference{' '}
                                                        <b>{check.requiredRatio.toFixed(3)}</b>
                                                    </span>
                                                    <span>
                                                        Deviation{' '}
                                                        <b>{check.deviationPercent.toFixed(2)}%</b>
                                                    </span>
                                                </div>
                                            )}
                                            {assessment && check && (
                                                <span
                                                    className={`check-result ${check.passed ? 'good' : 'bad'}`}
                                                >
                                                    {check.passed ? (
                                                        <Check size={14} />
                                                    ) : (
                                                        <XCircle size={14} />
                                                    )}
                                                    {check.passed
                                                        ? 'Pair check passed'
                                                        : 'Pair check exceeded 5%'}
                                                </span>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>
                        </section>
                    )}
                    {mode === 'guided' && (
                        <section className="conclusion-section">
                            <div className="section-heading">
                                <div>
                                    <span className="eyebrow">03 / CONCLUDE</span>
                                    <h2>What does your evidence support?</h2>
                                    <p>
                                        Compare the readings beside each statement. Answer True or
                                        False, then select the period formula.
                                    </p>
                                </div>
                            </div>
                            {!complete && (
                                <p className="inline-notice">
                                    <LockKeyhole size={17} />
                                    Confirm all six required trials before submitting conclusions.{' '}
                                    {6 - records.length} remaining.
                                </p>
                            )}
                            <div className="conclusion-table-wrap surface-card">
                                <table
                                    className="conclusion-table"
                                    aria-label="Four experiment conclusion groups"
                                >
                                    <thead>
                                        <tr>
                                            <th>Investigation</th>
                                            <th>Your evidence</th>
                                            <th>Statements & your conclusion</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {CONCLUSION_GROUPS.map((group, index) => {
                                            const result = assessment?.conclusions.find(
                                                (item) => item.id === group.id,
                                            );
                                            return (
                                                <tr key={group.id}>
                                                    <th scope="row">
                                                        <span
                                                            className={`pair-symbol pair-${index}`}
                                                        >
                                                            {group.symbol}
                                                        </span>
                                                        <strong>{group.title}</strong>
                                                        <span>
                                                            Trials {group.trials.join(' & ')}
                                                        </span>
                                                        {result && (
                                                            <span
                                                                className={`check-result ${result.passed ? 'good' : 'bad'}`}
                                                            >
                                                                {result.passed
                                                                    ? 'Correct'
                                                                    : 'Review conclusion'}
                                                            </span>
                                                        )}
                                                    </th>
                                                    <td>
                                                        <PairReadings
                                                            records={records}
                                                            ids={group.trials}
                                                        />
                                                        <p className="pair-held">{group.held}</p>
                                                    </td>
                                                    <td>
                                                        {group.statements.map((statement) => (
                                                            <fieldset
                                                                key={statement.id}
                                                                disabled={
                                                                    !complete || assessment !== null
                                                                }
                                                                className="statement"
                                                            >
                                                                <legend>{statement.text}</legend>
                                                                <div className="truth-options">
                                                                    {['true', 'false'].map(
                                                                        (value) => (
                                                                            <label
                                                                                key={value}
                                                                                className={
                                                                                    store.answers[
                                                                                        statement.id
                                                                                    ] === value
                                                                                        ? 'chosen'
                                                                                        : ''
                                                                                }
                                                                            >
                                                                                <input
                                                                                    type="radio"
                                                                                    name={
                                                                                        statement.id
                                                                                    }
                                                                                    value={value}
                                                                                    checked={
                                                                                        store
                                                                                            .answers[
                                                                                            statement
                                                                                                .id
                                                                                        ] === value
                                                                                    }
                                                                                    onChange={() =>
                                                                                        store.answer(
                                                                                            statement.id,
                                                                                            value,
                                                                                        )
                                                                                    }
                                                                                />
                                                                                {value === 'true'
                                                                                    ? 'True'
                                                                                    : 'False'}
                                                                            </label>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            </fieldset>
                                                        ))}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                        <tr>
                                            <th scope="row">
                                                <span className="pair-symbol formula-symbol">
                                                    T
                                                </span>
                                                <strong>Period formula</strong>
                                                <span>Bring it all together</span>
                                                {assessment && (
                                                    <span
                                                        className={`check-result ${assessment.conclusions[3].passed ? 'good' : 'bad'}`}
                                                    >
                                                        {assessment.conclusions[3].passed
                                                            ? 'Correct'
                                                            : 'Review formula'}
                                                    </span>
                                                )}
                                            </th>
                                            <td>
                                                <div className="formula-evidence">
                                                    <FlaskConical size={23} />
                                                    <strong>All six trials</strong>
                                                    <p>
                                                        This group draws on the complete
                                                        investigation, not a fourth pair.
                                                    </p>
                                                    <button
                                                        className="text-link"
                                                        onClick={() =>
                                                            document
                                                                .getElementById('measurement-data')
                                                                ?.scrollIntoView({
                                                                    behavior: 'smooth',
                                                                })
                                                        }
                                                    >
                                                        View all trial data ↑
                                                    </button>
                                                </div>
                                            </td>
                                            <td>
                                                <fieldset
                                                    disabled={!complete || assessment !== null}
                                                    className="statement formula-statement"
                                                >
                                                    <legend>
                                                        Which period formula is consistent with the
                                                        small-angle model investigated here?
                                                    </legend>
                                                    {PERIOD_FORMULAS.map((formula) => (
                                                        <label
                                                            key={formula.id}
                                                            className={
                                                                store.answers.formula === formula.id
                                                                    ? 'chosen formula-option'
                                                                    : 'formula-option'
                                                            }
                                                        >
                                                            <input
                                                                type="radio"
                                                                name="formula"
                                                                value={formula.id}
                                                                checked={
                                                                    store.answers.formula ===
                                                                    formula.id
                                                                }
                                                                onChange={() =>
                                                                    store.answer(
                                                                        'formula',
                                                                        formula.id,
                                                                    )
                                                                }
                                                            />
                                                            <span>{formula.text}</span>
                                                        </label>
                                                    ))}
                                                </fieldset>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p className="scientific-note">
                                <Info size={15} />
                                This investigation checks the model within its stated conditions;
                                six trials do not establish a universal law for every angle.
                            </p>
                            {!assessment && (
                                <div className="submission-bar">
                                    <div>
                                        <strong>Ready to draw your conclusion?</strong>
                                        <p>
                                            {!complete
                                                ? 'Complete the six-trial measurement plan first.'
                                                : missing
                                                  ? `${missing} ${missing === 1 ? 'response' : 'responses'} remaining across four conclusion groups.`
                                                  : 'Every group is answered. Submit when you are ready.'}
                                        </p>
                                    </div>
                                    <button
                                        className="button primary"
                                        disabled={!complete || missing > 0}
                                        onClick={submit}
                                    >
                                        Submit conclusions <ArrowRight size={17} />
                                    </button>
                                </div>
                            )}
                            {error && (
                                <p className="field-error" role="alert">
                                    {error}
                                </p>
                            )}
                        </section>
                    )}
                </>
            )}
            <div className="results-actions">
                {!failed && (
                    <Link
                        className="button secondary"
                        to={
                            complete || assessment
                                ? '/experiments/simple-pendulum'
                                : `/lab/pendulum/${mode}`
                        }
                    >
                        <ArrowLeft size={16} />
                        {complete || assessment ? 'Back to introduction' : 'Continue experiment'}
                    </Link>
                )}
                <div className="button-row">
                    {assessment?.passed && (
                        <Link className="button primary" to="/lab/pendulum/open">
                            Enter Open Lab <ArrowRight size={17} />
                        </Link>
                    )}
                    {records.length > 0 && (
                        <button
                            className={`button ${failed ? 'primary' : 'secondary'}`}
                            onClick={() => setRestartOpen(true)}
                        >
                            <RotateCcw size={16} />
                            {UI.restart}
                        </button>
                    )}
                    {failed && (
                        <Link className="button secondary" to="/experiments/simple-pendulum">
                            {UI.exit}
                        </Link>
                    )}
                </div>
            </div>
            {restartOpen && (
                <Modal title="Restart this experiment?" onClose={() => setRestartOpen(false)}>
                    <p>
                        This clears the {records.length} confirmed{' '}
                        {mode === 'guided' ? 'Guided' : 'Open Lab'} readings in this attempt. An
                        Open Lab unlock earned earlier is kept.
                    </p>
                    <div className="modal-actions">
                        <button className="button secondary" onClick={() => setRestartOpen(false)}>
                            Keep my results
                        </button>
                        <button
                            className="button danger"
                            onClick={() => {
                                store.restart(mode);
                                setRestartOpen(false);
                                navigate(`/lab/pendulum/${mode}`);
                            }}
                        >
                            Restart experiment
                        </button>
                    </div>
                </Modal>
            )}
        </main>,
    );
}
