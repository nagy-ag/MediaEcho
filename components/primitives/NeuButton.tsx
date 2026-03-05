"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type NeuButtonVariant = "raised" | "flat" | "accent";
type NeuButtonSize = "sm" | "md" | "lg";

interface NeuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: NeuButtonVariant;
    size?: NeuButtonSize;
    accentColor?: "healthy" | "warning" | "danger" | "info";
}

const sizeClasses: Record<NeuButtonSize, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
};

export function NeuButton({
    children,
    variant = "raised",
    size = "md",
    accentColor,
    className,
    ...props
}: NeuButtonProps) {
    const baseClasses =
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium neu-transition cursor-pointer select-none";

    const variantClasses = {
        raised: "bg-background neu-raised hover:neu-flat active:neu-pressed",
        flat: "bg-background neu-flat hover:neu-raised active:neu-pressed",
        accent: accentColor
            ? `bg-accent-${accentColor} text-white neu-raised hover:neu-flat active:neu-pressed`
            : "bg-accent-info text-white neu-raised hover:neu-flat active:neu-pressed",
    };

    return (
        <button
            className={cn(
                baseClasses,
                variantClasses[variant],
                sizeClasses[size],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
