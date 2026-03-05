import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type NeuVariant = "raised" | "inset" | "flat";

interface NeuCardProps {
    children: ReactNode;
    variant?: NeuVariant;
    className?: string;
    as?: "div" | "section" | "article";
}

const variantClasses: Record<NeuVariant, string> = {
    raised: "neu-raised",
    inset: "neu-inset",
    flat: "neu-flat",
};

export function NeuCard({
    children,
    variant = "raised",
    className,
    as: Component = "div",
}: NeuCardProps) {
    return (
        <Component
            className={cn(
                "rounded-xl bg-background p-6 neu-transition",
                variantClasses[variant],
                className
            )}
        >
            {children}
        </Component>
    );
}
