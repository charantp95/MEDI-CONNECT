"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  CheckSquare,
  FileSearch,
  LayoutDashboard,
  ShieldAlert,
} from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import { SignOutButton } from "@/components/auth/SignOutButton";
import {
  CircularSidebar,
  OrnamentBar,
  ThemeToggle,
  type NavItem,
} from "@/components/ui";
import { useMediConnect } from "@/lib/store/MediConnectStore";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { doctors, complaints } = useMediConnect();

  const pendingCount = doctors.filter(
    (d) => d.verificationStatus === "pending"
  ).length;
  const openComplaints = complaints.filter((c) => c.status === "open").length;

  const navItems: NavItem[] = [
    {
      id: "overview",
      label: "Overview",
      icon: <LayoutDashboard className="h-5 w-5" />,
      active: pathname === "/admin",
      onClick: () => router.push("/admin"),
    },
    {
      id: "verifications",
      label: "Verify",
      icon: <CheckSquare className="h-5 w-5" />,
      badge: pendingCount,
      active: pathname.startsWith("/admin/verifications"),
      onClick: () => router.push("/admin/verifications"),
    },
    {
      id: "users",
      label: "Malpractice",
      icon: <ShieldAlert className="h-5 w-5" />,
      badge: openComplaints,
      active: pathname.startsWith("/admin/users"),
      onClick: () => router.push("/admin/users"),
    },
    {
      id: "operations",
      label: "Clinics",
      icon: <Building2 className="h-5 w-5" />,
      active: pathname.startsWith("/admin/operations"),
      onClick: () => router.push("/admin/operations"),
    },
    {
      id: "audit",
      label: "Audit Log",
      icon: <FileSearch className="h-5 w-5" />,
      active: pathname.startsWith("/admin/audit"),
      onClick: () => router.push("/admin/audit"),
    },
  ];

  return (
    <div className="relative min-h-screen pb-28 lg:pb-12">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 sm:px-8">
        <Link href="/">
          <MediConnectLogo variant="full" size="md" />
        </Link>

        <div className="flex items-center gap-3">
          <span className="glass-panel hidden sm:inline-flex rounded-full px-3.5 py-1.5 text-xs font-semibold text-coral-brand">
            Admin Governance
          </span>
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
