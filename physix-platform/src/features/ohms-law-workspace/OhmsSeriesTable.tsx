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
 * the snapshots exactly as stored (display rounding only). A provisional
 * reading (not yet confirmed) is shown in its slot, marked, but it is not part
 * of the series until Confirm.
 */
export default function OhmsSeriesTable({
    points,
    conductor,
    guided,
    isVi,
    highlightNext = false,
    compact = false,
    pending = null,
}: {
    points: readonly OhmsLawTrialPoint[];
    conductor: ConductorId;
    guided: boolean;
    isVi: boolean;
    highlightNext?: boolean;
    /** Narrow sidebar: omit the SI current column (shown on the results page). */
    compact?: boolean;
    /** Provisional reading awaiting Confirm / Measure again. */
    pending?: OhmsLawTrialPoint | null;
}) {
    const confirmed = seriesPoints(points, conductor);
    const pendingHere = pending && pending.conductor === conductor ? pending : null;
    const rows = pendingHere ? [...confirmed, pendingHere] : confirmed;
    const planned = guided
        ? TARGET_VOLTAGE_POINTS.map((target, idx) => ({
              target,
              point: rows.find((p) => matchesVoltage(p.targetVoltageV, target)) ?? null,
              idx,
          }))
        : rows.map((point, idx) => ({ target: point.targetVoltageV, point, idx }));
    const nextIdx = guided ? planned.findIndex((r) => r.point === null) : -1;
    const measured = isVi ? 'đo' : 'measured';
    const calculated = isVi ? 'tính' : 'calculated';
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
                        <th scope="col">
                            {isVi ? 'Nguồn' : 'Source'} <small>(V) · {isVi ? 'đặt' : 'set'}</small>
                        </th>
                        <th scope="col">
                            U <small>(V) · {measured}</small>
                        </th>
                        <th scope="col">
                            I <small>(mA) · {measured}</small>
                        </th>
                        {!compact && (
                            <th scope="col">
                                I <small>(A) · {measured}</small>
                            </th>
                        )}
                        <th scope="col">
                            U/I <small>(Ω) · {calculated}</small>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {planned.length === 0 ? (
                        <tr>
                            <td colSpan={compact ? 5 : 6} className="ohms-table-empty">
                                {isVi
                                    ? 'Chưa có số liệu. Bấm "Ghi số đo" rồi "Xác nhận" để lưu điểm đo.'
                                    : 'No data recorded yet. Select Record reading, then Confirm.'}
                            </td>
                        </tr>
                    ) : (
                        planned.map(({ target, point, idx }) => (
                            <tr
                                key={`${conductor}-${idx}`}
                                className={
                                    point !== null && point === pendingHere
                                        ? 'is-provisional'
                                        : highlightNext && idx === nextIdx
                                          ? 'is-next'
                                          : point === null
                                            ? 'is-pending'
                                            : ''
                                }
                                data-provisional={
                                    point !== null && point === pendingHere ? 'true' : undefined
                                }
                            >
                                <td>
                                    {idx + 1}
                                    {point !== null && point === pendingHere && (
                                        <span className="ohms-provisional-tag">
                                            {isVi ? 'tạm' : 'provisional'}
                                        </span>
                                    )}
                                </td>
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
