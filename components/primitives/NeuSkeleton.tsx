import { cn } from "@/lib/utils";

interface NeuSkeletonProps {
    className?: string;
    width?: string;
    height?: string;
}

export function NeuSkeleton({
    className,
    width,
    height = "1rem",
}: NeuSkeletonProps) {
    return (
        <div
            className={cn(
                "animate-pulse rounded-xl bg-muted neu-inset",
                className
            )}
            style={{ width, height }}
            aria-hidden="true"
        />
    );
}
