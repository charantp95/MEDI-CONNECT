"use client";

import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";

const HASSAN_BOUNDS = {
  minLat: 12.985,
  maxLat: 13.03,
  minLng: 76.07,
  maxLng: 76.125,
};

const HASSAN_ZONES = [
  { name: "BM Road / Hemavathi Statue", lat: 13.0068, lng: 76.0996 },
  { name: "Vidyanagar / Salagame Rd", lat: 13.0145, lng: 76.1082 },
  { name: "KR Puram / Race Course Rd", lat: 13.0012, lng: 76.0894 },
  { name: "Kuvempunagar", lat: 12.9968, lng: 76.1045 },
  { name: "Belur Road / Sampige Nagar", lat: 13.0182, lng: 76.0841 },
];

export function HassanPinPicker({
  lat,
  lng,
  onChange,
}: {
  lat: number;
  lng: number;
  onChange: (nextLat: number, nextLng: number) => void;
}) {
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const yRatio = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    const nextLng =
      HASSAN_BOUNDS.minLng +
      xRatio * (HASSAN_BOUNDS.maxLng - HASSAN_BOUNDS.minLng);
    const nextLat =
      HASSAN_BOUNDS.maxLat -
      yRatio * (HASSAN_BOUNDS.maxLat - HASSAN_BOUNDS.minLat);

    onChange(
      Math.round(nextLat * 10000) / 10000,
      Math.round(nextLng * 10000) / 10000
    );
  };

  const pinLeft =
    ((lng - HASSAN_BOUNDS.minLng) /
      (HASSAN_BOUNDS.maxLng - HASSAN_BOUNDS.minLng)) *
    100;
  const pinTop =
    ((HASSAN_BOUNDS.maxLat - lat) /
      (HASSAN_BOUNDS.maxLat - HASSAN_BOUNDS.minLat)) *
    100;

  return (
    <div className="glass-panel rounded-2xl p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="flex items-center gap-1.5 font-bold text-ink-primary">
          <Navigation className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
          Click Anywhere on Hassan, Karnataka Map to Pin
        </span>
        <span className="font-mono text-ink-secondary">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </div>

      {/* Interactive click-to-pin Hassan grid over live Google Map */}
      <div
        onClick={handleMapClick}
        role="button"
        tabIndex={0}
        aria-label="Click to pick coordinates in Hassan, Karnataka"
        className="relative h-44 w-full cursor-crosshair overflow-hidden rounded-xl border border-white/30 bg-gradient-to-br from-[#D5F0F2]/60 via-[#F7F4EF] to-[#ECEAE6] dark:from-[#0E7C86]/25 dark:via-[#0B1220] dark:to-[#111B2E]"
      >
        <iframe
          title="Hassan Pin Reference"
          src={`https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`}
          className="pointer-events-none h-full w-full border-0 opacity-75"
        />

        {/* Selected Custom Pin */}
        <div
          style={{
            left: `${Math.min(94, Math.max(6, pinLeft))}%`,
            top: `${Math.min(90, Math.max(10, pinTop))}%`,
          }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full z-10 flex flex-col items-center"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-coral-brand text-white shadow-lg ring-4 ring-coral-brand/30">
            <MapPin className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Quick Hassan Area Presets & Direct Coordinate Override */}
      <div className="flex flex-wrap gap-1.5">
        {HASSAN_ZONES.map((z) => (
          <button
            key={z.name}
            type="button"
            onClick={() => onChange(z.lat, z.lng)}
            className="glass-panel rounded-full px-2.5 py-1 text-[10px] font-semibold text-ink-primary hover:bg-teal-brand hover:text-white transition-colors"
          >
            {z.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onChange(HASSAN_CENTER.lat, HASSAN_CENTER.lng)}
          className="glass-panel rounded-full px-2.5 py-1 text-[10px] font-semibold text-teal-brand dark:text-[#3CCAD6]"
        >
          Hassan Center
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="block space-y-0.5 text-[10px]">
          <span className="font-semibold text-ink-secondary">Latitude</span>
          <input
            type="number"
            step="0.0001"
            value={lat}
            onChange={(e) => onChange(Number(e.target.value) || HASSAN_CENTER.lat, lng)}
            className="glass-panel w-full rounded-xl px-2.5 py-1.5 text-xs text-ink-primary focus:outline-none"
          />
        </label>
        <label className="block space-y-0.5 text-[10px]">
          <span className="font-semibold text-ink-secondary">Longitude</span>
          <input
            type="number"
            step="0.0001"
            value={lng}
            onChange={(e) => onChange(lat, Number(e.target.value) || HASSAN_CENTER.lng)}
            className="glass-panel w-full rounded-xl px-2.5 py-1.5 text-xs text-ink-primary focus:outline-none"
          />
        </label>
      </div>
    </div>
  );
}
