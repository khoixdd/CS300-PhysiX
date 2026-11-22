import type { ExperimentArtworkKind } from '@/content/plannedExperiments';

function Ruler({ x = 55, y = 148, width = 210 }: { x?: number; y?: number; width?: number }) {
    return (
        <g>
            <rect x={x} y={y} width={width} height="12" rx="2" fill="#e6eaf0" stroke="#a4b2c6" />
            {Array.from({ length: 21 }, (_, i) => (
                <path
                    key={i}
                    d={`M${x + 6 + (i * (width - 12)) / 20} ${y}v${i % 5 === 0 ? 8 : 4}`}
                    stroke="#9daec4"
                />
            ))}
        </g>
    );
}
function Dial({ x, y, label }: { x: number; y: number; label: string }) {
    return (
        <g>
            <circle cx={x} cy={y} r="23" fill="#f7fbff" stroke="#9dacc3" strokeWidth="2" />
            <path d={`M${x - 14} ${y + 3}q14-26 28 0`} fill="none" stroke="#cad5e3" />
            <path d={`M${x} ${y + 8}v-20`} stroke="#6f8fbd" strokeWidth="2" />
            <text x={x} y={y + 18} fontSize="8" textAnchor="middle" fill="#8097b9">
                {label}
            </text>
        </g>
    );
}
function Car({ x, y, color = '#9bb5d6' }: { x: number; y: number; color?: string }) {
    return (
        <g>
            <path
                d={`M${x} ${y + 10}h65v19h-65z M${x + 10} ${y + 10}l10-15h25l12 15`}
                fill={color}
                stroke="#8398b2"
                strokeLinejoin="round"
            />
            <circle cx={x + 14} cy={y + 30} r="7" fill="#7c8b9d" />
            <circle cx={x + 52} cy={y + 30} r="7" fill="#7c8b9d" />
        </g>
    );
}
function Vessel({ fill = '#c5dce8' }: { fill?: string }) {
    return (
        <g>
            <path
                d="M102 65v77q0 10 12 10h98q12 0 12-10V65"
                fill="#f9fcff"
                stroke="#9bb0c6"
                strokeWidth="2"
            />
            <path d="M104 105h118v37q0 8-10 8h-98q-10 0-10-8z" fill={fill} />
            <path d="M100 65h126" stroke="#879fb7" strokeWidth="3" />
            <path d="M117 84h17m-17 19h12m-12 19h17" stroke="#a5bacb" />
            <path
                d="M163 134l-13-10 26-10-26-10 13-7V57"
                fill="none"
                stroke="#a3a2b1"
                strokeWidth="2"
            />
        </g>
    );
}

