import type { ProgramIllustration as Kind } from "@/data/programs";

const ink = "#1C1512";
const red = "#CC0000";
const gold = "#FCB432";

function Resume() {
    return (
        <>
            <rect
                x="44"
                y="12"
                width="66"
                height="88"
                rx="6"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
            />
            <rect x="52" y="37" width="50" height="10" rx="3" fill={gold} />
            <path
                d="M56 30h30M56 42h42M56 54h36M56 66h42M56 78h24"
                fill="none"
                stroke={ink}
                strokeWidth="3"
                strokeLinecap="round"
            />
            <g transform="rotate(40 118 70)">
                <rect
                    x="110"
                    y="30"
                    width="16"
                    height="64"
                    rx="3"
                    fill={red}
                    stroke={ink}
                    strokeWidth="3"
                />
                <path
                    d="M110 94l8 16 8-16Z"
                    fill="#FBF6EC"
                    stroke={ink}
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
            </g>
            <path
                d="M26 28v16M18 36h16"
                fill="none"
                stroke={red}
                strokeWidth="3"
                strokeLinecap="round"
            />
        </>
    );
}

function Mentors() {
    return (
        <>
            <path
                d="M14 14h74a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10H44l-16 14V68H14A10 10 0 0 1 4 58V24a10 10 0 0 1 10-10Z"
                fill={gold}
                stroke={ink}
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <circle cx="34" cy="41" r="4" fill={ink} />
            <circle cx="51" cy="41" r="4" fill={ink} />
            <circle cx="68" cy="41" r="4" fill={ink} />
            <path
                d="M72 50h74a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10h-12v14l-16-14H72a10 10 0 0 1-10-10V60a10 10 0 0 1 10-10Z"
                fill={red}
                stroke={ink}
                strokeWidth="3"
                strokeLinejoin="round"
            />
            <path
                d="M80 70h52M80 82h34"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
            />
        </>
    );
}

function Industry() {
    return (
        <>
            <path
                d="M50 4l30 36 30-36"
                fill="none"
                stroke={red}
                strokeWidth="7"
                strokeLinejoin="round"
                strokeLinecap="round"
            />
            <rect
                x="40"
                y="46"
                width="80"
                height="66"
                rx="8"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
            />
            <path
                d="M41.5 54a6.5 6.5 0 0 1 6.5-6.5h64a6.5 6.5 0 0 1 6.5 6.5v10h-77Z"
                fill={ink}
            />
            <path
                d="M62 56h36"
                fill="none"
                stroke={gold}
                strokeWidth="3"
                strokeLinecap="round"
            />
            <rect
                x="71"
                y="34"
                width="18"
                height="14"
                rx="3"
                fill="#FBF6EC"
                stroke={ink}
                strokeWidth="3"
            />
            <path
                d="M54 82h52M64 96h32"
                fill="none"
                stroke={ink}
                strokeWidth="3"
                strokeLinecap="round"
            />
            <path
                d="M136 30v14M129 37h14"
                fill="none"
                stroke={gold}
                strokeWidth="3"
                strokeLinecap="round"
            />
        </>
    );
}

function Network() {
    return (
        <>
            <path
                d="M30 80L80 30L132 70L30 80M80 30L86 102L132 70M30 80L86 102"
                fill="none"
                stroke={ink}
                strokeWidth="2.5"
                strokeDasharray="5 6"
                strokeLinecap="round"
            />
            <circle
                cx="30"
                cy="80"
                r="13"
                fill={red}
                stroke={ink}
                strokeWidth="3"
            />
            <circle
                cx="80"
                cy="30"
                r="16"
                fill={gold}
                stroke={ink}
                strokeWidth="3"
            />
            <circle
                cx="132"
                cy="70"
                r="13"
                fill={red}
                stroke={ink}
                strokeWidth="3"
            />
            <circle
                cx="86"
                cy="102"
                r="11"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
            />
        </>
    );
}

const drawings: Record<Kind, () => React.JSX.Element> = {
    resume: Resume,
    mentors: Mentors,
    industry: Industry,
    network: Network,
};

export default function ProgramIllustration({ kind }: { kind: Kind }) {
    const Drawing = drawings[kind];
    return (
        <svg
            viewBox="0 0 160 120"
            aria-hidden="true"
            className="block h-28 w-[150px] overflow-visible"
        >
            <Drawing />
        </svg>
    );
}
