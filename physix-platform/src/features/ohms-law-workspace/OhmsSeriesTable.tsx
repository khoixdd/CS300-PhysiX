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
 * reading (Record without Confirm) is shown in its own row, marked
 * "provisional"; it is not part of the series.
 */
export default function OhmsSeriesTable({
    points,
    conductor,
    guided,
    isVi,
    highlightNext = false,
    compact = false,
    provisional = null,
}: {
    points: readonly OhmsLawTrialPoint[];
    conductor: ConductorId;
    guided: boolean;
    isVi: boolean;
    highlightNext?: boolean;
    /** Narrow sidebar: omit the SI current column (shown on the results page). */
    compact?: boolean;
    /** Reading awaiting Confirm or Measure again, if any. */
    provisional?: OhmsLawTrialPoint | null;
}) {
    const rows = seriesPoints(points, conductor);
    const pending = provisional && provisional.conductor === conductor ? provisional : null;
    const planned: {
        target: number;
        point: OhmsLawTrialPoint | null;
        idx: number;
        provisional: boolean;
    }[] = guided
        ? TARGET_VOLTAGE_POINTS.map((target, idx) => {
              const point = rows.find((p) => matchesVoltage(p.targetVoltageV, target)) ?? null;
              const isPending =
                  !point && pending !== null && matchesVoltage(pending.targetVoltageV, target);
              return { target, point: isPending ? pending : point, idx, provisional: isPending };
          })
        : [
              ...rows.map((point, idx) => ({
                  target: point.targetVoltageV,
                  point,
                  idx,
                  provisional: false,
              })),
              ...(pending
                  ? [
                        {
                            target: pending.targetVoltageV,
                            point: pending,
                            idx: rows.length,
                            provisional: true,
                        },
                    ]
                  : []),
          ];
    const nextIdx = guided ? planned.findIndex((r) => r.point === null || r.provisional) : -1;
    const provisionalTag = isVi ? 'tạm' : 'provisional';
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
                        planned.map(({ target, point, idx, provisional: isProvisional }) => (
                            <tr
                                key={`${conductor}-${idx}`}
                                className={
                                    isProvisional
                                        ? 'is-provisional'
                                        : highlightNext && idx === nextIdx
                                          ? 'is-next'
                                          : point === null
                                            ? 'is-pending'
                                            : ''
                                }
                            >
                                <td>
                                    {idx + 1}
                                    {isProvisional && (
                                        <span className="ohms-provisional-tag">
                                            {provisionalTag}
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
