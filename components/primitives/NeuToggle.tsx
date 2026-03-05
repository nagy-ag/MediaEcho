"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

interface NeuToggleProps {
    pressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    children: React.ReactNode;
    className?: string;
}

export function NeuToggle({
    pressed: controlledPressed,
    onPressedChange,
    children,
    className,
}: NeuToggleProps) {
    const [internalPressed, setInternalPressed] = useState(false);
    const isControlled = controlledPressed !== undefined;
    const pressed = isControlled ? controlledPressed : internalPressed;

    const handleClick = () => {
        const next = !pressed;
        if (!isControlled) setInternalPressed(next);
        onPressedChange?.(next);
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={pressed}
            onClick={handleClick}
            className={cn(
                "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium neu-transition cursor-pointer select-none",
                pressed
                    ? "neu-inset text-muted-foreground"
                    : "neu-raised text-foreground",
                className
            )}
        >
            {children}
        </button>
    );
}
