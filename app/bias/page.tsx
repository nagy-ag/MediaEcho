"use client";

import { NeuCard } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import { Flame } from "lucide-react";

export default function BiasPage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("nav.bias")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    Systematic bias detection and news ghosting tracker
                </p>
            </div>
            <ColorLegend compact />
            <NeuCard variant="raised" className="flex h-[400px] items-center justify-center">
                <div className="text-center space-y-3">
                    <Flame className="h-12 w-12 text-accent-danger mx-auto opacity-30" />
                    <p className="text-muted-foreground font-serif">
                        D3.js heatmap of outlet coverage patterns will render here.
                    </p>
                </div>
            </NeuCard>
        </div>
    );
}
