import { CONDUCTOR_SPECS, type OhmsLawSnapshot, type PortId } from '@/experiments/ohms-law';

import { missingSampleWires } from './ohmsGuidance';

// Each path starts at the same terminal as its lead in the sample circuit.
// The positive side of both the conductor and the voltmeter is on the right.
const paths = {
    ps_pos: 'M18 49 V22 H57',
    sw_out: 'M94 22 H146',
    amm_neg: 'M174 22 H216 V83 H164',
    res_out: 'M96 83 H18 V58',
    volt_pos: 'M144 125 H185 V83',
    volt_neg: 'M116 125 H75 V83',
} satisfies Partial<Record<PortId, string>>;

export default function OhmsDiagram({
    snapshot,
    isVi,
}: {
    snapshot: OhmsLawSnapshot;
    isVi: boolean;
}) {
    const missing = missingSampleWires(snapshot);
    const alternative = missing.length > 0 && snapshot.readiness.ready;
    const description = isVi
        ? 'Ampe kế nối tiếp, vôn kế song song với vật dẫn.'
        : 'Ammeter in series, voltmeter across the conductor.';
    return (
        <details className="ohms-diagram" open>
            <summary>{isVi ? 'Sơ đồ mạch mẫu' : 'Reference circuit'}</summary>
            <svg
                viewBox="0 0 235 146"
                role="img"
                aria-label={description}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {Object.entries(paths).map(([port, d]) => {
                    const pending = missing.some((w) => w.from === port);
                    return (
                        <path
                            key={port}
                            d={d}
                            className={alternative ? '' : pending ? 'pending' : 'connected'}
                        />
                    );
                })}
                <path d="M5 49H31 M12 58H24" />
                <path d={snapshot.switchClosed ? 'M57 22H94' : 'M57 22L90 9'} />
                <g fill="var(--surface)">
                    <circle cx="57" cy="22" r="3" />
                    <circle cx="94" cy="22" r="3" />
                    <circle cx="160" cy="22" r="14" />
                    <circle cx="130" cy="125" r="14" />
                    <rect x="96" y="72" width="68" height="22" rx="2" />
                </g>
                <g
                    fill="currentColor"
                    stroke="none"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                >
                    <circle cx="75" cy="83" r="3.5" />
                    <circle cx="185" cy="83" r="3.5" />
                    <text x="76" y="41">
                        K
                    </text>
                    <text x="160" y="27">
                        A
                    </text>
                    <text x="130" y="130">
                        V
                    </text>
                    <text x="130" y="88">
                        {snapshot.conductor} · {CONDUCTOR_SPECS[snapshot.conductor].resistanceOhm} Ω
                    </text>
                    <text x="37" y="43" fill="var(--danger)">
                        +
                    </text>
                    <text x="37" y="65">
                        −
                    </text>
                    <text x="135" y="15" fill="var(--danger)">
                        +
                    </text>
                    <text x="185" y="15">
                        −
                    </text>
                    <text x="154" y="118" fill="var(--danger)">
                        +
                    </text>
                    <text x="106" y="118">
                        −
                    </text>
                    <text x="21" y="106">
                        {snapshot.voltageSupplyV} V
                    </text>
                </g>
            </svg>
            <p>{description}</p>
            {!alternative && missing.length > 0 && (
                <small>
                    {isVi
                        ? 'Nét đứt là dây cần nối theo mẫu.'
                        : 'Dashed lines show missing sample leads.'}
                </small>
            )}
        </details>
    );
}
