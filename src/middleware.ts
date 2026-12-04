import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE_NAME, isSupabaseConfigured } from "@/lib/supabase/config";
import type { AppSession, UserRole } from "@/types/database";

const PROTECTED_PREFIXES: { prefix: string; role: UserRole }[] = [
  { prefix: "/patient", role: "patient" },
  { prefix: "/doctor", role: "doctor" },
  { prefix: "/admin", role: "admin" },
];

function roleHome(role: UserRole): string {
  if (role === "doctor") return "/doctor";
  if (role === "admin") return "/admin";
  return "/patient";
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const matched = PROTECTED_PREFIXES.find((p) => pathname.startsWith(p.prefix));
  if (!matched) {
    return NextResponse.next();
  }

  let session: AppSession | null = null;
  const rawDemo = request.cookies.get(DEMO_COOKIE_NAME)?.value;
  if (rawDemo) {
    try {
      session = JSON.parse(decodeURIComponent(rawDemo)) as AppSession;
    } catch {
      session = null;
    }
  }

  // If Supabase is configured and no demo cookie is present, check Supabase auth cookie presence
  if (!session && isSupabaseConfigured()) {
    const hasSbCookie = request.cookies
      .getAll()
      .some((c) => c.name.startsWith("sb-") && c.name.endsWith("-auth-token"));
    if (hasSbCookie) {
      return NextResponse.next();
    }
  }

  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (session.status === "blocked") {
    const blockedUrl = new URL("/login?error=blocked", request.url);
    return NextResponse.redirect(blockedUrl);
  }

  if (session.role !== matched.role) {
    return NextResponse.redirect(new URL(roleHome(session.role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/patient/:path*", "/doctor/:path*", "/admin/:path*"],
};
