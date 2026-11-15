import { ArrowLeft, Download, FileText, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';

import PeriodPlot from '@/components/lab/PeriodPlot';
import { useLocale } from '@/content/localize';
import { createPendulumReport, downloadPdf } from '@/services/pdfReportService';
import { useWorksheetStore } from '@/store/useWorksheetStore';

import TrialDataTable from './TrialDataTable';

export default function SessionSummaryExport() {
    const { localize } = useLocale();

    const { mode } = useParams();
    const records = useWorksheetStore((state) =>
        mode === 'open' ? state.openRecords : state.guidedRecords,
    );
    const assessment = useWorksheetStore((state) => state.assessment);
    const unlocked = useWorksheetStore((state) => state.openLabUnlocked);
    const [selected, setSelected] = useState<readonly number[]>(
        records.map((record) => record.trial),
    );
    const [error, setError] = useState('');
    const [downloaded, setDownloaded] = useState(false);
    if (mode !== 'guided' && mode !== 'open') return localize(<Navigate to="/" replace />);
    if ((mode === 'guided' && !assessment?.passed) || (mode === 'open' && !unlocked))
        return localize(<Navigate to={`/results/${mode}`} replace />);
    const chosen = records.filter((record) => selected.includes(record.trial));
    const filename = `PhysiX_Pendulum_${mode}_${new Date().toISOString().slice(0, 10)}.pdf`;
    return localize(
        <main className="export-page page-container">
            <Link className="back-link" to={`/results/${mode}`}>
                <ArrowLeft size={16} />
                Back to results
            </Link>
            <div className="results-title">
                <div>
                    <span className="eyebrow">TAKE YOUR DISCOVERY WITH YOU</span>
                    <h1>Your lab report</h1>
                    <p>A printable PDF made from your confirmed measurements.</p>
                </div>
                <FileText size={42} className="export-title-icon" />
            </div>
            <div className="export-layout">
                <aside className="surface-card export-settings">
                    <h2>Report settings</h2>
                    <span className="eyebrow">SELECT TRIALS</span>
                    <p className="export-language-note">English PDF report</p>
                    {records.map((record) => (
                        <label className="export-choice" key={record.trial}>
                            <input
                                type="checkbox"
                                checked={selected.includes(record.trial)}
                                onChange={() => {
                                    setSelected(
                                        selected.includes(record.trial)
                                            ? selected.filter((id) => id !== record.trial)
                                            : [...selected, record.trial],
                                    );
                                    setDownloaded(false);
                                }}
                            />
                            Trial {record.trial}
                            <span>{record.lengthM.toFixed(2)} m</span>
                        </label>
                    ))}
                    <div className="export-file">
                        <FileText size={18} />
                        <span>{filename}</span>
                    </div>
                    <button
                        className="button primary"
                        disabled={!chosen.length}
                        onClick={() => {
                            try {
                                downloadPdf(
                                    createPendulumReport(
                                        chosen,
                                        mode,
                                        mode === 'guided' ? assessment : null,
                                    ),
                                    filename,
                                );
                                setError('');
                                setDownloaded(true);
                            } catch (problem) {
                                setError(
                                    problem instanceof Error
                                        ? problem.message
                                        : 'The PDF could not be generated. Try again.',
                                );
                            }
                        }}
                    >
                        <Download size={16} />
                        Download PDF
                    </button>
                    {!chosen.length && <p className="field-error">Select at least one trial.</p>}
                    {error && (
                        <p className="field-error" role="alert">
                            {error}
                        </p>
                    )}
                    {downloaded && (
                        <p className="success-text" role="status">
                            Your PDF has been offered for download.
                        </p>
                    )}
                    <p className="export-privacy">
                        <ShieldCheck size={16} />
                        Generated in your browser. Your measurements are not uploaded.
                    </p>
                </aside>
                <section className="report-preview surface-card" aria-label="Report preview">
                    <div className="report-wordmark">
                        PhysiX <span>LAB REPORT PREVIEW</span>
                    </div>
                    <h2>Simple Pendulum</h2>
                    <p>
                        {mode === 'guided' ? 'Guided Lab' : 'Open Lab'} · {chosen.length} selected
                        trials
                    </p>
                    <h3>Objective & model</h3>
                    <p>
                        Investigate the effects of length, mass and small initial angle on period. g
                        = 9.8 m/s²; no damping; length measured to the bob centre.
                    </p>
                    <h3>Recorded measurements</h3>
                    <TrialDataTable records={chosen} />
                    <PeriodPlot records={chosen} />
                    <p className="scientific-note">
                        The PDF includes model assumptions, the selected measurements, a labeled
                        plot, and the recorded Guided assessment when applicable. An assessment
                        refers to the complete attempt, even when a subset of its rows is selected.
                    </p>
                </section>
            </div>
        </main>,
    );
}
