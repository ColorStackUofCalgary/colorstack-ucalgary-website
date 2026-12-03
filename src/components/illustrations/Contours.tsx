const ring =
    "M0-100C64-108 118-56 108 8C96 66 48 100-4 104C-72 108-114 48-100-12C-88-64-58-96 0-100Z";

function RingSet({
    transform,
    scales,
}: {
    transform: string;
    scales: number[];
}) {
    return (
        <g transform={transform}>
            {scales.map((scale) => (
                <path
                    key={scale}
                    d={ring}
                    transform={`scale(${scale})`}
                    vectorEffect="non-scaling-stroke"
                />
            ))}
        </g>
    );
}

export default function Contours({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className={className}
        >
            <g
                fill="none"
                stroke="#FCB432"
                strokeOpacity="0.07"
                strokeWidth="1.5"
            >
                <RingSet
                    transform="translate(170 640) rotate(-18)"
                    scales={[0.45, 0.8, 1.2, 1.65, 2.15, 2.7, 3.3]}
                />
                <RingSet
                    transform="translate(1300 90) rotate(24)"
                    scales={[0.5, 0.95, 1.45, 2, 2.6]}
                />
            </g>
        </svg>
    );
}
