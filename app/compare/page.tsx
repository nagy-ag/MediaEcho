"use client";

import { NeuCard } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import { BarChart3 } from "lucide-react";

export default function ComparePage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("nav.compare")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    Multi-outlet comparison engine with visual arena and data matrix
                </p>
            </div>
            <ColorLegend compact />
            <NeuCard variant="raised" className="flex h-[400px] items-center justify-center">
                <div className="text-center space-y-3">
                    <BarChart3 className="h-12 w-12 text-accent-info mx-auto opacity-30" />
                    <p className="text-muted-foreground font-serif">
                        TanStack Table comparison matrix will render here once outlet data is available.
                    </p>
                </div>
            </NeuCard>
        </div>
    );
}
