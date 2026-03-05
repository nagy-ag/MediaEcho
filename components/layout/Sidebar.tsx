"use client";

import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    Newspaper,
    Globe,
    GitBranch,
    Columns2,
    Flame,
    BarChart3,
    FileText,
    Activity,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface NavItem {
    href: string;
    labelKey: keyof Dictionary;
    icon: React.ComponentType<{ className?: string }>;
}

const MAIN_NAV_ITEMS: NavItem[] = [
    { href: "/", labelKey: "nav.briefing", icon: Newspaper },
    { href: "/universe", labelKey: "nav.universe", icon: Globe },
    { href: "/timeline", labelKey: "nav.timeline", icon: GitBranch },
    { href: "/typology", labelKey: "nav.typology", icon: Columns2 },
    { href: "/bias", labelKey: "nav.bias", icon: Flame },
    { href: "/compare", labelKey: "nav.compare", icon: BarChart3 },
];

const BOTTOM_NAV_ITEMS: NavItem[] = [
    { href: "/docs", labelKey: "nav.docs", icon: FileText },
    { href: "/status", labelKey: "nav.status", icon: Activity },
];

interface SidebarProps {
    className?: string;
    collapsed?: boolean;
}

export function Sidebar({ className, collapsed = false }: SidebarProps) {
    const { t } = useTranslation();
    const pathname = usePathname();

    return (
        <aside
            className={cn(
                "flex h-full flex-col bg-sidebar transition-all duration-300 ease-in-out",
                collapsed ? "w-[60px]" : "w-60",
                className
            )}
        >
            {/* Logo */}
            <div className={cn(
                "flex items-center gap-3 shrink-0 pt-1 pb-4",
                collapsed ? "justify-center px-2" : "px-5"
            )}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/logo/logo.png"
                    alt="MediaEcho"
                    width={48}
                    height={48}
                    className="shrink-0 rounded-lg brightness-0 invert"
                />
                {!collapsed && (
                    <div className="overflow-hidden">
                        <h1 className="text-base font-bold tracking-tight text-sidebar-foreground font-sans whitespace-nowrap">
                            MediaEcho
                        </h1>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">
                            Media Forensics
                        </p>
                    </div>
                )}
            </div>

            {/* Main navigation */}
            <nav className="flex-1 px-2 py-1 overflow-y-auto">
                <ul className="flex flex-col gap-1">
                    {MAIN_NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.href}
                            item={item}
                            pathname={pathname}
                            collapsed={collapsed}
                            t={t}
                        />
                    ))}
                </ul>
            </nav>

            {/* Bottom section — Docs, Status */}
            <div className="shrink-0 border-t border-sidebar-border mx-3" />
            <div className="shrink-0 px-2 py-3">
                <ul className="flex flex-col gap-1">
                    {BOTTOM_NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.href}
                            item={item}
                            pathname={pathname}
                            collapsed={collapsed}
                            t={t}
                        />
                    ))}
                </ul>
            </div>
        </aside>
    );
}

interface NavLinkProps {
    item: NavItem;
    pathname: string;
    collapsed: boolean;
    t: (key: keyof Dictionary) => string;
}

function NavLink({ item, pathname, collapsed, t }: NavLinkProps) {
    const { href, labelKey, icon: Icon } = item;
    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <li>
            <Link
                href={href}
                title={collapsed ? t(labelKey) : undefined}
                className={cn(
                    "relative flex items-center gap-3 rounded-xl py-2.5 text-sm font-medium neu-transition overflow-hidden",
                    collapsed ? "justify-center px-2" : "px-3",
                    isActive
                        ? "bg-accent-info/10 text-accent-info font-semibold"
                        : "text-sidebar-foreground hover:bg-accent-info/5 hover:text-foreground"
                )}
            >
                <Icon className={cn("shrink-0", isActive ? "h-[18px] w-[18px]" : "h-4 w-4")} />
                {!collapsed && (
                    <span className="whitespace-nowrap">{t(labelKey)}</span>
                )}

                {/* Active indicator bar — right side, inside, with depth */}
                {isActive && (
                    <span
                        className={cn(
                            "absolute right-0 top-1/2 -translate-y-1/2 w-[3.5px] rounded-l-full bg-accent-info",
                            collapsed ? "h-8" : "h-9"
                        )}
                        style={{
                            boxShadow:
                                "-2px 0 8px var(--accent-info), -1px 0 3px var(--accent-info), 0 0 12px oklch(0.55 0.12 260 / 0.3)",
                        }}
                    />
                )}
            </Link>
        </li>
    );
}
