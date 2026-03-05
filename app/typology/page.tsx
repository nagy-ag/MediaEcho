"use client";

import { NeuCard } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import { Columns2 } from "lucide-react";

export default function TypologyPage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("nav.typology")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    National vs. Local narrative divergence analysis
                </p>
            </div>
            <ColorLegend compact />
            <NeuCard variant="raised" className="flex h-[400px] items-center justify-center">
                <div className="text-center space-y-3">
                    <Columns2 className="h-12 w-12 text-accent-info mx-auto opacity-30" />
                    <p className="text-muted-foreground font-serif">
                        Split-pane dashboard comparing National and Local narratives will render here.
                    </p>
                </div>
            </NeuCard>
        </div>
    );
}
