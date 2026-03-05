"use client";

import { cn } from "@/lib/utils";
import { useTranslation, SUPPORTED_LOCALES, LOCALE_LABELS } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { Sun, Moon, Languages, Search, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type TimeWindow = "24h" | "48h" | "96h";

interface TopBarProps {
    className?: string;
    onTimeWindowChange?: (window: TimeWindow) => void;
    activeTimeWindow?: TimeWindow;
    sidebarCollapsed?: boolean;
    onToggleSidebar?: () => void;
}

const TIME_WINDOWS: { value: TimeWindow; labelKey: keyof Dictionary }[] = [
    { value: "24h", labelKey: "time.24h" },
    { value: "48h", labelKey: "time.48h" },
    { value: "96h", labelKey: "time.96h" },
];

export function TopBar({
    className,
    onTimeWindowChange,
    activeTimeWindow = "24h",
    sidebarCollapsed = false,
    onToggleSidebar,
}: TopBarProps) {
    const { t, locale, setLocale } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const [showLocalePicker, setShowLocalePicker] = useState(false);

    return (
        <header
            className={cn(
                "sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-background/80 backdrop-blur-md px-4",
                className
            )}
        >
            {/* Sidebar toggle */}
            <button
                onClick={onToggleSidebar}
                className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-muted neu-transition cursor-pointer"
                aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
                {sidebarCollapsed ? (
                    <PanelLeftOpen className="h-[18px] w-[18px] text-muted-foreground" />
                ) : (
                    <PanelLeftClose className="h-[18px] w-[18px] text-muted-foreground" />
                )}
            </button>

            {/* Search bar */}
            <div className="flex flex-1 items-center">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search articles, entities, clusters…"
                        className="w-full rounded-xl bg-background py-2 pl-10 pr-4 text-sm neu-inset placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent-info/30 neu-transition"
                    />
                </div>
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-3">
                {/* Time window controls */}
                <div className="flex items-center gap-1 rounded-xl p-1 neu-inset">
                    {TIME_WINDOWS.map(({ value, labelKey }) => (
                        <button
                            key={value}
                            onClick={() => onTimeWindowChange?.(value)}
                            className={cn(
                                "rounded-lg px-4 py-1.5 text-sm font-medium neu-transition cursor-pointer",
                                activeTimeWindow === value
                                    ? "neu-raised text-foreground"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {t(labelKey)}
                        </button>
                    ))}
                </div>

                {/* Divider */}
                <div className="h-6 w-px bg-border" />

                {/* Theme toggle */}
                <button
                    onClick={toggleTheme}
                    className="flex h-9 w-9 items-center justify-center rounded-xl neu-raised hover:neu-flat neu-transition cursor-pointer"
                    aria-label={t("theme.toggle")}
                >
                    {theme === "dark" ? (
                        <Sun className="h-4 w-4 text-accent-warning" />
                    ) : (
                        <Moon className="h-4 w-4 text-accent-info" />
                    )}
                </button>

                {/* Locale picker */}
                <div className="relative">
                    <button
                        onClick={() => setShowLocalePicker(!showLocalePicker)}
                        className="flex h-9 items-center gap-1.5 rounded-xl px-3 neu-raised hover:neu-flat neu-transition cursor-pointer"
                    >
                        <Languages className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium uppercase">{locale}</span>
                    </button>

                    {showLocalePicker && (
                        <div className="absolute right-0 top-full mt-2 rounded-xl bg-popover p-2 neu-raised z-50 min-w-[140px]">
                            {SUPPORTED_LOCALES.map((loc) => (
                                <button
                                    key={loc}
                                    onClick={() => {
                                        setLocale(loc);
                                        setShowLocalePicker(false);
                                    }}
                                    className={cn(
                                        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm neu-transition cursor-pointer",
                                        locale === loc
                                            ? "neu-inset text-accent-info"
                                            : "hover:neu-raised text-popover-foreground"
                                    )}
                                >
                                    {LOCALE_LABELS[loc]}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
