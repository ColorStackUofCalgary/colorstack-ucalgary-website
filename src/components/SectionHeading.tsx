import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
    children: ReactNode;
    id?: string;
    className?: string;
};

export default function SectionHeading({
    children,
    id,
    className,
}: SectionHeadingProps) {
    return (
        <h2
            id={id}
            className={cn(
                "font-display text-[clamp(44px,5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.03em] [font-stretch:80%]",
                className
            )}
        >
            {children}
        </h2>
    );
}
