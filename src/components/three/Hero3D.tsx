"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, HeartPulse, Sparkles } from "lucide-react";
import { GlassCard, GlassSkeleton } from "@/components/ui";
import type { AnatomyHotspot } from "./AnatomyScene";

const LazyAnatomyScene = dynamic(
  () => import("./AnatomyScene").then((m) => m.AnatomyScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <GlassSkeleton className="h-56 w-56 rounded-full" />
      </div>
    ),
  }
);

export function Hero3D() {
  const prefersReduced = Boolean(useReducedMotion());
  const [webglReady, setWebglReady] = useState(true);
  const [selected, setSelected] = useState<AnatomyHotspot>({
    id: "heart-rate",
    label: "Heart Rate",
    value: "72 bpm",
    detail: "Normal sinus rhythm · Left ventricle",
    position: [0.38, -0.18, 0.54],
    color: "#FF7A59",
  });

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {/* Responsive viewport-safe container */}
      <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[430px] xl:h-[460px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#0E7C86]/25 via-[#38BDF8]/15 to-[#FF7A59]/20 blur-3xl"
        />

        {webglReady ? (
          <LazyAnatomyScene
            selectedHotspot={selected}
            onSelectHotspot={setSelected}
            reducedMotion={prefersReduced}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
            <div className="glass-panel flex h-28 w-28 items-center justify-center rounded-full text-coral-brand">
              <HeartPulse className="h-14 w-14 animate-pulse" />
            </div>
            <p className="text-xs text-ink-secondary">
              Interactive 3D fallback active
            </p>
          </div>
        )}
      </div>

      {/* Compact Active Hotspot Card */}
      <motion.div
        key={selected.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-1 w-full max-w-sm"
      >
        <GlassCard variant="strong" radius="sm" className="p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: selected.color }}
              >
                <Activity className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-ink-secondary">
                  {selected.label} ·{" "}
                  <span className="font-bold text-ink-primary">{selected.value}</span>
                </p>
                <p className="text-[11px] text-ink-secondary">{selected.detail}</p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-brand/15 px-2.5 py-1 text-[10px] font-semibold text-teal-brand dark:text-[#3CCAD6]">
              <Sparkles className="h-3 w-3" />
              Drag
            </span>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
