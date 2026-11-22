import { useLocale } from '@/content/localize';
import {
    evaluateTrial,
    kilogramsToGrams,
    measuredPeriod,
    type PendulumTrialRecord,
    radToDeg,
} from '@/experiments/simple-pendulum';

export default function TrialDataTable({
    records,
    reference = false,
    compact = false,
    selected,
    onSelect,
}: {
    records: readonly PendulumTrialRecord[];
    reference?: boolean;
    compact?: boolean;
    selected?: readonly number[];
    onSelect?: (trial: number) => void;
}) {
    const { localize } = useLocale();

    if (!records.length)
        return localize(
            <div className="table-empty">
                <span>▤</span>
                <strong>No confirmed trials yet</strong>
                <p>Your recorded measurements will appear here.</p>
            </div>,
        );
    return localize(
        <div className="table-scroll">
            <table
                className={`trial-table ${compact ? 'compact' : ''}`}
                aria-label="Confirmed pendulum measurements"
            >
                <thead>
                    <tr>
                        {onSelect && (
                            <th>
                                <span className="sr-only">Select</span>
                            </th>
                        )}
                        <th>Trial</th>
                        <th>
                            l <small>(m)</small>
                        </th>
                        {!compact && (
                            <>
                                <th>
                                    m <small>(g)</small>
                                </th>
                                <th>
                                    θ₀ <small>(°)</small>
                                </th>
                                <th>
                                    N <small>requested</small>
                                </th>
                                <th>
                                    t <small>(s) · measured</small>
                                </th>
                            </>
                        )}
                        <th>
                            T <small>(s){!compact && ' · calculated'}</small>
                        </th>
                        {reference && (
                            <>
                                <th>
                                    T ref. <small>(s)</small>
                                </th>
                                <th>
                                    Deviation <small>(%)</small>
                                </th>
                            </>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {records.map((record) => {
                        const result = reference ? evaluateTrial(record) : null;
                        return (
                            <tr key={record.trial}>
                                {onSelect && (
                                    <td>
                                        <input
                                            type="checkbox"
                                            aria-label={`Select trial ${record.trial}`}
                                            checked={selected?.includes(record.trial) ?? false}
                                            onChange={() => onSelect(record.trial)}
                                        />
                                    </td>
                                )}
                                <td>
                                    <span
                                        className={`trial-number pair-${Math.floor((record.trial - 1) / 2) % 3}`}
                                    >
                                        {record.trial}
                                    </span>
                                </td>
                                <td>{record.lengthM.toFixed(2)}</td>
                                {!compact && (
                                    <>
                                        <td>{kilogramsToGrams(record.massKg).toFixed(0)}</td>
                                        <td>
                                            {Math.abs(radToDeg(record.releaseAngleRad)).toFixed(1)}
                                        </td>
                                        <td>{record.oscillationCount}</td>
                                        <td>{record.elapsedS.toFixed(3)}</td>
                                    </>
                                )}
                                <td>
                                    {measuredPeriod(
                                        record.elapsedS,
                                        record.oscillationCount,
                                    ).toFixed(3)}
                                </td>
                                {result && (
                                    <>
                                        <td>{result.referencePeriodS.toFixed(3)}</td>
                                        <td>{result.deviationPercent.toFixed(2)}</td>
                                    </>
                                )}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>,
    );
}
