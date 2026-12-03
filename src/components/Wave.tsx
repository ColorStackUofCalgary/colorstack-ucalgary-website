import { cn } from "@/lib/utils";

const crest =
    "Q120 0 240 30T480 30T720 30T960 30T1200 30T1440 30T1680 30T1920 30T2160 30T2400 30T2640 30T2880 30V80H0Z";

const front = `M0 30${crest}`;
const back = `M0 30Q120 60 240 30T480 30T720 30T960 30T1200 30T1440 30T1680 30T1920 30T2160 30T2400 30T2640 30T2880 30V80H0Z`;

type WaveProps = {
    className?: string;
    flip?: boolean;
};

export default function Wave({ className, flip }: WaveProps) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-x-0 h-12 overflow-hidden md:h-16",
                flip ? "-top-px -scale-y-100" : "-bottom-px",
                className
            )}
        >
            <svg
                viewBox="0 0 2880 80"
                preserveAspectRatio="none"
                className="wave-back absolute inset-y-0 left-0 block h-full w-[200%]"
            >
                <path d={back} className="fill-cream" opacity="0.35" />
            </svg>
            <svg
                viewBox="0 0 2880 80"
                preserveAspectRatio="none"
                className="wave-front absolute inset-y-0 left-0 block h-full w-[200%]"
            >
                <path
                    d={front}
                    transform="translate(0 14)"
                    className="fill-cream"
                />
            </svg>
        </div>
    );
}
