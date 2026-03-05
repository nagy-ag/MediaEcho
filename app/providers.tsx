"use client";

import { ThemeProvider } from "@/lib/theme";
import { I18nProvider } from "@/lib/i18n";
import { AppShell } from "@/components/layout";

/**
 * Client-side providers wrapper.
 * Keeps the root layout as a server component.
 */
export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <I18nProvider>
                <AppShell>{children}</AppShell>
            </I18nProvider>
        </ThemeProvider>
    );
}
