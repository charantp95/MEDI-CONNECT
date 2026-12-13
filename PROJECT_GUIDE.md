# **MEDI**CONNECT — Complete Project Guide & Teammate Presentation Handbook

> **Live Website / PWA:** https://medi-connect-ten-drab.vercel.app/  
> **GitHub Repository:** https://github.com/charantp95/MEDI-CONNECT.git  
> **Web App Folder:** `C:\Users\medst\mediconnect-web`  
> **Android App Folder:** `C:\Users\medst\mediconnect-android`  
> **Report Screenshots:** `C:\Users\medst\mediconnect-web\screenshots\`  
> **Medical Disclaimer:** *"MediConnect is a booking platform and does not provide emergency services or medical diagnosis."*

---

## 1. What Is MediConnect? (Elevator Pitch for Viva / Presentation)

**MediConnect** (styled as **MEDI** in bold Deep Teal + **CONNECT** in regular weight) is a full-stack **Doctor Discovery & Hospital Management Web Platform** built with a **VisionOS spatial glassmorphic UI**. It connects patients in and around **Hassan, Karnataka, India** with verified doctors, clinics/hospitals, and nearby medical stores across **three role-protected modules**:

1. **Patient Module** (`/patient/*`) — Discover verified doctors on a Hassan Google Map, compare rankings, book In-Clinic or Virtual consultations, pay via UPI/QR or at the clinic, track live appointment status, and rate completed visits.
2. **Doctor Module** (`/doctor/*`) — Submit credentials for verification, upload profile photo and UPI/QR details, accept or reject booking requests with a date/time `SlotPicker`, view earnings/analytics, and read patient reviews.
3. **Admin Module** (`/admin/*`) — Full governance authority: approve/reject doctor registrations, manage clinics with an interactive Hassan map pin-picker, link medical stores and doctors to hospitals, configure doctor UPI/QR codes, handle malpractice complaints (Warn / Suspend / Block), moderate reviews, broadcast announcements, and inspect the audit log.

---

## 2. How MediConnect Was Built (Tech Stack & Architecture)

| Layer | Technology / Implementation | Where in Code |
|---|---|---|
| **Framework** | Next.js 14 (App Router), React 18, TypeScript | `src/app/` |
| **Styling & Motion** | Tailwind CSS, Framer Motion (60fps micro-interactions, 6° card tilt, `prefers-reduced-motion`) | `tailwind.config.ts`, `src/app/globals.css`, `src/components/ui/` |
| **Validation** | Zod schemas on Auth, Booking, Doctor Registration, and Payment APIs | `src/app/login/`, `src/app/signup/`, `src/app/patient/book/`, `src/app/api/` |
| **Database & Auth** | Supabase (Auth, Postgres, Storage, Realtime, 14 tables + RLS) with automatic Demo/Seed fallback (`localStorage` + HTTP-only cookies) | `supabase/schema.sql`, `supabase/seed.sql`, `src/lib/supabase/`, `src/lib/store/MediConnectStore.tsx` |
| **Role Security** | Next.js Edge Middleware protecting `/patient/*`, `/doctor/*`, `/admin/*` | `src/middleware.ts`, `src/app/api/auth/demo/route.ts` |
| **Maps & Geolocation** | Google Maps JS + Places API (`NEXT_PUBLIC_GOOGLE_MAPS_KEY`) + Google Maps Embed locked to Hassan, Karnataka (`13.0072, 76.0962`) | `src/components/patient/MapPanel.tsx`, `src/components/admin/HassanPinPicker.tsx` |
| **Payments** | Direct Doctor UPI ID & QR Scanner + Card + NetBanking + Pay in Clinic + Razorpay order/HMAC verify APIs | `src/components/patient/PaymentCheckoutModal.tsx`, `src/app/api/payments/` |
| **Mobile & PWA** | Installable Progressive Web App (`manifest.webmanifest`, `sw.js`, PNG icons) + Kotlin Android WebView project | `public/manifest.webmanifest`, `public/sw.js`, `C:\Users\medst\mediconnect-android\` |

---

## 3. Design System & Branding (VisionOS Spatial UI)

- **Glassmorphism**: Translucent panels using `backdrop-filter: blur(32px–40px)`, specular top-edge highlights (`.specular-edge`), large corner radii (`24px–36px`), layered depth shadows, and optional 6° pointer parallax tilt (`GlassCard`).
- **Color Palette**:
  - **Primary Brand (Deep Teal):** `#0E7C86` (Dark `#0A5C64`, Light tint `#D5F0F2`)
  - **Backgrounds:** Warm Off-White `#F7F4EF` / Soft Gray `#ECEAE6` (Light Mode) and Midnight Navy `#0B1220` with teal glow (Dark Mode)
  - **Primary Action CTA (Warm Coral):** `#FF7A59`
  - **Typography:** `Plus Jakarta Sans` (headings) & `Inter` (body) in Deep Slate `#1F2A37` / `#5B6775`
  - **Functional Accents:** Amber `#F5A623` (star ratings) and Mint `#CFEFE3` (verified doctor badges)
- **Navigation Shell**: Desktop left circular glass icon sidebar (`CircularSidebar` with lift/glow hover) and mobile bottom floating pill ornament bar (`OrnamentBar`), plus a Light/Dark `ThemeToggle`.
- **Custom SVG Logo** (`public/logo-full.svg`, `public/logo-mark.svg`, `public/logo-mono-white.svg`): Rounded-square glass icon containing a heart line forming a medical cross and a two-dot care-connection node (`src/components/brand/MediConnectLogo.tsx`).

---

## 4. Complete Feature Walkthrough (Module by Module)

### A. Landing Page & Onboarding (`/`)
- **Hero (`src/app/page.tsx`)**: *"Your Health Journey Starts Here"* headline, specialty filter chips, *"Get Started >>"* coral CTA button, and a 3-slide dot-paginated `OnboardingModal` (*Find nearby doctors* → *Book & track appointments* → *Verified care you can trust*).
- **4-Specialty Visual Explorer (`src/components/landing/SpecialtyExplorer.tsx`)**: Interactive dark glass explorer switching cleanly between:
  1. **Cardiology** (`specialty-cardiology.jpg` — anatomical heart) → *Book Cardiologist*
  2. **Neurology** (`specialty-neurology.jpg` — biological neurons) → *Book Neurologist*
  3. **Nephrology** (`specialty-nephrology.jpg` — anatomical kidney) → *Book Nephrologist*
  4. **Nutrition** (`specialty-nutrition.jpg` — dietary food bowl) → *Book Nutritionist*
- **Landing Sections (`src/components/landing/LandingSections.tsx`)**: *How MediConnect Works* (3 steps), *Top Doctors* horizontal carousel, *Medical Specialties* grid, *Patient Testimonials* (peach glass cards), *Daily Wellness Tips*, and the Midnight Navy footer with the medical disclaimer.

### B. Authentication & Role-Based Middleware (`/login`, `/signup`)
- **Sign In (`/login`)**: Supports Email + Password, optional Phone OTP tab, and **Instant Demo Access** buttons for **Patient**, **Doctor**, and **Admin**.
- **Sign Up (`/signup`)**: Creates Patient (with name, age, gender, blood group, phone, address) or Doctor accounts. Credentials persist across sign-out/sign-in via `POST /api/auth/demo` (`mc_registered_accounts` & `mc_demo_session` cookies) or Supabase Auth when keys are set.
- **Route Protection (`src/middleware.ts`)**: Blocks unauthenticated access to `/patient/*`, `/doctor/*`, and `/admin/*`, redirects users away from portals that don't match their role, and blocks `blocked` accounts from logging in.

### C. Patient Module (`/patient/*`)
1. **Patient Dashboard (`/patient`)**:
   - Personalized greeting, interactive 7-day week date strip, Next Appointment card with `StatusTimeline`, **Interactive Daily Wellness Tracker** (live water intake counter, clickable daily checklist updating readiness %, rotating Care Tips), and Top Ranked Doctors near Hassan.
2. **Nearby Doctors & Clinics (`/patient/discover`)**:
   - Requests browser geolocation and locks default center to **Hassan, Karnataka, India** (`13.0072, 76.0962`).
   - **Google Maps (`MapPanel.tsx`)**: Synced with doctor cards — clicking a clinic pill or card centers Google Maps onto that clinic; clicking *Hassan, Karnataka* returns to the city overview.
   - **Filters & Sorting**: Search bar, specialty chips, distance radius (`1–50 km`), max fee slider, min experience slider, `Online Now` toggle, `4.8★+` toggle, gender, and language. Sort by *Top Ranked (Weighted)*, *Nearest*, *Lowest Fee*, or *Most Experienced*.
   - **Weighted Top Doctors Ranking Algorithm (`src/lib/ranking.ts`)**:
     $$\text{Score} = 0.4(\text{Rating}_{\text{norm}}) + 0.2(\text{Reviews}_{\text{norm}}) + 0.2(\text{Surgeries}_{\text{norm}}) + 0.1(\text{Experience}_{\text{norm}}) + 0.1(\text{Achievements}_{\text{norm}})$$
   - **Distance Calculation**: Exact great-circle distance in km via `haversineKm()`.
   - **Nearby Medical Stores**: Displays pharmacies linked to the selected hospital (with automatic nearest-by-distance fallback).
3. **Doctor Profile (`/patient/doctors/[id]`)**:
   - Displays Verified Mint badge, Online badge, rating, fee, experience, surgeries count, working hours, languages, Education timeline, Achievements, Clinic gallery, clinic map, patient reviews, and nearby medical stores.
4. **Booking Form (`/patient/book/[doctorId]`)**:
   - Choose **In-Clinic Visit** or **Virtual Consult**, enter patient details, symptoms, existing conditions, preferred date, and optional lab report file upload, then proceed straight to payment.
5. **My Appointments (`/patient/appointments`) & Profile (`/patient/profile`)**:
   - Live status tracker (`StatusTimeline`: `Pending` with animated *"Waiting for doctor to confirm"* → `Accepted` → `Scheduled` with confirmed date/time slot → `Completed` / `Rejected` / `Cancelled`).
   - Payment badge (`Paid · UPI`, `Pay in Clinic`, `Payment Pending`), **Pay Now** button, and post-visit **1–5 Star Rating & Review** submission.

### D. Payment Integration (`PaymentCheckoutModal.tsx` & `/api/payments/*`)
- **Dual-Mode Clinical Billing**:
  - **Virtual Consultations**: **Pay On Spot** via Doctor's UPI ID / QR Scanner, Debit/Credit Card, or NetBanking.
  - **In-Clinic Visits**: Choice of **UPI / QR Scanner / Card / NetBanking** now OR **Pay in Clinic** at the reception desk.
- **Per-Doctor Direct UPI & QR Binding**: Dynamically displays the selected doctor's `upiId` (with one-click **Copy UPI**) and uploaded `upiQrUrl` scanner image (or generates a scannable `upi://pay?...` QR matrix automatically). Zero platform convenience fee (`₹0`).
- **Order, Verification & Printable Receipt**: Calls `/api/payments/create-order` and `/api/payments/verify` (supports live Razorpay HMAC-SHA256 verification when keys are configured, or sandbox `TXN_MC_...` receipt generation with zero setup) and includes a **Print Receipt** button.

### E. Doctor Module (`/doctor/*`)
1. **Doctor Command Center (`/doctor`)**:
   - Interactive **Doctor Photo Upload** avatar, KPI summary (*Pending Requests*, *Scheduled Visits*, *Avg Rating*, *Patients Served*, *Consult Earnings*).
   - Tabs for **Incoming Requests**, **Today & Upcoming**, and **Completed History**.
   - **Accept & Pick Slot (`SlotPicker.tsx`)**: Assigns exact date + time slot and notifies the patient immediately; **Reject** captures a decline reason; **Mark Completed** finishes scheduled visits. Shows payment status (`Paid ₹...`, `Pay in Clinic`, `Unpaid`) on every booking and displays the **Patient Review Feed** below.
2. **Registration & Credentials (`/doctor/register`)**:
   - Submit doctor details, medical registration number + certificate upload, UPI ID + QR scanner upload, link an existing clinic or create a new one, and add repeatable Education degrees and Achievements (`pending` until Admin approves).
3. **Analytics (`/doctor/analytics`) & Profile Editor (`/doctor/profile`)**:
   - Practice metrics, review feed, Online/Offline status toggle, fee/hours editing, and UPI ID / QR scanner updates.

### F. Admin Module (`/admin/*`)
1. **Overview & Broadcast (`/admin`)**: Platform KPIs (*Total Doctors*, *Registered Users*, *Clinics*, *Total Bookings*), quick queue links, and **Broadcast Announcement** composer.
2. **Verification Queue (`/admin/verifications`)**: Inspect pending doctor registrations and **Approve** or **Reject** (logged in the audit trail).
3. **User Management & Malpractice Control (`/admin/users`)**: Search/filter patients & doctors, review malpractice complaints, and **Warn**, **Suspend**, **Block**, or **Restore** accounts (suspending/blocking hides doctor listings from discovery).
4. **Directory Operations (`/admin/operations`)**:
   - **Clinics & Hassan Pin Picker (`HassanPinPicker.tsx`)**: Add/remove clinics and click directly on the Hassan, Karnataka map (or pick Hassan neighborhood presets / edit lat & lng) to pin or relocate any clinic.
   - **Medical Stores**: Add/remove pharmacies (auto-selecting newly created clinics).
   - **Add, Link & Remove Doctors + UPI/QR Directory**: Add approved doctors directly to any hospital, edit any doctor's `upiId` and upload their QR scanner image, or remove doctors from the directory.
   - **Review Moderation**: Remove fake or abusive reviews.
5. **Audit Log (`/admin/audit`)**: Immutable trail of admin actions (`APPROVED_DOCTOR`, `ADDED_CLINIC`, `ADDED_DOCTOR`, `USER_WARNED`, etc.) and retained booking records with payment/TXN details.

---

## 5. Database & Seed Data (`supabase/`)

- **`supabase/schema.sql` (14 Tables + RLS)**:
  `users`, `patients`, `clinics`, `doctors`, `qualifications`, `achievements`, `clinic_photos`, `medical_stores`, `appointments`, `reviews`, `complaints`, `notifications`, `admin_audit_logs`, and `payments` — protected by Row-Level Security (`current_user_role()`).
- **`supabase/seed.sql` & `src/data/seed-data.ts`**:
  Pre-populated with **12 verified doctors** across specialties, **5 clinics** around Hassan, Karnataka, **6 medical stores**, sample reviews, and sample appointments.

---

## 6. Mobile & Android App Setup

- **Installable PWA**: Configured in `public/manifest.webmanifest` + `public/sw.js` + `public/icon-192.png` + `public/icon-512.png`. Opening `https://medi-connect-ten-drab.vercel.app/` in Chrome/Edge/Android allows one-tap **Install App**.
- **PWABuilder APK**: Paste `https://medi-connect-ten-drab.vercel.app/` into https://www.pwabuilder.com/ to package a signed Android `.apk`.
- **Native Android Project (`C:\Users\medst\mediconnect-android`)**: Complete Kotlin WebView app (`MainActivity.kt`) pointing to `https://medi-connect-ten-drab.vercel.app/` with geolocation, file upload, back navigation, and native `upi://` app intent launching.

---

## 7. Quick Demo Script for Presenting to Sir / Faculty

1. **Start at `/` (Landing)**: Toggle Light/Dark mode, switch between **Cardiology**, **Neurology**, **Nephrology**, and **Nutrition** in the Specialty Explorer, and click **Get Started >>** to show the 3-step onboarding.
2. **Show Patient Flow (`/login` → Patient)**: Show the Interactive Daily Wellness Tracker on `/patient`, open `/patient/discover` to demonstrate the Hassan Google Map + filters + weighted Top Doctors score + nearby medical stores, then book an appointment on `/patient/book/doc-1` to demonstrate the **UPI QR Scanner / Card / NetBanking / Pay in Clinic** checkout modal.
3. **Show Doctor Flow (`/login` → Doctor)**: Upload/update the doctor avatar, accept the incoming request using `SlotPicker` (`Dec 7 · 10:00 AM`), and show how `/patient/appointments` updates to **Scheduled**.
4. **Show Admin Flow (`/login` → Admin)**: Approve a pending doctor in `/admin/verifications`, pin a new clinic on the Hassan map + link a pharmacy & doctor with UPI/QR in `/admin/operations`, test Warn/Suspend/Block in `/admin/users`, and show the recorded trail in `/admin/audit`.

---

## 8. Likely Viva / Faculty Questions & Answers

- **Q: How does the app work without paid external keys?**  
  *A: It uses a hybrid architecture — if Supabase, Google Maps JS, or Razorpay keys are provided in `.env.local`, it connects to those live APIs; otherwise it seamlessly runs with Hassan seed data, HTTP-only session cookies, localStorage persistence, Google Maps Hassan embed, and sandbox UPI/QR verification.*
- **Q: How are "Top Doctors" ranked?**  
  *A: Using a normalized weighted formula in `src/lib/ranking.ts`: 40% average rating + 20% review count + 20% successful surgeries + 10% experience years + 10% achievements.*
- **Q: How is role security enforced?**  
  *A: `src/middleware.ts` checks the session role before rendering `/patient/*`, `/doctor/*`, or `/admin/*` and redirects unauthorized or blocked users. In Postgres (`supabase/schema.sql`), Row-Level Security ensures patients only see their own bookings and only admins access audit logs and moderation.*
- **Q: How do Virtual and In-Clinic payments differ?**  
  *A: Virtual consultations require on-spot online payment (Doctor's UPI ID/QR, Card, or NetBanking), whereas In-Clinic visits let the patient choose between paying online via the doctor's UPI/QR or paying at the clinic reception.*
