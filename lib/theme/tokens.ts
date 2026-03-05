/**
 * Design token definitions for the neumorphism + semantic accent system.
 * These mirror the CSS custom properties in globals.css and are used
 * when JS needs access to token values (e.g., D3/Three.js).
 */

export const SEMANTIC_ACCENTS = {
    healthy: {
        label: "Healthy / Consensus / Verified",
        cssVar: "--accent-healthy",
        light: "oklch(0.72 0.14 178)",
        dark: "oklch(0.68 0.13 178)",
    },
    warning: {
        label: "Warning / Spin / Deviation",
        cssVar: "--accent-warning",
        light: "oklch(0.78 0.16 75)",
        dark: "oklch(0.74 0.15 75)",
    },
    danger: {
        label: "Danger / Hostile / Ghosting",
        cssVar: "--accent-danger",
        light: "oklch(0.65 0.20 25)",
        dark: "oklch(0.62 0.18 25)",
    },
    info: {
        label: "Info / Navigation / Metadata",
        cssVar: "--accent-info",
        light: "oklch(0.55 0.12 260)",
        dark: "oklch(0.58 0.11 260)",
    },
} as const;

export type AccentKey = keyof typeof SEMANTIC_ACCENTS;

export const NEU_SHADOWS = {
    raised: {
        light: "6px 6px 12px rgba(0, 0, 0, 0.08), -6px -6px 12px rgba(255, 255, 255, 0.9)",
        dark: "6px 6px 12px rgba(0, 0, 0, 0.4), -6px -6px 12px rgba(255, 255, 255, 0.04)",
    },
    inset: {
        light: "inset 4px 4px 8px rgba(0, 0, 0, 0.06), inset -4px -4px 8px rgba(255, 255, 255, 0.8)",
        dark: "inset 4px 4px 8px rgba(0, 0, 0, 0.35), inset -4px -4px 8px rgba(255, 255, 255, 0.03)",
    },
    flat: {
        light: "none",
        dark: "none",
    },
} as const;

export type NeuShadowVariant = keyof typeof NEU_SHADOWS;

export const BORDER_RADIUS = {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    full: "9999px",
} as const;

export const TYPOGRAPHY = {
    display: "var(--font-display)",
    body: "var(--font-body)",
    mono: "var(--font-mono)",
} as const;

export const SPACING = {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
    "3xl": "64px",
} as const;
