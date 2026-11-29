import '@/features/ohms-law-workspace/ohms-law-workspace.css';

import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    FlaskConical,
    Info,
    LockKeyhole,
    RotateCcw,
    XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import Modal from '@/components/lab/Modal';
import { useLocale } from '@/content/localize';
import {
    type ConductorId,
    evaluateSeries,
    missingOhmsConclusionAnswers,
    OHMS_CONCLUSION_GROUPS,
    OHMS_DEVIATION_LIMIT_PERCENT,
    OHMS_FORMULA_ANSWER_ID,
    OHMS_LAW_FORMULAS,
    type OhmsLawSnapshot,
    ohmsSubmitBlock,
    POINTS_PER_SERIES,
    type SeriesResult,
} from '@/experiments/ohms-law';
import OhmsIUPlot from '@/features/ohms-law-workspace/OhmsIUPlot';
import { submitBlockText } from '@/features/ohms-law-workspace/ohmsLawCopy';
import OhmsSeriesTable from '@/features/ohms-law-workspace/OhmsSeriesTable';
import { getOhmsLawSimulation, useOhmsLawStore } from '@/store/useOhmsLawStore';
import { useWorksheetStore } from '@/store/useWorksheetStore';

const fmt = (value: number | null, digits = 2) => (value === null ? '—' : value.toFixed(digits));

function SeriesSummary({
    result,
    guided,
    isVi,
}: {
    result: SeriesResult;
    guided: boolean;
    isVi: boolean;
}) {
    const ratioPassed = result.points.filter((p) => p.ratioOhm !== null).every((p) => p.passed);
    return (
        <dl className="ohms-summary">
            <div>
                <dt>{isVi ? 'Số mức đã đo' : 'Settings measured'}</dt>
                <dd>
                    {result.distinctSettings}
                    {guided ? `/${POINTS_PER_SERIES}` : ''}
                </dd>
            </div>
            <div>
                <dt>{isVi ? 'U/I trung bình' : 'Mean U/I'}</dt>
                <dd className="value-ohm">{fmt(result.meanRatioOhm)} Ω</dd>
            </div>
            <div>
                <dt>R_fit = ΣUI/ΣI²</dt>
                <dd className="value-ohm">{fmt(result.fitOhm)} Ω</dd>
            </div>
            {guided && (
                <div>
                    <dt>{isVi ? 'Lệch so với R danh định' : 'Deviation from nominal R'}</dt>
                    <dd>
                        {fmt(result.fitDeviationPercent)}%{' '}
                        <span className={`check-result ${result.passed ? 'good' : 'bad'}`}>
                            {result.passed
                                ? isVi
                                    ? `Đạt (≤ ${OHMS_DEVIATION_LIMIT_PERCENT}%)`
                                    : `Pass (≤ ${OHMS_DEVIATION_LIMIT_PERCENT}%)`
                                : !result.complete
                                  ? isVi
                                      ? 'Chưa đủ số liệu'
                                      : 'Incomplete'
                                  : ratioPassed
                                    ? isVi
                                        ? 'Đường fit lệch quá 5%'
                                        : 'Fit outside 5%'
                                    : isVi
                                      ? 'Có tỉ số U/I lệch quá 5%'
                                      : 'A U/I ratio is outside 5%'}
                        </span>
                    </dd>
                </div>
            )}
        </dl>
    );
}