/** Decorative apparatus sketches, not live measurements or additional solvers. */
export default function ExperimentArtwork({ kind }: { kind: ExperimentArtworkKind }) {
    let drawing;
    switch (kind) {
        case 'uncertainty':
            drawing = (
                <>
                    <path d="M47 134h226" stroke="#9caec5" strokeWidth="3" />
                    <Car x={94} y={92} />
                    <Ruler />
                    <path
                        d="M65 85v48m193-48v48M65 86h193"
                        stroke="#b3c3d9"
                        strokeDasharray="4 4"
                    />
                    <text x="64" y="77">
                        A
                    </text>
                    <text x="253" y="77">
                        B
                    </text>
                    <Dial x={235} y={50} label="t" />
                </>
            );
            break;
        case 'speed':
            drawing = (
                <>
                    <path d="M40 146l239-54 3 9-239 54z" fill="#cad8e6" stroke="#9aaec4" />
                    <path
                        d="M111 130v-61h29v54m69-10V48h29v59"
                        stroke="#8da7c8"
                        strokeWidth="7"
                        fill="none"
                        strokeLinejoin="round"
                    />
                    <circle cx="175" cy="105" r="10" fill="#91a8c4" />
                    <path d="M125 86h100" stroke="#a6c1e7" strokeDasharray="3 4" />
                    <Dial x={257} y={47} label="t" />
                </>
            );
            break;
        case 'free-fall':
            drawing = (
                <>
                    <path
                        d="M92 38v116m-28 0h75M92 38h75"
                        fill="none"
                        stroke="#8f9eaf"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />
                    <path d="M164 45v90" stroke="#a7b9d0" strokeDasharray="4 5" />
                    <circle cx="164" cy="63" r="10" fill="#8299b8" />
                    <path d="M148 112h33v19h-33" stroke="#91b1d7" strokeWidth="6" fill="none" />
                    <path
                        d="M209 44v100m-4-93h12m-12 16h9m-9 16h12m-12 16h9m-9 16h12m-12 16h9"
                        stroke="#a6b7cc"
                    />
                    <Dial x={253} y={120} label="t" />
                </>
            );
            break;
        case 'forces':
            drawing = (
                <>
                    <rect
                        x="67"
                        y="32"
                        width="190"
                        height="126"
                        rx="8"
                        fill="#eff3f8"
                        stroke="#b9c6d6"
                    />
                    <circle cx="162" cy="121" r="6" fill="#8b9db6" />
                    <path
                        d="M162 121L103 60m59 61 64-51m-64 51V45"
                        fill="none"
                        stroke="#7fa3d6"
                        strokeWidth="3"
                    />
                    <path
                        d="M101 70l2-10 10 2m103 9 10-1-2 10m-69-25 7-10 7 10"
                        fill="none"
                        stroke="#7fa3d6"
                        strokeWidth="2"
                    />
                    <path d="M143 101q18-16 39 1" stroke="#bdcbdc" fill="none" />
                    <text x="83" y="67">
                        F₁
                    </text>
                    <text x="228" y="77">
                        F₂
                    </text>
                    <text x="176" y="51">
                        F
                    </text>
                </>
            );
            break;
        case 'collision':
            drawing = (
                <>
                    <path d="M34 143h255v12H34z" fill="#c8d6e5" stroke="#a0b1c6" />
                    <Car x={63} y={105} />
                    <Car x={196} y={105} color="#b4c7bc" />
                    <path
                        d="M119 83h36m-9-6 9 6-9 6m68-6h-36m9-6-9 6 9 6"
                        stroke="#7e9fc8"
                        strokeWidth="2"
                        fill="none"
                    />
                    <path d="M153 107l8 10-8 10m15-20-8 10 8 10" stroke="#aebccf" fill="none" />
                    <text x="80" y="72">
                        m₁
                    </text>
                    <text x="219" y="72">
                        m₂
                    </text>
                </>
            );
            break;
        case 'resonance':
            drawing = (
                <>
                    <path
                        d="M82 38v109q0 9 10 9h27q10 0 10-9V38"
                        fill="#eef7fa"
                        stroke="#a4bacd"
                        strokeWidth="2"
                    />
                    <rect x="85" y="119" width="41" height="8" fill="#a3b9cc" />
                    <path d="M93 53q27 16 0 31t0 31" fill="none" stroke="#87afd8" strokeWidth="2" />
                    <path
                        d="M150 40v116m-4-106h11m-11 16h8m-8 16h11m-11 16h8m-8 16h11m-11 16h8"
                        stroke="#adbed1"
                    />
                    <rect
                        x="193"
                        y="83"
                        width="60"
                        height="64"
                        rx="7"
                        fill="#e4eaf1"
                        stroke="#a8b8cc"
                    />
                    <circle cx="223" cy="116" r="19" fill="#c2cfdd" stroke="#94a9c0" />
                    <circle cx="223" cy="116" r="8" fill="#94a9c0" />
                    <path d="M180 98q-10 16 0 32m-11-40q-16 24 0 48" fill="none" stroke="#a9c2e0" />
                </>
            );
            break;
        case 'battery':
            drawing = (
                <>
                    <path d="M72 116v-45h172v58H100" stroke="#9aafca" strokeWidth="3" fill="none" />
                    <rect
                        x="58"
                        y="94"
                        width="36"
                        height="57"
                        rx="5"
                        fill="#bbcad5"
                        stroke="#8f9eae"
                    />
                    <rect x="66" y="90" width="20" height="7" rx="2" fill="#a2b3c1" />
                    <path d="M76 108v14m-7-7h14" stroke="#f8fbff" strokeWidth="2" />
                    <Dial x={156} y={71} label="A" />
                    <Dial x={244} y={123} label="V" />
                    <path
                        d="M104 128h57l4-8 8 16 8-16 8 16 4-8h19"
                        fill="none"
                        stroke="#8d9ab1"
                        strokeWidth="2"
                    />
                    <path d="M191 111l-27 34m22-33 5-1v6" stroke="#9aaec8" strokeWidth="2" />
                </>
            );
            break;
        case 'heat-capacity':
            drawing = (
                <>
                    <Vessel />
                    <path
                        d="M207 127V40q0-10 8-10t8 10v87"
                        fill="#edf2f7"
                        stroke="#9eafc3"
                        strokeWidth="2"
                    />
                    <path d="M215 48v82" stroke="#b99b92" strokeWidth="3" />
                    <circle cx="215" cy="131" r="6" fill="#b99b92" />
                    <path d="M126 157h73" stroke="#b2bfce" strokeWidth="5" />
                    <text x="60" y="118">
                        Q
                    </text>
                    <path d="M76 106l16 9-16 9" fill="none" stroke="#b0bfd3" strokeWidth="2" />
                </>
            );
            break;
        case 'fusion':
            drawing = (
                <>
                    <Vessel fill="#d8e7ef" />
                    {[
                        [124, 112, -12],
                        [154, 123, 14],
                        [179, 109, -8],
                    ].map(([x, y, r]) => (
                        <rect
                            key={x}
                            x={x}
                            y={y}
                            width="22"
                            height="21"
                            rx="3"
                            transform={`rotate(${r} ${x + 11} ${y + 10})`}
                            fill="#eff9fc"
                            stroke="#b4cbdc"
                        />
                    ))}
                    <path
                        d="M141 51l9-9 9 9m-9-9v-9m31 18 9-9 9 9m-9-9v-9"
                        stroke="#aac3da"
                        fill="none"
                    />
                    <text x="54" y="114">
                        λ
                    </text>
                </>
            );
            break;
        case 'vaporization':
            drawing = (
                <>
                    <Vessel />
                    {[133, 164, 194].map((x) => (
                        <path
                            key={x}
                            d={`M${x} 58q-11-10 0-19t0-19`}
                            fill="none"
                            stroke="#b2c6db"
                            strokeWidth="2"
                        />
                    ))}
                    <rect
                        x="87"
                        y="157"
                        width="153"
                        height="12"
                        rx="4"
                        fill="#d6e0e9"
                        stroke="#a8b9ce"
                    />
                    <path d="M145 104h40" stroke="#95b9d4" strokeDasharray="3 4" />
                    <text x="56" y="111">
                        L
                    </text>
                </>
            );
            break;
        case 'boyle':
            drawing = (
                <>
                    <rect
                        x="80"
                        y="67"
                        width="125"
                        height="77"
                        rx="4"
                        fill="#edf4fa"
                        stroke="#a7bbd0"
                        strokeWidth="2"
                    />
                    <path d="M84 95h117v13H84z" fill="#b8c9d9" stroke="#91abc5" />
                    <path
                        d="M143 42v53m-13-53h26"
                        stroke="#849bb6"
                        strokeWidth="5"
                        strokeLinecap="round"
                    />
                    <path d="M205 124h37V87" stroke="#9ab4cd" strokeWidth="3" fill="none" />
                    <Dial x={242} y={65} label="p" />
                    {[102, 126, 151, 177, 193].map((x, i) => (
                        <circle key={x} cx={x} cy={119 + (i % 2) * 12} r="2.5" fill="#94b9dc" />
                    ))}
                    <text x="47" y="111">
                        V
                    </text>
                </>
            );
            break;
        case 'charles':
            drawing = (
                <>
                    <rect
                        x="61"
                        y="88"
                        width="199"
                        height="68"
                        rx="7"
                        fill="#d5e4ec"
                        stroke="#adbdcc"
                    />
                    <path d="M61 104q22-7 44 0t44 0t44 0t44 0h23" fill="none" stroke="#afc7db" />
                    <rect
                        x="109"
                        y="44"
                        width="82"
                        height="96"
                        rx="4"
                        fill="#f6faff"
                        fillOpacity=".72"
                        stroke="#9db1c7"
                    />
                    <path d="M112 80h76v9h-76zM150 31v49" stroke="#8da5bf" strokeWidth="4" />
                    <path d="M223 77V36q0-7 7-7t7 7v41" fill="#eff5fa" stroke="#9eb1c7" />
                    <circle cx="230" cy="81" r="9" fill="#bfa69c" />
                    <path d="M230 43v35" stroke="#bfa69c" strokeWidth="3" />
                    <text x="76" y="70">
                        T
                    </text>
                </>
            );
            break;
        case 'magnetic-force':
            drawing = (
                <>
                    <path
                        d="M82 68v61q0 25 31 25h25q31 0 31-25V68h-23v58q0 7-10 7h-21q-10 0-10-7V68z"
                        fill="#bdcadb"
                        stroke="#97abc4"
                        strokeWidth="2"
                    />
                    <rect x="82" y="58" width="23" height="27" rx="2" fill="#b9a3a6" />
                    <rect x="146" y="58" width="23" height="27" rx="2" fill="#91accc" />
                    <path d="M101 96h50" stroke="#86a9c9" strokeDasharray="3 4" />
                    <path d="M66 109h132l26-46" stroke="#8f9eb0" strokeWidth="4" fill="none" />
                    <Dial x={237} y={43} label="F" />
                    <text x="88" y="52">
                        N
                    </text>
                    <text x="151" y="52">
                        S
                    </text>
                    <text x="181" y="98">
                        I
                    </text>
                </>
            );
            break;
        case 'induction':
            drawing = (
                <>
                    <rect
                        x="49"
                        y="96"
                        width="71"
                        height="28"
                        rx="3"
                        fill="#b6a2a4"
                        stroke="#9e939f"
                    />
                    <rect x="85" y="96" width="35" height="28" fill="#95adc9" />
                    <text x="60" y="114" fill="#fff">
                        N
                    </text>
                    <text x="98" y="114" fill="#fff">
                        S
                    </text>
                    {Array.from({ length: 7 }, (_, i) => (
                        <ellipse
                            key={i}
                            cx={159 + i * 9}
                            cy="110"
                            rx="9"
                            ry="29"
                            fill="none"
                            stroke="#b79e7f"
                            strokeWidth="2"
                        />
                    ))}
                    <path d="M158 136v20h98V80h-44" fill="none" stroke="#91aac7" strokeWidth="2" />
                    <Dial x={250} y={58} label="G" />
                    <path d="M82 75h53m-9-7 9 7-9 7" fill="none" stroke="#87a9d2" strokeWidth="2" />
                </>
            );
            break;
    }
    return (
        <svg
            className={`catalogue-artwork artwork-${kind}`}
            viewBox="0 0 320 190"
            aria-hidden="true"
        >
            <ellipse cx="160" cy="169" rx="118" ry="7" fill="#c6d3e2" opacity=".18" />
            <g fill="#8198b8" fontFamily="Segoe UI, sans-serif" fontSize="11">
                {drawing}
            </g>
        </svg>
    );
}
