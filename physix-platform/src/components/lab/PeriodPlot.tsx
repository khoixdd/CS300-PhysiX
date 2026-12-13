import { useLocale } from '@/content/localize';
import {
    measuredPeriod,
    type PendulumTrialRecord,
    smallAnglePeriod,
} from '@/experiments/simple-pendulum';
import { plotPoints } from '@/utils/plotPoints';

export default function PeriodPlot({
    records,
    reference = false,
    selected,
}: {
    records: readonly PendulumTrialRecord[];
    reference?: boolean;
    selected?: readonly number[];
}) {
    const { localize } = useLocale();

    const width = 510,
        height = 240,
        left = 50,
        bottom = 39,
        top = 16,
        right = 22;
    const values = records.map((record) => ({
        record,
        period: measuredPeriod(record.elapsedS, record.oscillationCount),
    }));
    const ymax = Math.max(2.8, ...values.map((point) => point.period * 1.16));
    const x = (length: number) => left + ((length - 0.2) / 1.3) * (width - left - right);
    const y = (period: number) => height - bottom - (period / ymax) * (height - top - bottom);
    const curve = Array.from({ length: 45 }, (_, i) => {
        const length = 0.2 + (i * 1.3) / 44;
        return `${x(length)},${y(smallAnglePeriod(length))}`;
    }).join(' ');
    const points = plotPoints(records);
    return localize(
        <div className="period-plot">
            <div className="section-heading">
                <h3>Period against length</h3>
                <span className="muted small">T (s) / l (m)</span>
            </div>
            <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label={`Period against length, ${records.length} measured trials${reference ? ' and small-angle reference curve' : ''}`}
            >
                {[0, 1, 2, 3].map((i) => {
                    const value = (ymax * i) / 3;
                    return (
                        <g key={i}>
                            <line
                                x1={left}
                                x2={width - right}
                                y1={y(value)}
                                y2={y(value)}
                                stroke="var(--line)"
                            />
                            <text x={left - 12} y={y(value) + 4} textAnchor="end">
                                {value.toFixed(1)}
                            </text>
                        </g>
                    );
                })}
                {[0.2, 0.5, 0.8, 1.1, 1.5].map((value) => (
                    <text key={value} x={x(value)} y={height - 17} textAnchor="middle">
                        {value.toFixed(2)}
                    </text>
                ))}
                <text x="14" y="9">
                    T (s)
                </text>
                <text x={width - 4} y={height - 1} textAnchor="end">
                    l (m)
                </text>
                {reference && (
                    <polyline
                        points={curve}
                        fill="none"
                        stroke="var(--subtle)"
                        strokeWidth="1.8"
                        strokeDasharray="5 5"
                    />
                )}
                {points.map(({ lengthM, periodS, trials }) => (
                    <g
                        key={trials.join('-')}
                        opacity={
                            !selected || trials.some((trial) => selected.includes(trial)) ? 1 : 0.18
                        }
                    >
                        <circle
                            cx={x(lengthM)}
                            cy={y(periodS)}
                            r="6"
                            fill="var(--blue)"
                            stroke="white"
                            strokeWidth="2"
                        >
                            <title>{`Trials ${trials.join(', ')}: ${lengthM.toFixed(2)} m, ${periodS.toFixed(3)} s`}</title>
                        </circle>
                        <text x={x(lengthM) + 9} y={y(periodS) - 8}>
                            #{trials.join(', ')}
                        </text>
                    </g>
                ))}
                {!records.length && (
                    <text x={width / 2 + 15} y={height / 2} textAnchor="middle">
                        Confirmed trials will appear here
                    </text>
                )}
            </svg>
            <div className="plot-legend">
                <span>
                    <i className="legend-dot" />
                    Measured period
                </span>
                {reference && (
                    <span>
                        <i className="legend-line" />
                        Small-angle reference
                    </span>
                )}
            </div>
        </div>,
    );
}
