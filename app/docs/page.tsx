"use client";

import { NeuCard } from "@/components/primitives";
import { ColorLegend } from "@/components/shared/ColorLegend";
import { useTranslation } from "@/lib/i18n";
import {
    BookOpen,
    Workflow,
    FlaskConical,
    Database,
    BookText,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface DocSection {
    id: string;
    labelKey: keyof Dictionary;
    icon: React.ComponentType<{ className?: string }>;
    content: string;
}

const SECTIONS: DocSection[] = [
    {
        id: "architecture",
        labelKey: "docs.architecture",
        icon: BookOpen,
        content: `MediaEcho follows a three-tier architecture:

**Frontend (Next.js 16)** — React dashboard with D3.js, React Three Fiber, React Flow, and TanStack Table visualizations. Connected to Convex via real-time WebSocket subscriptions.

**Backend (Convex)** — Handles all data persistence, real-time queries, mutations, vector search, and scheduled CRON aggregations. Provides auto-generated type-safe APIs.

**Worker (Python on Railway)** — Background service handling GDELT discovery, article scraping, AI structuring via Gemini, embedding generation, HDBSCAN clustering, and UMAP projection. Communicates with Convex via HTTP.`,
    },
    {
        id: "pipeline",
        labelKey: "docs.pipeline",
        icon: Workflow,
        content: `The data pipeline runs in 4 phases:

**Phase 1 — Ingestion (Hourly):** GDELT DOC 2.0 API discovers new URLs from tracked Romanian outlets. Trafilatura extracts full text. Each article gets a unique source_id with original URL, author, and publication date locked in.

**Phase 2 — AI Structuring (Throttled):** Articles enter a rate-limited queue. Gemini Flash Lite extracts entities, claims, and stance via LangExtract. Character indices ground every claim to the exact source text.

**Phase 3 — Spatial Math (Every 6 hours):** HDBSCAN clusters articles by semantic similarity. UMAP projects embeddings to 3D coordinates (X=time, Y/Z=semantic axes).

**Phase 4 — Impact & Profiling (Weekly/Nightly):** Social virality metrics are fetched via Apify. Outlet profiles are aggregated from claims data.`,
    },
    {
        id: "methodology",
        labelKey: "docs.methodology",
        icon: FlaskConical,
        content: `**HDBSCAN Clustering:** Instead of arbitrary similarity thresholds, density-based clustering mathematically identifies event clusters of varying shapes and filters noise.

**Entity Resolution:** All extracted entities pass through a Convex master dictionary. "Premierul", "Liderul PSD", and "Marcel Ciolacu" resolve to a single entity_id.

**LLM Self-Consistency:** For sensitive extractions (e.g., hostile spin tagging), the prompt runs 3 times. Only 3/3 consensus results enter the database.

**Event State Machine:** Every news cycle is tracked: Emerging → Consensus Forming → Spin Phase → Resolved.

**Propensity-Weighted Ghosting:** Outlets are only flagged for omission when the ignored event matches their historical publishing profile. Local outlets aren't penalized for ignoring Bucharest-centric events.`,
    },
    {
        id: "data-sources",
        labelKey: "docs.dataSources",
        icon: Database,
        content: `**Discovery:** GDELT DOC 2.0 API — real-time global event discovery filtered for Romanian media domains.

**Tracked Outlets:**
- National: Digi24, Antena 3 CNN, ProTV, Mediafax, Agerpres
- Local/Minority: Maszol, Szekler News

**Social APIs:** Facebook Graph API, X API (via Apify actors) for share/engagement metrics.

**AI:** Google Gemini 3.1 Flash Lite for entity/claim extraction. Sentence-Transformers for 1536D embeddings.`,
    },
    {
        id: "glossary",
        labelKey: "docs.glossary",
        icon: BookText,
        content: `**Ghosting** — When an outlet systematically ignores a story that matches their typical coverage profile.

**Spin** — Editorial deviation from the baseline facts established by the cluster consensus.

**Typology** — Classification of outlets as National (Bucharest-centric) or Local/Minority (regional).

**Baseline Facts** — The consensus facts agreed upon by the majority of outlets covering a cluster.

**Divergence Score** — 0–100% metric measuring how much National and Local narratives differ on the same event.

**Source Provenance** — The unbroken chain linking every data point back to its original URL and text snippet.

**Event Cluster** — A group of articles about the same real-world event, identified by HDBSCAN density clustering.`,
    },
];

export default function DocsPage() {
    const { t } = useTranslation();

    return (
        <div className="mx-auto max-w-4xl space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-sans">
                    {t("docs.title")}
                </h1>
                <p className="mt-1 text-muted-foreground font-serif">
                    {t("docs.subtitle")}
                </p>
            </div>

            {/* Color legend */}
            <ColorLegend compact />

            {/* Table of contents */}
            <NeuCard variant="inset" className="p-4">
                <nav>
                    <ul className="flex flex-wrap gap-3">
                        {SECTIONS.map(({ id, labelKey, icon: Icon }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:neu-raised neu-transition"
                                >
                                    <Icon className="h-4 w-4" />
                                    {t(labelKey)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </NeuCard>

            {/* Sections */}
            {SECTIONS.map(({ id, labelKey, icon: Icon, content }) => (
                <section key={id} id={id} className="scroll-mt-20">
                    <NeuCard variant="raised" className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl neu-inset">
                                <Icon className="h-5 w-5 text-accent-info" />
                            </div>
                            <h2 className="text-xl font-bold">{t(labelKey)}</h2>
                        </div>
                        <div className="prose prose-sm max-w-none text-foreground font-serif leading-relaxed">
                            {content.split("\n\n").map((paragraph, i) => (
                                <p
                                    key={i}
                                    className="mb-3"
                                    dangerouslySetInnerHTML={{
                                        __html: paragraph
                                            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                                            .replace(/\n/g, "<br />"),
                                    }}
                                />
                            ))}
                        </div>
                    </NeuCard>
                </section>
            ))}
        </div>
    );
}
