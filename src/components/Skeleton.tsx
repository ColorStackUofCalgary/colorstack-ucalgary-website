import { cn } from "@/lib/utils";

type SkeletonProps = {
    tone?: "light" | "dark";
    className?: string;
};

export default function Skeleton({ tone = "light", className }: SkeletonProps) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "skeleton",
                tone === "dark" ? "skeleton-dark" : "skeleton-light",
                className
            )}
        />
    );
}
