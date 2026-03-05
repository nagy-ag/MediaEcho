"use client";

import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n";
import { SEMANTIC_ACCENTS, type AccentKey } from "@/lib/theme/tokens";

interface ColorLegendProps {
    className?: string;
    compact?: boolean;
}

const accentEntries: { key: AccentKey; dotClass: string }[] = [
    { key: "healthy", dotClass: "bg-accent-healthy" },
    { key: "warning", dotClass: "bg-accent-warning" },
    { key: "danger", dotClass: "bg-accent-danger" },
    { key: "info", dotClass: "bg-accent-info" },
];

const legendTranslationKeys: Record<AccentKey, "legend.healthy" | "legend.warning" | "legend.danger" | "legend.info"> = {
    healthy: "legend.healthy",
    warning: "legend.warning",
    danger: "legend.danger",
    info: "legend.info",
};

export function ColorLegend({ className, compact = false }: ColorLegendProps) {
    const { t } = useTranslation();

    if (compact) {
        return (
            <div className={cn("flex items-center gap-3 flex-wrap", className)}>
                {accentEntries.map(({ key, dotClass }) => (
                    <div key={key} className="flex items-center gap-1.5">
                        <span className={cn("dot-indicator", dotClass)} />
                        <span className="text-xs text-muted-foreground">
                            {t(legendTranslationKeys[key])}
                        </span>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div
            className={cn(
                "rounded-xl bg-background p-4 neu-inset",
                className
            )}
        >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {t("legend.title")}
            </p>
            <div className="flex flex-col gap-2">
                {accentEntries.map(({ key, dotClass }) => (
                    <div key={key} className="flex items-center gap-2">
                        <span className={cn("dot-indicator", dotClass)} />
                        <span className="text-sm text-foreground">
                            {t(legendTranslationKeys[key])}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
