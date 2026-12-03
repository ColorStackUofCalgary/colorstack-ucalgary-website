import { cn } from "@/lib/utils";

type LogoProps = {
    size?: "md" | "lg";
    className?: string;
};

export function LogoMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 56 50"
            aria-hidden="true"
            className={cn("block shrink-0", className)}
        >
            <path
                fill="currentColor"
                d="M0 14A14 14 0 0 1 14 0H42A14 14 0 0 1 56 14Z"
            />
            <path
                fill="currentColor"
                d="M0 18H42A14 14 0 0 1 56 32H14A14 14 0 0 1 0 18Z"
            />
            <path
                fill="currentColor"
                d="M0 36H56A14 14 0 0 1 42 50H14A14 14 0 0 1 0 36Z"
            />
        </svg>
    );
}

export default function Logo({ size = "md", className }: LogoProps) {
    const large = size === "lg";
    return (
        <span className={cn("flex items-center gap-3", className)}>
            <LogoMark
                className={cn(
                    "text-gold",
                    large ? "h-9 w-10" : "h-[30px] w-[34px]"
                )}
            />
            <span className="flex items-baseline gap-2 font-display leading-none">
                <span
                    className={cn(
                        "font-extrabold tracking-[-0.02em]",
                        large ? "text-[26px]" : "text-[23px]"
                    )}
                >
                    ColorStack
                </span>
                <span
                    className={cn(
                        "font-semibold text-gold",
                        large ? "text-base" : "text-[15px]"
                    )}
                >
                    UCalgary
                </span>
            </span>
        </span>
    );
}
