import {
    type ConductorId,
    matchesVoltage,
    type OhmsLawTrialPoint,
    resistanceRatio,
    seriesPoints,
    TARGET_VOLTAGE_POINTS,
} from '@/experiments/ohms-law';

/**
 * Measurement table for one conductor. In Guided mode the five planned source
 * settings are always listed so missing rows are visible; recorded values are
 * the snapshots exactly as stored (display rounding only).
 */
export default function OhmsSeriesTable({
    points,
    conductor,
    guided,
    isVi,
    highlightNext = false,
    compact = false,
}: {
    points: readonly OhmsLawTrialPoint[];
    conductor: ConductorId;
    guided: boolean;
    isVi: boolean;
    highlightNext?: boolean;
    /** Narrow sidebar: omit the SI current column (shown on the results page). */
    compact?: boolean;
}) {
    const rows = seriesPoints(points, conductor);
    const planned = guided
        ? TARGET_VOLTAGE_POINTS.map((target, idx) => ({
              target,
              point: rows.find((p) => matchesVoltage(p.targetVoltageV, target)) ?? null,
              idx,
          }))
        : rows.map((point, idx) => ({ target: point.targetVoltageV, point, idx }));
    const nextIdx = guided ? planned.findIndex((r) => r.point === null) : -1;
    const ratio = (p: OhmsLawTrialPoint) => {
        const r = resistanceRatio(p);
        return r === null ? '—' : r.toFixed(2);
    };

    return (
        <div className="ohms-table-wrap">
            <table className="ohms-table">
                <caption className="sr-only">
                    {isVi
                        ? `Bảng số liệu vật dẫn ${conductor}`
                        : `Readings for conductor ${conductor}`}
                </caption>
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">{isVi ? 'Nguồn (V)' : 'Source (V)'}</th>
                        <th scope="col">U (V)</th>
                        <th scope="col">I (mA)</th>
                        {!compact && <th scope="col">I (A)</th>}
                        <th scope="col">U/I (Ω)</th>
                    </tr>
                </thead>
                <tbody>
                    {planned.length === 0 ? (
                        <tr>
                            <td colSpan={compact ? 5 : 6} className="ohms-table-empty">
                                {isVi
                                    ? 'Chưa có số liệu. Bấm "Ghi số liệu" để lưu điểm đo.'
                                    : 'No data recorded yet. Select Record to store a reading.'}
                            </td>
                        </tr>
                    ) : (
                        planned.map(({ target, point, idx }) => (
                            <tr
                                key={`${conductor}-${idx}`}
                                className={
                                    highlightNext && idx === nextIdx
                                        ? 'is-next'
                                        : point === null
                                          ? 'is-pending'
                                          : ''
                                }
                            >
                                <td>{idx + 1}</td>
                                <td>{target.toFixed(1)}</td>
                                <td className="value-volt">
                                    {point ? point.measuredVoltageV.toFixed(2) : '—'}
                                </td>
                                <td className="value-amp">
                                    {point ? point.measuredCurrentMA.toFixed(1) : '—'}
                                </td>
                                {!compact && (
                                    <td>{point ? point.measuredCurrentA.toFixed(4) : '—'}</td>
                                )}
                                <td className="value-ohm">{point ? ratio(point) : '—'}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
