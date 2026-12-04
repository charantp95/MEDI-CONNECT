import React from "react";
import { cn } from "@/lib/utils";

export function GlassSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "glass-panel animate-pulse rounded-[24px] bg-white/40 dark:bg-white/10",
        className
      )}
    />
  );
}
