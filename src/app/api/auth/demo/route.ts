import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { DEMO_COOKIE_NAME } from "@/lib/supabase/config";
import type { AppSession, UserRole } from "@/types/database";

const ACCOUNTS_COOKIE = "mc_registered_accounts";

interface StoredAccount {
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
}

const demoAuthSchema = z.object({
  email: z.string().email(),
  password: z.string().optional(),
  fullName: z.string().min(2).optional(),
  role: z.enum(["patient", "doctor", "admin"]),
  action: z.enum(["signup", "login", "demo"]).optional(),
});

const DEMO_USERS: Record<UserRole, Omit<AppSession, "mode">> = {
  patient: {
    userId: "demo-patient-01",
    email: "patient@mediconnect.in",
    fullName: "Aarav Sharma",
    role: "patient",
    status: "active",
  },
  doctor: {
    userId: "demo-doctor-01",
    email: "dr.ananya@mediconnect.in",
    fullName: "Dr. Ananya Deshmukh",
    role: "doctor",
    status: "active",
  },
  admin: {
    userId: "demo-admin-01",
    email: "admin@mediconnect.in",
    fullName: "MediConnect Admin",
    role: "admin",
    status: "active",
  },
};

function readAccounts(): StoredAccount[] {
  try {
    const raw = cookies().get(ACCOUNTS_COOKIE)?.value;
    if (!raw) return [];
    const parsed = JSON.parse(decodeURIComponent(raw));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = demoAuthSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid credentials payload" },
        { status: 400 }
      );
    }

    const { email, password, fullName, role, action = "demo" } = parsed.data;
    const normalizedEmail = email.trim().toLowerCase();
    const accounts = readAccounts();

    let resolvedRole: UserRole = role;
    let resolvedName = fullName || DEMO_USERS[role].fullName;
    let nextAccounts = accounts;

    if (action === "signup") {
      if (!password || password.length < 6) {
        return NextResponse.json(
          { error: "Password must be at least 6 characters" },
          { status: 400 }
        );
      }
      const newAcc: StoredAccount = {
        email: normalizedEmail,
        password,
        fullName: resolvedName,
        role,
      };
      nextAccounts = [
        newAcc,
        ...accounts.filter((a) => a.email !== normalizedEmail),
      ];
    } else if (action === "login") {
      const existing = accounts.find((a) => a.email === normalizedEmail);
      if (existing) {
        if (password && existing.password !== password) {
          return NextResponse.json(
            { error: "Incorrect password for this account." },
            { status: 401 }
          );
        }
        resolvedRole = existing.role;
        resolvedName = existing.fullName;
      }
    }

    const base = DEMO_USERS[resolvedRole];
    const session: AppSession = {
      ...base,
      userId:
        action === "demo"
          ? base.userId
          : `user-${Buffer.from(normalizedEmail).toString("hex").slice(0, 12)}`,
      email: normalizedEmail || base.email,
      fullName: resolvedName,
      role: resolvedRole,
      mode: "demo",
    };

    const res = NextResponse.json({ session });
    res.cookies.set(DEMO_COOKIE_NAME, encodeURIComponent(JSON.stringify(session)), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    if (action === "signup") {
      res.cookies.set(
        ACCOUNTS_COOKIE,
        encodeURIComponent(JSON.stringify(nextAccounts)),
        {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
        }
      );
    }
    return res;
  } catch {
    return NextResponse.json({ error: "Malformed request" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(DEMO_COOKIE_NAME);
  return res;
}
