"use client";

import React, { useEffect, useRef, useState } from "react";
import { Crosshair, MapPin, Navigation } from "lucide-react";
import { HASSAN_CENTER, type ClinicSeed } from "@/data/seed-data";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    google?: {
      maps: {
        Map: new (el: HTMLElement, opts: Record<string, unknown>) => unknown;
        Marker: new (opts: Record<string, unknown>) => {
          addListener: (event: string, cb: () => void) => void;
          setAnimation: (anim: unknown) => void;
        };
        Animation?: { BOUNCE: unknown };
      };
    };
  }
}

export function MapPanel({
  clinics,
  selectedClinicId,
  onSelectClinic,
  userLocation,
  onRequestLocation,
  className,
}: {
  clinics: ClinicSeed[];
  selectedClinicId: string | null;
  onSelectClinic: (clinicId: string) => void;
  userLocation: { lat: number; lng: number };
  onRequestLocation?: () => void;
  className?: string;
}) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  const [mapsLoaded, setMapsLoaded] = useState(false);

  useEffect(() => {
    if (!apiKey || !mapContainerRef.current) return;

    const initMap = () => {
      if (!window.google?.maps || !mapContainerRef.current) return;
      const map = new window.google.maps.Map(mapContainerRef.current, {
        center: userLocation,
        zoom: 13,
        disableDefaultUI: false,
      });

      clinics.forEach((clinic) => {
        const marker = new window.google!.maps.Marker({
          position: { lat: clinic.lat, lng: clinic.lng },
          map,
          title: clinic.name,
        });
        marker.addListener("click", () => onSelectClinic(clinic.id));
      });
      setMapsLoaded(true);
    };

    if (window.google?.maps) {
      initMap();
      return;
    }

    const existing = document.getElementById("mc-gmaps-script");
    if (existing) return;

    const script = document.createElement("script");
    script.id = "mc-gmaps-script";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.onload = initMap;
    document.head.appendChild(script);
  }, [apiKey, clinics, onSelectClinic, userLocation]);

  // Project lat/lng onto spatial Hassan grid when Google Maps key is missing
  const projectPoint = (lat: number, lng: number) => {
    const x = 50 + (lng - HASSAN_CENTER.lng) * 2100;
    const y = 50 - (lat - HASSAN_CENTER.lat) * 2100;
    return {
      left: `${Math.min(88, Math.max(12, x))}%`,
      top: `${Math.min(84, Math.max(16, y))}%`,
    };
  };

  return (
    <GlassCard
      variant="strong"
      radius="md"
      className={cn("relative overflow-hidden p-3 sm:p-4", className)}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink-primary">
          <Navigation className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
          <span>
            {apiKey && mapsLoaded
              ? "Google Maps · Hassan, Karnataka"
              : "Spatial Clinic Map · Hassan, Karnataka"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!apiKey && (
            <span className="rounded-full bg-teal-brand/12 px-2.5 py-0.5 text-[10px] font-semibold text-teal-brand dark:text-[#3CCAD6]">
              Interactive Fallback (Set NEXT_PUBLIC_GOOGLE_MAPS_KEY)
            </span>
          )}
          {onRequestLocation && (
            <button
              type="button"
              onClick={onRequestLocation}
              className="glass-panel focus-ring inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-ink-primary hover:scale-105 transition-transform"
            >
              <Crosshair className="h-3 w-3 text-coral-brand" />
              Locate Me
            </button>
          )}
        </div>
      </div>

      {apiKey ? (
        <div
          ref={mapContainerRef}
          className="h-[340px] w-full rounded-[22px] bg-surface-soft dark:bg-[#0B1220]"
        />
      ) : (
        <div className="relative h-[340px] w-full overflow-hidden rounded-[22px] border border-white/30 bg-gradient-to-br from-[#D5F0F2]/55 via-[#F7F4EF] to-[#ECEAE6] dark:from-[#0E7C86]/25 dark:via-[#0B1220] dark:to-[#111B2E]">
          {/* Subtle coordinate grid */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-35 dark:opacity-20"
          >
            <defs>
              <pattern id="mcGrid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="#0E7C86"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mcGrid)" />
          </svg>

          {/* User center pulse */}
          <div
            style={projectPoint(userLocation.lat, userLocation.lng)}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            title="Your Location"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-brand ring-4 ring-teal-brand/25 shadow" />
          </div>

          {/* Clinic Markers */}
          {clinics.map((clinic) => {
            const active = selectedClinicId === clinic.id;
            return (
              <button
                key={clinic.id}
                type="button"
                onClick={() => onSelectClinic(clinic.id)}
                style={projectPoint(clinic.lat, clinic.lng)}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-lg transition-all",
                  active
                    ? "scale-110 bg-coral-brand text-white ring-4 ring-coral-brand/30"
                    : "glass-panel-strong text-ink-primary hover:scale-105"
                )}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="max-w-[130px] truncate">{clinic.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </GlassCard>
  );
}
