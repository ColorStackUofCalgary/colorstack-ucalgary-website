const path =
    "M660 30C480 60 360 170 410 290C450 380 570 360 548 280C526 200 380 230 330 370C280 500 190 610 40 740";

export default function Ribbon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 600 700"
            preserveAspectRatio="xMaxYMin meet"
            aria-hidden="true"
            className={className}
        >
            <path
                className="ribbon-draw"
                d={path}
                fill="none"
                stroke="#CC0000"
                strokeWidth="54"
                strokeLinecap="round"
            />
            <path
                className="ribbon-draw-late"
                d={path}
                fill="none"
                stroke="#FCB432"
                strokeWidth="12"
                strokeLinecap="round"
            />
        </svg>
    );
}
