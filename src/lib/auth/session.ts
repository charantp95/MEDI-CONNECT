import { cookies } from "next/headers";
import { DEMO_COOKIE_NAME, isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AppSession, UserRole } from "@/types/database";

export function parseDemoCookie(raw: string | undefined): AppSession | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as AppSession;
    if (
      parsed &&
      parsed.userId &&
      parsed.email &&
      (parsed.role === "patient" || parsed.role === "doctor" || parsed.role === "admin")
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<AppSession | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("users")
          .select("role, status")
          .eq("id", user.id)
          .single();

        const role = (profile?.role as UserRole) || "patient";
        const status = (profile?.status as AppSession["status"]) || "active";
        return {
          userId: user.id,
          email: user.email || "",
          fullName: (user.user_metadata?.full_name as string) || user.email || "User",
          role,
          status,
          mode: "supabase",
        };
      }
    }
  }

  const cookieStore = cookies();
  return parseDemoCookie(cookieStore.get(DEMO_COOKIE_NAME)?.value);
}

export function getRoleHomePath(role: UserRole): string {
  switch (role) {
    case "doctor":
      return "/doctor";
    case "admin":
      return "/admin";
    default:
      return "/patient";
  }
}
