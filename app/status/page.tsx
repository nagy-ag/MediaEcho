"use client";

import { NeuCard, NeuBadge, NeuSkeleton } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n";

type PipelinePhase =
    | "discovery"
    | "scraping"
    | "embedding"
    | "structuring"
    | "clustering"
    | "social";

interface PhaseStatus {
    phase: PipelinePhase;
    labelKey: keyof Dictionary;
    status: "healthy" | "degraded" | "failing" | "unknown";
}

/**
 * Mock data — will be replaced with Convex queries.
 */
const MOCK_PHASES: PhaseStatus[] = [
    { phase: "discovery", labelKey: "status.phase.discovery", status: "unknown" },
    { phase: "scraping", labelKey: "status.phase.scraping", status: "unknown" },
    { phase: "embedding", labelKey: "status.phase.embedding", status: "unknown" },
    { phase: "structuring", labelKey: "status.phase.structuring", status: "unknown" },
    { phase: "clustering", labelKey: "status.phase.clustering", status: "unknown" },
    { phase: "social", labelKey: "status.phase.social", status: "unknown" },
];

const STATUS_ACCENT_MAP = {
    healthy: "healthy",
    degraded: "warning",
    failing: "danger",
    unknown: "info",
} as const;

export default function StatusPage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-5xl space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("status.title")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    {t("status.subtitle")}
                </p>
            </div>

            {/* Color legend */}
            <ColorLegend compact />

            {/* Pipeline phase cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MOCK_PHASES.map(({ phase, labelKey, status }) => (
                    <NeuCard key={phase} variant="raised" className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold">{t(labelKey)}</h3>
                            <NeuBadge
                                label={status === "unknown" ? "Awaiting" : t(`status.${status}` as keyof Dictionary)}
                                accent={STATUS_ACCENT_MAP[status]}
                            />
                        </div>

                        {/* Stats placeholder */}
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                                <p className="text-muted-foreground text-xs">{t("status.lastRun")}</p>
                                <p className="font-medium">—</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground text-xs">{t("status.duration")}</p>
                                <p className="font-medium">—</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground text-xs">{t("status.processed")}</p>
                                <p className="font-medium text-accent-healthy">—</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground text-xs">{t("status.failed")}</p>
                                <p className="font-medium text-accent-danger">—</p>
                            </div>
                        </div>

                        {/* Sparkline placeholder */}
                        <div className="h-8 w-full rounded-lg neu-inset" />
                    </NeuCard>
                ))}
            </div>

            {/* Run history placeholder */}
            <NeuCard variant="raised">
                <h2 className="text-lg font-semibold mb-4">{t("status.runHistory")}</h2>
                <div className="space-y-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center gap-4 rounded-lg p-3 neu-inset">
                            <NeuSkeleton width="6rem" height="0.8rem" />
                            <NeuSkeleton width="4rem" height="0.8rem" />
                            <NeuSkeleton width="5rem" height="0.8rem" />
                            <NeuSkeleton width="3rem" height="0.8rem" className="ml-auto" />
                        </div>
                    ))}
                </div>
            </NeuCard>
        </div>
    );
}
