"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MediConnectLogoProps {
  variant?: "full" | "mark" | "mono-white";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const iconSizes = {
  sm: 34,
  md: 42,
  lg: 54,
};

const textSizes = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-2xl",
};

export function MediConnectLogo({
  variant = "full",
  size = "md",
  className,
}: MediConnectLogoProps) {
  const px = iconSizes[size];
  const isMono = variant === "mono-white";

  return (
    <div
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
      aria-label="MediConnect"
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_6px_16px_rgba(14,124,134,0.28)]"
      >
        <defs>
          <linearGradient id="mcReactGlass" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D5F0F2" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#0E7C86" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0A5C64" />
          </linearGradient>
          <linearGradient id="mcReactBorder" x1="4" y1="2" x2="60" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {isMono ? (
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="18"
            fill="#FFFFFF"
            fillOpacity="0.14"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        ) : (
          <>
            <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#mcReactGlass)" />
            <rect
              x="2.75"
              y="2.75"
              width="58.5"
              height="58.5"
              rx="17.25"
              stroke="url(#mcReactBorder)"
              strokeWidth="1.5"
            />
          </>
        )}

        <path
          d="M32 47.5C32 47.5 16.5 38.2 16.5 26.8C16.5 21.8 20.3 18 24.9 18C28.1 18 30.8 19.8 32 22.3C33.2 19.8 35.9 18 39.1 18C43.7 18 47.5 21.8 47.5 26.8C47.5 32.1 44.3 36.7 40.2 40.3"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M32 27V37M27 32H37" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        <line
          x1="35.5"
          y1="44.2"
          x2="45.5"
          y2="39.2"
          stroke={isMono ? "#FFFFFF" : "#D5F0F2"}
          strokeOpacity={isMono ? 0.85 : 1}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="34.5" cy="44.8" r="3.2" fill="#FFFFFF" />
        <circle
          cx="46.2"
          cy="38.8"
          r="4"
          fill={isMono ? "#FFFFFF" : "#FF7A59"}
          stroke={isMono ? "none" : "#FFFFFF"}
          strokeWidth={isMono ? 0 : 1.5}
        />
      </svg>

      {variant !== "mark" && (
        <span
          className={cn(
            "font-heading tracking-[0.04em] leading-none",
            textSizes[size],
            isMono ? "text-white" : "text-ink-primary"
          )}
        >
          <span className={cn("font-extrabold", isMono ? "text-white" : "text-teal-brand dark:text-[#3CCAD6]")}>
            MEDI
          </span>
          <span className="font-normal">CONNECT</span>
        </span>
      )}
    </div>
  );
}
