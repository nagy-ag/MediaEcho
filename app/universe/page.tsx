"use client";

import { NeuCard } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import { Globe } from "lucide-react";

export default function UniversePage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("nav.universe")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    Interactive 3D map of the narrative landscape
                </p>
            </div>
            <ColorLegend compact />
            <NeuCard variant="raised" className="flex h-[500px] items-center justify-center">
                <div className="text-center space-y-3">
                    <Globe className="h-12 w-12 text-accent-info mx-auto opacity-30" />
                    <p className="text-muted-foreground font-serif">
                        React Three Fiber 3D scatter plot will render here once data is available.
                    </p>
                </div>
            </NeuCard>
        </div>
    );
}
