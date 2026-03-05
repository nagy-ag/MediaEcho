"use client";

import { NeuCard } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import { GitBranch } from "lucide-react";

export default function TimelinePage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("nav.timeline")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    Track how stories mutate from baseline facts to editorial spin
                </p>
            </div>
            <ColorLegend compact />
            <NeuCard variant="raised" className="flex h-[400px] items-center justify-center">
                <div className="text-center space-y-3">
                    <GitBranch className="h-12 w-12 text-accent-warning mx-auto opacity-30" />
                    <p className="text-muted-foreground font-serif">
                        D3.js diff timeline will render here once event clusters have baseline facts established.
                    </p>
                </div>
            </NeuCard>
        </div>
    );
}
