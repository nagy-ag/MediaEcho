"use client";

import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { useState, useEffect } from "react";

type TimeWindow = "24h" | "48h" | "96h";

interface AppShellProps {
    children: React.ReactNode;
}

const STORAGE_KEY = "mediaecho-sidebar-collapsed";

export function AppShell({ children }: AppShellProps) {
    const [timeWindow, setTimeWindow] = useState<TimeWindow>("24h");
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === "true") setSidebarCollapsed(true);
    }, []);

    const handleToggleCollapse = () => {
        setSidebarCollapsed((prev) => {
            const next = !prev;
            localStorage.setItem(STORAGE_KEY, String(next));
            return next;
        });
    };

    return (
        <div className="h-screen w-screen bg-sidebar p-3 overflow-hidden">
            <div className="flex h-full w-full overflow-hidden">
                <Sidebar collapsed={sidebarCollapsed} />
                <div className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-background shadow-[0_2px_24px_oklch(0_0_0/0.06)] dark:shadow-[0_2px_32px_oklch(0_0_0/0.35)]">
                    <TopBar
                        activeTimeWindow={timeWindow}
                        onTimeWindowChange={setTimeWindow}
                        sidebarCollapsed={sidebarCollapsed}
                        onToggleSidebar={handleToggleCollapse}
                    />
                    <main className="flex-1 overflow-y-auto p-6">{children}</main>
                </div>
            </div>
        </div>
    );
}
