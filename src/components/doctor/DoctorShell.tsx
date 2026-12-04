"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  CalendarCheck,
  ClipboardCheck,
  UserCog,
} from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import { SignOutButton } from "@/components/auth/SignOutButton";
import {
  CircularSidebar,
  OrnamentBar,
  ThemeToggle,
  VerifiedBadge,
  type NavItem,
} from "@/components/ui";
import { useMediConnect } from "@/lib/store/MediConnectStore";

export function DoctorShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { doctors } = useMediConnect();
  const currentDoctor = doctors[0];

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      label: "Schedule",
      icon: <CalendarCheck className="h-5 w-5" />,
      active: pathname === "/doctor",
      onClick: () => router.push("/doctor"),
    },
    {
      id: "register",
      label: "Credentials",
      icon: <ClipboardCheck className="h-5 w-5" />,
      active: pathname.startsWith("/doctor/register"),
      onClick: () => router.push("/doctor/register"),
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 className="h-5 w-5" />,
      active: pathname.startsWith("/doctor/analytics"),
      onClick: () => router.push("/doctor/analytics"),
    },
    {
      id: "profile",
      label: "Profile",
      icon: <UserCog className="h-5 w-5" />,
      active: pathname.startsWith("/doctor/profile"),
      onClick: () => router.push("/doctor/profile"),
    },
  ];

  return (
    <div className="relative min-h-screen pb-28 lg:pb-12">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 sm:px-8">
        <Link href="/">
          <MediConnectLogo variant="full" size="md" />
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="glass-panel rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink-primary">
              {currentDoctor.fullName}
            </span>
            {currentDoctor.verificationStatus === "approved" && <VerifiedBadge />}
          </div>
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
