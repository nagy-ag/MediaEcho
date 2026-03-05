/**
 * i18n type definitions.
 * All translation keys are defined here for type safety.
 */

export type Locale = "en" | "hu" | "ro";

export const SUPPORTED_LOCALES: Locale[] = ["en", "hu", "ro"];

export const LOCALE_LABELS: Record<Locale, string> = {
    en: "English",
    hu: "Magyar",
    ro: "Română",
};

/**
 * Flat dictionary shape. Nested keys use dot notation in the key string
 * for simplicity and grep-ability.
 */
export interface Dictionary {
    // App-level
    "app.title": string;
    "app.description": string;

    // Navigation
    "nav.briefing": string;
    "nav.universe": string;
    "nav.timeline": string;
    "nav.typology": string;
    "nav.bias": string;
    "nav.compare": string;
    "nav.docs": string;
    "nav.status": string;

    // Time controls
    "time.24h": string;
    "time.48h": string;
    "time.96h": string;

    // Theme
    "theme.light": string;
    "theme.dark": string;
    "theme.toggle": string;

    // Color legend
    "legend.title": string;
    "legend.healthy": string;
    "legend.warning": string;
    "legend.danger": string;
    "legend.info": string;

    // Morning Briefing
    "briefing.title": string;
    "briefing.subtitle": string;
    "briefing.activeClusters": string;
    "briefing.topDivergence": string;
    "briefing.articlesToday": string;

    // Status page
    "status.title": string;
    "status.subtitle": string;
    "status.phase.discovery": string;
    "status.phase.scraping": string;
    "status.phase.embedding": string;
    "status.phase.structuring": string;
    "status.phase.clustering": string;
    "status.phase.social": string;
    "status.healthy": string;
    "status.degraded": string;
    "status.failing": string;
    "status.lastRun": string;
    "status.duration": string;
    "status.processed": string;
    "status.failed": string;
    "status.runHistory": string;

    // Docs page
    "docs.title": string;
    "docs.subtitle": string;
    "docs.architecture": string;
    "docs.pipeline": string;
    "docs.methodology": string;
    "docs.dataSources": string;
    "docs.glossary": string;

    // Common
    "common.loading": string;
    "common.error": string;
    "common.noData": string;
    "common.retry": string;
}
