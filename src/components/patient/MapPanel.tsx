"use client";

import React, { useEffect, useRef, useState } from "react";
import { Crosshair, MapPin, Navigation } from "lucide-react";
import { type ClinicSeed } from "@/data/seed-data";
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

  const activeClinic = selectedClinicId
    ? clinics.find((c) => c.id === selectedClinicId) ?? null
    : null;

  useEffect(() => {
    if (!apiKey || !mapContainerRef.current) return;

    const initMap = () => {
      if (!window.google?.maps || !mapContainerRef.current) return;
      const map = new window.google.maps.Map(mapContainerRef.current, {
        center: activeClinic
          ? { lat: activeClinic.lat, lng: activeClinic.lng }
          : userLocation,
        zoom: 14,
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
  }, [activeClinic, apiKey, clinics, onSelectClinic, userLocation]);

  // Exact Google Maps Embed URL centered on the selected clinic or Hassan, Karnataka, India
  const embedQuery = activeClinic
    ? `${activeClinic.name}, ${activeClinic.address}, Hassan, Karnataka, India`
    : "Hassan, Karnataka, India";
  const googleEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    embedQuery
  )}&z=${activeClinic ? 15 : 13}&output=embed`;

  return (
    <GlassCard
      variant="strong"
      radius="md"
      className={cn("relative overflow-hidden p-3 sm:p-4 space-y-3", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink-primary">
          <Navigation className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
          <span>
            {apiKey && mapsLoaded
              ? "Google Maps · Hassan, Karnataka, India"
              : "Google Maps · Hassan, Karnataka, India"}
          </span>
        </div>

        <div className="flex items-center gap-2">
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
        <div className="relative h-[340px] w-full overflow-hidden rounded-[22px] border border-white/30 bg-surface-soft dark:bg-[#0B1220]">
          <iframe
            title="Google Map of Hassan, Karnataka, India"
            src={googleEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      )}

      {/* Synced Clinic Quick-Pin Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => onSelectClinic("")}
          className={cn(
            "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all",
            !selectedClinicId
              ? "bg-teal-brand text-white shadow"
              : "glass-panel text-ink-primary hover:bg-white/70 dark:hover:bg-white/15"
          )}
        >
          <Navigation className="h-3 w-3 shrink-0" />
          <span>Hassan, Karnataka</span>
        </button>
        {clinics.map((clinic) => {
          const active = selectedClinicId === clinic.id;
          return (
            <button
              key={clinic.id}
              type="button"
              onClick={() => onSelectClinic(clinic.id)}
              className={cn(
                "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all",
                active
                  ? "bg-coral-brand text-white shadow"
                  : "glass-panel text-ink-primary hover:bg-white/70 dark:hover:bg-white/15"
              )}
            >
              <MapPin className="h-3 w-3 shrink-0" />
              <span>{clinic.name}</span>
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
}
