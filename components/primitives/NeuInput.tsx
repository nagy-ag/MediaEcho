import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

interface NeuInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export function NeuInput({ label, className, id, ...props }: NeuInputProps) {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-medium text-muted-foreground"
                >
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className={cn(
                    "rounded-xl bg-background px-4 py-2.5 text-foreground neu-inset",
                    "placeholder:text-muted-foreground/50",
                    "focus:outline-none focus:ring-2 focus:ring-accent-info/30",
                    "neu-transition",
                    className
                )}
                {...props}
            />
        </div>
    );
}
