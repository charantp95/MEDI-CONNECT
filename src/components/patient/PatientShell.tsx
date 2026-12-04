"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Calendar,
  Home,
  MapPin,
  User,
} from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import { SignOutButton } from "@/components/auth/SignOutButton";
import {
  CircularSidebar,
  GlassCard,
  OrnamentBar,
  ThemeToggle,
  type NavItem,
} from "@/components/ui";
import { useMediConnect } from "@/lib/store/MediConnectStore";

export function PatientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { notifications, markAllNotificationsRead, patientProfile } =
    useMediConnect();
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <Home className="h-5 w-5" />,
      active: pathname === "/patient",
      onClick: () => router.push("/patient"),
    },
    {
      id: "discover",
      label: "Discover",
      icon: <MapPin className="h-5 w-5" />,
      active:
        pathname.startsWith("/patient/discover") ||
        pathname.startsWith("/patient/doctors") ||
        pathname.startsWith("/patient/book"),
      onClick: () => router.push("/patient/discover"),
    },
    {
      id: "appointments",
      label: "Appointments",
      icon: <Calendar className="h-5 w-5" />,
      active: pathname.startsWith("/patient/appointments"),
      onClick: () => router.push("/patient/appointments"),
    },
    {
      id: "profile",
      label: "Profile",
      icon: <User className="h-5 w-5" />,
      active: pathname.startsWith("/patient/profile"),
      onClick: () => router.push("/patient/profile"),
    },
  ];

  return (
    <div className="relative min-h-screen pb-28 lg:pb-12">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 sm:px-8">
        <Link href="/">
          <MediConnectLogo variant="full" size="md" />
        </Link>

        <div className="flex items-center gap-3 relative">
          <span className="glass-panel hidden sm:inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink-primary">
            Patient · {patientProfile.fullName}
          </span>

          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setNotifOpen((o) => !o);
              if (!notifOpen) markAllNotificationsRead();
            }}
            className="glass-panel focus-ring relative flex h-10 w-10 items-center justify-center rounded-full text-ink-primary hover:scale-105 transition-transform"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-coral-brand px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <GlassCard
              variant="strong"
              radius="sm"
              className="absolute right-0 top-12 z-50 w-80 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink-primary">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="text-[11px] font-semibold text-teal-brand dark:text-[#3CCAD6]"
                >
                  Close
                </button>
              </div>
              {notifications.slice(0, 4).map((n) => (
                <div
                  key={n.id}
                  className="glass-panel rounded-2xl p-2.5 text-xs space-y-0.5"
                >
                  <p className="font-semibold text-ink-primary">{n.title}</p>
                  <p className="text-ink-secondary">{n.body}</p>
                </div>
              ))}
            </GlassCard>
          )}

          <SignOutButton />
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto mt-6 flex max-w-7xl items-start gap-6 px-4 sm:px-8">
        <div className="sticky top-8 hidden lg:block shrink-0">
          <CircularSidebar items={navItems} />
        </div>
        <main className="flex-1 space-y-6">{children}</main>
      </div>

      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <OrnamentBar items={navItems} />
      </div>
    </div>
  );
}
