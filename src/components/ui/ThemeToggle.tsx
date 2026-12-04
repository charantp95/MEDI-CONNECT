"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "glass-panel focus-ring relative inline-flex h-10 w-[76px] items-center rounded-full p-1 transition-colors",
        className
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 450, damping: 32 }}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full shadow-md",
          isDark
            ? "ml-auto bg-teal-brand text-white shadow-[0_0_16px_rgba(14,124,134,0.6)]"
            : "bg-white text-ink-primary"
        )}
      >
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-rating" />}
      </motion.span>
    </button>
  );
}
