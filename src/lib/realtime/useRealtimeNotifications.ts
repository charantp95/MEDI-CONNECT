"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export function useRealtimeNotifications(
  onNotify: (title: string, body: string) => void
) {
  useEffect(() => {
    const supabase = createClient();

    if (supabase) {
      const channel = supabase
        .channel("mc-realtime-updates")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "appointments" },
          (payload) => {
            const nextStatus = (payload.new as { status?: string })?.status;
            if (nextStatus) {
              onNotify(
                "Appointment Updated",
                `Status changed to ${nextStatus} in realtime.`
              );
            }
          }
        )
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "notifications" },
          (payload) => {
            const row = payload.new as { title?: string; body?: string };
            if (row.title && row.body) {
              onNotify(row.title, row.body);
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }

    // Cross-tab fallback in Demo/Seed mode
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "mc_appointments") {
        onNotify(
          "Appointment Synced",
          "An appointment update occurred in another session."
        );
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [onNotify]);
}
