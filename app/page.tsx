"use client";

import { NeuCard } from "@/components/primitives";
import { NeuBadge } from "@/components/primitives";
import { NeuSkeleton } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import { Activity, Layers, Newspaper } from "lucide-react";

/**
 * Morning Briefing — the landing page.
 * Provides a quick overview of today's narrative landscape.
 */
export default function BriefingPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-sans">
          {t("briefing.title")}
        </h1>
        <p className="mt-1 text-muted-foreground font-serif">
          {t("briefing.subtitle")}
        </p>
      </div>

      {/* Color legend (always visible on briefing) */}
      <ColorLegend compact />

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={<Layers className="h-5 w-5 text-accent-info" />}
          label={t("briefing.activeClusters")}
          value="—"
          accent="info"
        />
        <StatCard
          icon={<Activity className="h-5 w-5 text-accent-warning" />}
          label={t("briefing.topDivergence")}
          value="—"
          accent="warning"
        />
        <StatCard
          icon={<Newspaper className="h-5 w-5 text-accent-healthy" />}
          label={t("briefing.articlesToday")}
          value="—"
          accent="healthy"
        />
      </div>

      {/* AI Summary placeholder */}
      <NeuCard variant="raised">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          AI Summary
        </p>
        <div className="space-y-3">
          <NeuSkeleton width="100%" height="1rem" />
          <NeuSkeleton width="85%" height="1rem" />
          <NeuSkeleton width="92%" height="1rem" />
          <NeuSkeleton width="70%" height="1rem" />
        </div>
        <p className="mt-4 text-sm text-muted-foreground italic font-serif">
          The AI summary will appear here once the pipeline is running and articles are ingested.
        </p>
      </NeuCard>

      {/* Recent clusters placeholder */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Active Event Clusters</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <NeuCard key={i} variant="raised" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <NeuSkeleton width="60%" height="1.2rem" />
                <NeuBadge
                  label="Emerging"
                  accent="info"
                />
              </div>
              <NeuSkeleton width="100%" height="0.8rem" />
              <NeuSkeleton width="80%" height="0.8rem" />
              <div className="flex items-center gap-2 mt-auto pt-2 border-t border-border">
                <NeuSkeleton width="4rem" height="0.7rem" />
                <NeuSkeleton width="3rem" height="0.7rem" />
              </div>
            </NeuCard>
          ))}
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: "healthy" | "warning" | "danger" | "info";
}

function StatCard({ icon, label, value, accent }: StatCardProps) {
  return (
    <NeuCard variant="raised" className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl neu-inset">
        {icon}
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
      </div>
    </NeuCard>
  );
}
