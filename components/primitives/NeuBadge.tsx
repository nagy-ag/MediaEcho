import { cn } from "@/lib/utils";
import type { AccentKey } from "@/lib/theme/tokens";

interface NeuBadgeProps {
    label: string;
    accent: AccentKey;
    showDot?: boolean;
    className?: string;
}

const accentBgClasses: Record<AccentKey, string> = {
    healthy: "bg-accent-healthy/15 text-accent-healthy",
    warning: "bg-accent-warning/15 text-accent-warning",
    danger: "bg-accent-danger/15 text-accent-danger",
    info: "bg-accent-info/15 text-accent-info",
};

const dotClasses: Record<AccentKey, string> = {
    healthy: "bg-accent-healthy",
    warning: "bg-accent-warning",
    danger: "bg-accent-danger",
    info: "bg-accent-info",
};

export function NeuBadge({
    label,
    accent,
    showDot = true,
    className,
}: NeuBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium",
                accentBgClasses[accent],
                className
            )}
        >
            {showDot && (
                <span className={cn("dot-indicator", dotClasses[accent])} />
            )}
            {label}
        </span>
    );
}
