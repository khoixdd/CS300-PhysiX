import { fittedResistance, type OhmsLawTrialPoint, seriesPoints } from '@/experiments/ohms-law';

/**
 * I–U characteristic (UC03.2.4): current I (mA) against voltage U (V), with
 * separate X and Y series and, for each series with two or more points, the
 * line through the origin fitted to the recorded readings (I = U / R_fit).
 * Only recorded readings are drawn; no theoretical curve replaces them.
 */
const MAX_U = 12;
const MAX_I_MA = 600;
const U_TICKS = [0, 2, 4, 6, 8, 10, 12];
const I_TICKS = [0, 100, 200, 300, 400, 500, 600];

export default function OhmsIUPlot({
    points,
    isVi,
    large = false,
}: {
    points: readonly OhmsLawTrialPoint[];
    isVi: boolean;
    large?: boolean;
}) {
    const frame = large
        ? { width: 560, height: 300, left: 52, right: 16, top: 16, bottom: 44 }
        : { width: 340, height: 210, left: 46, right: 10, top: 12, bottom: 38 };
    const plotW = frame.width - frame.left - frame.right;
    const plotH = frame.height - frame.top - frame.bottom;
    const toX = (u: number) => frame.left + (Math.min(Math.max(u, 0), MAX_U) / MAX_U) * plotW;
    const toY = (iMA: number) =>
        frame.top + plotH - (Math.min(Math.max(iMA, 0), MAX_I_MA) / MAX_I_MA) * plotH;
    const bottom = frame.top + plotH;

    const series = (['X', 'Y'] as const).map((id) => {
        const rows = seriesPoints(points, id).filter((p) => p.measuredCurrentA > 0);
        const fit = rows.length >= 2 ? fittedResistance(rows) : null;
        const maxU = rows.reduce((m, p) => Math.max(m, p.measuredVoltageV), 0);
        return { id, rows, fit, maxU };
    });

    const label = isVi
        ? 'Đồ thị I theo U của vật dẫn X và Y'
        : 'I against U for conductors X and Y';

    return (
        <figure className={`ohms-plot ${large ? 'is-large' : ''}`}>
            <figcaption>
                {isVi
                    ? 'Đường đặc trưng vôn–ampe: I (mA) theo U (V)'
                    : 'Volt–ampere characteristic: I (mA) against U (V)'}
            </figcaption>
            <svg viewBox={`0 0 ${frame.width} ${frame.height}`} role="img" aria-label={label}>
                {U_TICKS.map((u) => (
                    <g key={`u${u}`}>
                        {u > 0 && (
                            <line
                                className="plot-grid"
                                x1={toX(u)}
                                y1={frame.top}
                                x2={toX(u)}
                                y2={bottom}
                            />
                        )}
                        <text className="plot-label" x={toX(u)} y={bottom + 13} textAnchor="middle">
                            {u}
                        </text>
                    </g>
                ))}
                {I_TICKS.map((i) => (
                    <g key={`i${i}`}>
                        {i > 0 && (
                            <line
                                className="plot-grid"
                                x1={frame.left}
                                y1={toY(i)}
                                x2={frame.left + plotW}
                                y2={toY(i)}
                            />
                        )}
                        <text
                            className="plot-label"
                            x={frame.left - 6}
                            y={toY(i) + 3}
                            textAnchor="end"
                        >
                            {i}
                        </text>
                    </g>
                ))}
                <line
                    className="plot-axis"
                    x1={frame.left}
                    y1={bottom}
                    x2={frame.left + plotW}
                    y2={bottom}
                />
                <line
                    className="plot-axis"
                    x1={frame.left}
                    y1={frame.top}
                    x2={frame.left}
                    y2={bottom}
                />
                <text
                    className="plot-axis-title"
                    x={frame.left + plotW / 2}
                    y={frame.height - 6}
                    textAnchor="middle"
                >
                    {isVi ? 'Hiệu điện thế U (V)' : 'Voltage U (V)'}
                </text>
                <text
                    className="plot-axis-title"
                    transform={`translate(12 ${frame.top + plotH / 2}) rotate(-90)`}
                    textAnchor="middle"
                >
                    {isVi ? 'Cường độ dòng điện I (mA)' : 'Current I (mA)'}
                </text>
                {series.map(
                    (s) =>
                        s.fit !== null && (
                            <line
                                key={`fit-${s.id}`}
                                className={`plot-fit is-${s.id.toLowerCase()}`}
                                x1={toX(0)}
                                y1={toY(0)}
                                x2={toX(s.maxU)}
                                y2={toY((1000 * s.maxU) / s.fit)}
                            />
                        ),
                )}
                {series.flatMap((s) =>
                    s.rows.map((p, idx) => (
                        <circle
                            key={`${s.id}-${idx}`}
                            className={`plot-point is-${s.id.toLowerCase()}`}
                            cx={toX(p.measuredVoltageV)}
                            cy={toY(p.measuredCurrentMA)}
                            r={large ? 4.5 : 3.8}
                        >
                            <title>{`${s.id}: U = ${p.measuredVoltageV.toFixed(2)} V, I = ${p.measuredCurrentMA.toFixed(1)} mA`}</title>
                        </circle>
                    )),
                )}
            </svg>
            <div className="ohms-legend">
                {series.map((s) => (
                    <span key={s.id} className={`is-${s.id.toLowerCase()}`}>
                        {isVi ? 'Vật dẫn' : 'Conductor'} {s.id} ({s.rows.length})
                        {s.fit !== null && ` · R_fit ≈ ${s.fit.toFixed(1)} Ω`}
                    </span>
                ))}
            </div>
        </figure>
    );
}
