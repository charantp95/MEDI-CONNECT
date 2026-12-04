"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "coral" | "teal" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  withHandle?: "arrow" | "check";
  loading?: boolean;
}

const variantStyles = {
  coral:
    "bg-coral-brand text-white shadow-coral-glow hover:brightness-105 border border-white/25",
  teal:
    "bg-teal-brand hover:bg-teal-dark text-white shadow-[0_12px_28px_-8px_rgba(14,124,134,0.45)] border border-white/20",
  glass:
    "glass-panel text-ink-primary hover:bg-white/75 dark:hover:bg-white/15",
  ghost:
    "bg-transparent text-ink-primary hover:bg-black/5 dark:hover:bg-white/10",
};

const sizeStyles = {
  sm: "h-9 px-4 text-xs gap-2",
  md: "h-11 px-6 text-sm gap-2.5",
  lg: "h-14 px-7 text-base gap-3",
};

export function GlassButton({
  children,
  className,
  variant = "glass",
  size = "md",
  withHandle,
  loading = false,
  disabled,
  ...props
}: GlassButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02, y: disabled || loading ? 0 : -1 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      disabled={disabled || loading}
      className={cn(
        "focus-ring inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        withHandle && "pr-2",
        className
      )}
      {...(props as Record<string, unknown>)}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      <span>{children}</span>
      {withHandle && (
        <span
          className={cn(
            "ml-1 flex items-center justify-center rounded-full bg-white text-ink-primary shadow-sm",
            size === "lg" ? "h-10 w-10" : size === "md" ? "h-8 w-8" : "h-6 w-6"
          )}
        >
          {withHandle === "check" ? (
            <Check className="h-4 w-4 text-teal-brand" />
          ) : (
            <ArrowRight className="h-4 w-4 text-coral-brand" />
          )}
        </span>
      )}
    </motion.button>
  );
}
