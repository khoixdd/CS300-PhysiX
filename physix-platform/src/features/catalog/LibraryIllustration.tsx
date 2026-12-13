export default function LibraryIllustration() {
    return (
        <svg
            className="library-scope"
            aria-hidden="true"
            viewBox="0 0 520 260"
            fill="none"
            stroke="#573d2d"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
        >
            <defs>
                <pattern id="scope-grid" width="17" height="17" patternUnits="userSpaceOnUse">
                    <path d="M17 0H0V17" stroke="#b0e4cf" strokeOpacity=".25" strokeWidth="1" />
                </pattern>
                <clipPath id="scope-screen">
                    <rect x="139" y="73" width="172" height="108" rx="17" />
                </clipPath>
            </defs>
            <circle cx="265" cy="128" r="120" fill="#f9cdaa" stroke="none" />
            <ellipse
                cx="282"
                cy="224"
                rx="199"
                ry="11"
                fill="#a35b33"
                opacity=".13"
                stroke="none"
            />
            <g stroke="#b4542c" strokeWidth="2.5">
                <path d="M72 74l6 13 13 5-13 4-6 14-5-14-13-4 13-5zM426 29v20m-10-10h20M461 163v16m-8-8h16M106 47l-12-12m28 6-4-17" />
                <circle cx="460" cy="85" r="5" />
                <circle cx="39" cy="138" r="4" />
            </g>
            <g transform="rotate(-5 266 128)">
                <path d="M145 198v14h33v-14m167 0v14h33v-14" fill="#674d42" />
                <rect x="128" y="48" width="293" height="154" rx="20" fill="#c57649" />
                <rect x="111" y="48" width="291" height="154" rx="20" fill="#ffeccd" />
                <rect x="125" y="61" width="199" height="132" rx="23" fill="#af7650" />
                <rect x="139" y="73" width="172" height="108" rx="17" fill="#244d4a" />
                <rect
                    x="139"
                    y="73"
                    width="172"
                    height="108"
                    rx="17"
                    fill="url(#scope-grid)"
                    stroke="none"
                />
                <path
                    d="M140 127h170m-85-53v106"
                    stroke="#92c9b6"
                    opacity=".45"
                    strokeDasharray="3 4"
                    strokeWidth="1"
                />
                <g clipPath="url(#scope-screen)">
                    <path
                        className="scope-trace"
                        d="M139 127q21-67 43 0t43 0t43 0t43 0t43 0t43 0"
                        stroke="#acf5cc"
                        strokeWidth="4"
                    />
                </g>
                <path d="M340 68h44m-44 6h44m-44 6h44" />
                <circle cx="362" cy="113" r="22" fill="#e99762" />
                <circle cx="362" cy="110" r="17" fill="#ffbe86" />
                <path d="M362 110l8-10" strokeWidth="4" />
                <circle cx="348" cy="152" r="8" fill="#85bda9" />
                <circle cx="377" cy="152" r="8" fill="#ef7944" />
                <circle cx="348" cy="179" r="7" fill="#533931" />
                <circle cx="377" cy="179" r="7" fill="#533931" />
                <path
                    d="M348 179c0 86-132 4-164 43s-159 5-132-20c17-17 42 16 7 24"
                    strokeWidth="5"
                />
                <path
                    d="M377 179c0 81 86 49 103 6s-33-34-9 3q12 20 48 7"
                    stroke="#c75227"
                    strokeWidth="5"
                />
            </g>
        </svg>
    );
}