export default function OhmsLawResults() {
    const { mode } = useParams<{ mode?: string }>();
    const guided = mode !== 'open';
    const navigate = useNavigate();
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const tr = (en: string, vi: string) => (isVi ? vi : en);

    const sim = getOhmsLawSimulation();
    const [snapshot, setSnapshot] = useState<OhmsLawSnapshot>(() => sim.getSnapshot());
    useEffect(() => {
        const unsubscribe = sim.subscribe((next) => setSnapshot(next));
        return () => {
            unsubscribe();
        };
    }, [sim]);
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const store = useOhmsLawStore();
    const unlocked = useWorksheetStore((state) => state.isExperimentUnlocked('ohms-law'));
    const [confirmRestart, setConfirmRestart] = useState(false);

    const points = guided ? snapshot.guidedPoints : snapshot.openPoints;
    const series: Record<ConductorId, SeriesResult> = {
        X: evaluateSeries(points, 'X'),
        Y: evaluateSeries(points, 'Y'),
    };
    const assessment = guided ? store.assessment : null;
    const passed = assessment?.passed === true;
    const block = ohmsSubmitBlock(points, store.answers);
    const missing = missingOhmsConclusionAnswers(store.answers);
    const seriesComplete = series.X.complete && series.Y.complete;
    const workspacePath = `/lab/ohms-law/${guided ? 'guided' : 'open'}`;
    const conclusionResult = (id: string) => assessment?.conclusions.find((c) => c.id === id);

    if (!guided && !unlocked) {
        return (
            <main className="empty-state">
                <LockKeyhole size={22} />
                <p>
                    {tr(
                        'Pass the Guided Ohm’s Law experiment to open Open Lab results.',
                        'Hoàn thành bài thực hành có hướng dẫn để xem kết quả phòng thí nghiệm mở.',
                    )}
                </p>
                <Link className="button primary" to="/experiments/ohms-law">
                    {tr('Back to introduction', 'Về phần giới thiệu')}
                </Link>
            </main>
        );
    }

    return (
        <main className="results-page page-container ohms-results">
            <div className="results-breadcrumb">
                <Link to={workspacePath} className="back-link">
                    <ArrowLeft size={16} />
                    {tr('Back to the bench', 'Quay lại bàn thí nghiệm')}
                </Link>
            </div>
            <div className="results-title">
                <div>
                    <span className="eyebrow">
                        {guided
                            ? tr('Guided Lab · Results', 'Thực hành có hướng dẫn · Kết quả')
                            : tr('Open Lab · Results', 'Phòng thí nghiệm mở · Kết quả')}
                    </span>
                    <h1>{tr('Ohm’s Law — I–U results', 'Định luật Ohm — Kết quả đo I–U')}</h1>
                    <p className="muted">
                        {tr(
                            'Conductor X (20 Ω) and conductor Y (100 Ω), readings exactly as recorded.',
                            'Vật dẫn X (20 Ω) và vật dẫn Y (100 Ω), số liệu đúng như đã ghi.',
                        )}
                    </p>
                </div>
            </div>

            {points.length === 0 ? (
                <section className="surface-card ohms-results-empty">
                    <p>
                        {tr(
                            'No readings yet. Record measurements on the bench first.',
                            'Chưa có số liệu. Hãy đo trên bàn thí nghiệm trước.',
                        )}
                    </p>
                    <Link className="button primary" to={workspacePath}>
                        <FlaskConical size={15} />
                        {tr('Go to the bench', 'Tới bàn thí nghiệm')}
                    </Link>
                </section>
            ) : (
                <>
                    {guided && !seriesComplete && (
                        <p className="inline-notice">
                            <Info size={15} />
                            {submitBlockText(
                                series.X.complete ? 'SERIES_Y_INCOMPLETE' : 'SERIES_X_INCOMPLETE',
                                0,
                                isVi,
                            )}
                        </p>
                    )}
                    <section className="ohms-results-grid">
                        <div className="surface-card ohms-results-chart">
                            <OhmsIUPlot points={points} isVi={isVi} large />
                            <p className="data-footnote">
                                {tr(
                                    'Lines are fitted through the origin to your readings: slope = 1/R_fit (I in A). The steeper line belongs to the smaller resistance.',
                                    'Đường thẳng được khớp qua gốc tọa độ theo số liệu của bạn: độ dốc = 1/R_fit (I tính bằng A). Đường càng dốc thì điện trở càng nhỏ.',
                                )}
                            </p>
                        </div>
                        {(['X', 'Y'] as const).map((id) => (
                            <div key={id} className="surface-card ohms-results-series">
                                <h2 className={`ohms-series-title is-${id.toLowerCase()}`}>
                                    {id === 'X'
                                        ? tr('Conductor X (20 Ω)', 'Vật dẫn X (20 Ω)')
                                        : tr('Conductor Y (100 Ω)', 'Vật dẫn Y (100 Ω)')}
                                </h2>
                                <OhmsSeriesTable
                                    points={points}
                                    conductor={id}
                                    guided={guided}
                                    isVi={isVi}
                                />
                                <SeriesSummary result={series[id]} guided={guided} isVi={isVi} />
                            </div>
                        ))}
                    </section>
                </>
            )}

            {guided && points.length > 0 && (
                <section className="conclusion-section ohms-conclusions">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">{tr('Conclusions', 'Kết luận')}</span>
                            <h2>
                                {tr(
                                    'What do your readings show?',
                                    'Số liệu của bạn cho thấy điều gì?',
                                )}
                            </h2>
                            <p className="muted">
                                {tr(
                                    'Mark each statement True or False using your tables and graph.',
                                    'Đánh dấu Đúng hoặc Sai cho từng nhận định, dựa vào bảng số liệu và đồ thị.',
                                )}
                            </p>
                        </div>
                    </div>
                    {OHMS_CONCLUSION_GROUPS.map((group) => {
                        const result = conclusionResult(group.id);
                        return (
                            <div key={group.id} className="surface-card ohms-conclusion-group">
                                <div className="ohms-conclusion-head">
                                    <div>
                                        <strong>{isVi ? group.titleVi : group.titleEn}</strong>
                                        <span className="muted small">
                                            {isVi ? group.promptVi : group.promptEn}
                                        </span>
                                    </div>
                                    {result && (
                                        <span
                                            className={`check-result ${result.passed ? 'good' : 'bad'}`}
                                        >
                                            {result.passed
                                                ? tr('Correct', 'Đúng')
                                                : tr('Review this group', 'Xem lại nhóm này')}
                                        </span>
                                    )}
                                </div>
                                {group.statements.map((statement) => (
                                    <fieldset
                                        key={statement.id}
                                        className="statement"
                                        disabled={!seriesComplete || passed}
                                    >
                                        <legend>
                                            {isVi ? statement.textVi : statement.textEn}
                                        </legend>
                                        <div className="truth-options">
                                            {(['true', 'false'] as const).map((value) => (
                                                <label
                                                    key={value}
                                                    className={
                                                        store.answers[statement.id] === value
                                                            ? 'chosen'
                                                            : ''
                                                    }
                                                >
                                                    <input
                                                        type="radio"
                                                        name={statement.id}
                                                        value={value}
                                                        checked={
                                                            store.answers[statement.id] === value
                                                        }
                                                        onChange={() =>
                                                            store.answer(statement.id, value)
                                                        }
                                                    />
                                                    {value === 'true'
                                                        ? tr('True', 'Đúng')
                                                        : tr('False', 'Sai')}
                                                </label>
                                            ))}
                                        </div>
                                    </fieldset>
                                ))}
                            </div>
                        );
                    })}
                    <div className="surface-card ohms-conclusion-group">
                        <div className="ohms-conclusion-head">
                            <div>
                                <strong>{tr('Ohm’s law', 'Định luật Ohm')}</strong>
                                <span className="muted small">
                                    {tr(
                                        'Bring both series together.',
                                        'Tổng hợp từ cả hai dãy số liệu.',
                                    )}
                                </span>
                            </div>
                            {conclusionResult(OHMS_FORMULA_ANSWER_ID) && (
                                <span
                                    className={`check-result ${conclusionResult(OHMS_FORMULA_ANSWER_ID)?.passed ? 'good' : 'bad'}`}
                                >
                                    {conclusionResult(OHMS_FORMULA_ANSWER_ID)?.passed
                                        ? tr('Correct', 'Đúng')
                                        : tr('Review formula', 'Xem lại công thức')}
                                </span>
                            )}
                        </div>
                        <fieldset
                            className="statement formula-statement"
                            disabled={!seriesComplete || passed}
                        >
                            <legend>
                                {tr(
                                    'Which expression states Ohm’s law for a conductor of resistance R?',
                                    'Biểu thức nào thể hiện định luật Ohm cho vật dẫn có điện trở R?',
                                )}
                            </legend>
                            {OHMS_LAW_FORMULAS.map((formula) => (
                                <label
                                    key={formula.id}
                                    className={
                                        store.answers[OHMS_FORMULA_ANSWER_ID] === formula.id
                                            ? 'chosen formula-option'
                                            : 'formula-option'
                                    }
                                >
                                    <input
                                        type="radio"
                                        name={OHMS_FORMULA_ANSWER_ID}
                                        value={formula.id}
                                        checked={
                                            store.answers[OHMS_FORMULA_ANSWER_ID] === formula.id
                                        }
                                        onChange={() =>
                                            store.answer(OHMS_FORMULA_ANSWER_ID, formula.id)
                                        }
                                    />
                                    <span>{formula.text}</span>
                                </label>
                            ))}
                        </fieldset>
                    </div>
                    <p className="scientific-note">
                        <Info size={15} />
                        {tr(
                            'Both conductors here are ohmic resistors at constant temperature. A lamp filament heats up, so its U/I is not constant.',
                            'Hai vật dẫn trong bài là điện trở kim loại ở nhiệt độ không đổi. Dây tóc bóng đèn nóng lên khi sáng nên tỉ số U/I của nó không cố định.',
                        )}
                    </p>

                    {passed ? (
                        <div className="submission-bar ohms-submission is-passed" role="status">
                            <div>
                                <strong>
                                    <CheckCircle2 size={17} />
                                    {tr(
                                        'Guided Ohm’s Law passed',
                                        'Đã hoàn thành bài thực hành định luật Ohm',
                                    )}
                                </strong>
                                <p>
                                    {tr(
                                        'Both series are within 5% and every conclusion is correct. Open Lab is unlocked for this browser session.',
                                        'Cả hai dãy số liệu đều lệch không quá 5% và mọi kết luận đều đúng. Phòng thí nghiệm mở đã được mở khóa trong phiên này.',
                                    )}
                                </p>
                            </div>
                            <div className="results-actions">
                                <button
                                    className="button secondary"
                                    onClick={() => setConfirmRestart(true)}
                                >
                                    <RotateCcw size={15} />
                                    {tr('New attempt', 'Làm lần mới')}
                                </button>
                                <Link className="button primary" to="/lab/ohms-law/open">
                                    {tr('Enter Open Lab', 'Vào phòng thí nghiệm mở')}
                                    <ArrowRight size={15} />
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="submission-bar ohms-submission">
                            <div>
                                <strong>
                                    {assessment ? (
                                        <>
                                            <XCircle size={17} />
                                            {tr('Not passed yet', 'Chưa đạt')}
                                        </>
                                    ) : (
                                        tr('Ready to submit?', 'Sẵn sàng nộp bài?')
                                    )}
                                </strong>
                                <p>
                                    {assessment
                                        ? !assessment.measurementsPassed
                                            ? tr(
                                                  'A series is outside the 5% rule. Restart the attempt and measure again carefully.',
                                                  'Có dãy số liệu lệch quá 5%. Hãy làm lại bài và đo cẩn thận hơn.',
                                              )
                                            : tr(
                                                  'Your readings pass. Review the groups marked for review, change your answers and submit again.',
                                                  'Số liệu đã đạt. Hãy xem lại các nhóm được đánh dấu, sửa câu trả lời rồi nộp lại.',
                                              )
                                        : block
                                          ? submitBlockText(block, missing, isVi)
                                          : tr(
                                                'Every question is answered. Submit when you are ready.',
                                                'Bạn đã trả lời đủ. Bấm Nộp bài khi sẵn sàng.',
                                            )}
                                </p>
                            </div>
                            <div className="results-actions">
                                {assessment && !assessment.measurementsPassed ? (
                                    <button
                                        className="button primary"
                                        onClick={() => setConfirmRestart(true)}
                                    >
                                        <RotateCcw size={15} />
                                        {tr('Restart attempt', 'Làm lại từ đầu')}
                                    </button>
                                ) : (
                                    <button
                                        className="button primary"
                                        disabled={block !== null || assessment !== null}
                                        onClick={() => store.submit()}
                                    >
                                        {tr('Submit', 'Nộp bài')}
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </section>
            )}

            {confirmRestart && (
                <Modal
                    title={tr('Start a new Guided attempt?', 'Bắt đầu lần thực hành mới?')}
                    onClose={() => setConfirmRestart(false)}
                >
                    <p>
                        {tr(
                            'This clears the readings and answers of this attempt. An Open Lab unlock earned in this session is kept.',
                            'Thao tác này xóa số liệu và câu trả lời của lần này. Quyền vào phòng thí nghiệm mở đã có trong phiên vẫn được giữ.',
                        )}
                    </p>
                    <div className="modal-actions">
                        <button
                            className="button secondary"
                            onClick={() => setConfirmRestart(false)}
                        >
                            {tr('Cancel', 'Hủy')}
                        </button>
                        <button
                            className="button primary"
                            onClick={() => {
                                store.restartGuided();
                                setConfirmRestart(false);
                                navigate('/lab/ohms-law/guided');
                            }}
                        >
                            {tr('Start new attempt', 'Bắt đầu lần mới')}
                        </button>
                    </div>
                </Modal>
            )}
        </main>
    );
}
