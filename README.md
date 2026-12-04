# **MEDI**CONNECT — Doctor Discovery & Hospital Management

A VisionOS-inspired spatial glassmorphic healthcare platform connecting patients with verified doctors, clinics, and nearby medical stores. Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, **Supabase**, and **Google Maps**.

---

## Features

- **3D Interactive Anatomy Intro & Landing (`/`)**:
  - Lazy-loaded Three.js beating heart + glowing nervous system with clickable biometric hotspots (`Heart Rate`, `Neural Impulse`, `SpO2`, `Blood Pressure`).
  - 3-step dot-paginated onboarding modal, Top Doctors carousel, Specialties grid, Peach glass testimonials, Wellness tips, and Midnight Navy footer.
- **Role-Based Auth & Middleware (`/login`, `/signup`)**:
  - Supports `patient`, `doctor`, and `admin` roles via Supabase Auth or built-in Demo/Seed cookie mode when Supabase keys are omitted.
  - Protected routes (`/patient/*`, `/doctor/*`, `/admin/*`) enforced in `src/middleware.ts`.
- **Patient Module (`/patient/*`)**:
  - Glass Bento Dashboard, week date strip, and live `StatusTimeline`.
  - **Nearby Doctors & Clinics (`/patient/discover`)**: Geolocation (defaults to Hassan, Karnataka), Google Maps + Places API (with interactive spatial fallback), distance/fee/rating/experience/gender/language filters, weighted Top Doctors ranking (`0.4 rating + 0.2 reviews + 0.2 surgeries + 0.1 experience + 0.1 achievements`), and nearby medical stores.
  - **Doctor Profile (`/patient/doctors/[id]`)** & **Booking Form (`/patient/book/[doctorId]`)**.
  - **My Appointments (`/patient/appointments`)** with live status tracking and post-visit 1–5 star ratings.
- **Doctor Module (`/doctor/*`)**:
  - Incoming booking requests with **Accept & Pick Slot** (`SlotPicker`) or **Reject**, Today's & Completed tabs, Registration & Credentials submission (`/doctor/register`), Practice Analytics (`/doctor/analytics`), and Profile/Availability editor (`/doctor/profile`).
- **Admin Module (`/admin/*`)**:
  - Overview Dashboard & Broadcast Announcements (`/admin`), Doctor Verification Queue (`/admin/verifications`), User Management & Malpractice Control with Warn/Suspend/Block (`/admin/users`), Clinic/Medical Store CRUD & Review Moderation (`/admin/operations`), and Audit Log (`/admin/audit`).

---

## Quick Start

```bash
cd mediconnect-web
npm install
cp .env.example .env.local
npm run dev
```

Open **http://localhost:3000** in your browser.

### Environment Variables (`.env.local`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL (uses mock seed data if omitted) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-side admin operations |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Optional | Google Maps JS + Places API (uses interactive Hassan spatial map fallback if omitted) |

### Database Setup (Supabase)

1. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor to create all 13 tables and Row-Level Security (RLS) policies.
2. Run [`supabase/seed.sql`](supabase/seed.sql) to seed the 5 Hassan clinics and 6 medical stores.

---

> **Medical Disclaimer:** MediConnect is a booking platform and does not provide emergency services or medical diagnosis.
