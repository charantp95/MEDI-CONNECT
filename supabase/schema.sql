-- MediConnect Supabase / Postgres Schema & Row-Level Security
-- Run this in your Supabase SQL Editor to provision all tables and policies.

create extension if not exists "pgcrypto";

-- 1. Core Users (linked to auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  phone text,
  role text not null check (role in ('patient', 'doctor', 'admin')) default 'patient',
  status text not null check (status in ('active', 'warned', 'suspended', 'blocked')) default 'active',
  created_at timestamptz not null default now()
);

-- 2. Patients
create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references public.users(id) on delete cascade,
  full_name text not null,
  age int check (age > 0 and age < 130),
  gender text check (gender in ('Male', 'Female', 'Other')),
  blood_group text,
  phone text,
  address text,
  created_at timestamptz not null default now()
);

-- 3. Clinics / Hospitals
create table if not exists public.clinics (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  city text not null default 'Hassan',
  lat double precision not null,
  lng double precision not null,
  phone text,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now()
);

-- 4. Doctors
create table if not exists public.doctors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references public.users(id) on delete cascade,
  clinic_id uuid references public.clinics(id) on delete set null,
  full_name text not null,
  photo_url text,
  specialty text not null,
  gender text check (gender in ('Male', 'Female', 'Other')),
  registration_no text not null,
  certificate_url text,
  experience_years int not null default 0,
  surgeries_count int not null default 0,
  consultation_fee numeric(10,2) not null default 500,
  upi_id text,
  upi_qr_url text,
  languages text[] not null default array['English', 'Kannada'],
  working_days text[] not null default array['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  working_hours text not null default '09:30 AM - 05:30 PM',
  verification_status text not null check (verification_status in ('pending', 'approved', 'rejected')) default 'pending',
  is_online boolean not null default true,
  bio text,
  created_at timestamptz not null default now()
);

-- 5. Qualifications
create table if not exists public.qualifications (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  degree text not null,
  college text not null,
  year int not null
);

-- 6. Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  title text not null,
  year int not null,
  photo_url text
);

-- 7. Clinic Photos
create table if not exists public.clinic_photos (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  doctor_id uuid references public.doctors(id) on delete set null,
  photo_url text not null,
  caption text
);

-- 8. Nearby Medical Stores
create table if not exists public.medical_stores (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references public.clinics(id) on delete cascade,
  name text not null,
  address text not null,
  phone text,
  lat double precision not null,
  lng double precision not null,
  distance_km numeric(5,2)
);

-- 9. Appointments
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  clinic_id uuid references public.clinics(id) on delete set null,
  patient_name text not null,
  age int not null,
  gender text not null,
  symptoms text not null,
  existing_conditions text,
  report_url text,
  preferred_date date not null,
  scheduled_at timestamptz,
  visit_type text not null check (visit_type in ('in_clinic', 'virtual')) default 'in_clinic',
  fee numeric(10,2) not null,
  status text not null check (status in ('pending', 'accepted', 'scheduled', 'completed', 'rejected', 'cancelled')) default 'pending',
  rejection_reason text,
  created_at timestamptz not null default now()
);

-- 10. Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid unique not null references public.appointments(id) on delete cascade,
  patient_id uuid not null references public.patients(id) on delete cascade,
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  is_flagged boolean not null default false,
  created_at timestamptz not null default now()
);

-- 11. Complaints / Malpractice Flags
create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.users(id) on delete cascade,
  target_user_id uuid not null references public.users(id) on delete cascade,
  appointment_id uuid references public.appointments(id) on delete set null,
  reason text not null,
  evidence_url text,
  status text not null check (status in ('open', 'reviewing', 'resolved')) default 'open',
  admin_action text,
  created_at timestamptz not null default now()
);

-- 12. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  body text not null,
  type text not null default 'info',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 13. Admin Audit Logs
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references public.users(id) on delete cascade,
  action text not null,
  target_type text not null,
  target_id text not null,
  details jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 14. Payments
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  patient_id uuid not null references public.patients(id) on delete cascade,
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  amount numeric(10,2) not null,
  currency text not null default 'INR',
  method text not null check (method in ('upi', 'card', 'netbanking', 'pay_at_clinic')),
  status text not null check (status in ('unpaid', 'paid', 'pay_at_clinic', 'refunded')) default 'unpaid',
  transaction_id text,
  gateway text not null default 'mediconnect_sandbox',
  created_at timestamptz not null default now()
);

-- Helper function to check role
create or replace function public.current_user_role()
returns text language sql stable security definer as $$
  select role from public.users where id = auth.uid();
$$;

-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.patients enable row level security;
alter table public.clinics enable row level security;
alter table public.doctors enable row level security;
alter table public.qualifications enable row level security;
alter table public.achievements enable row level security;
alter table public.clinic_photos enable row level security;
alter table public.medical_stores enable row level security;
alter table public.appointments enable row level security;
alter table public.reviews enable row level security;
alter table public.complaints enable row level security;
alter table public.notifications enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.payments enable row level security;

-- RLS Policies
create policy "users_self_or_admin" on public.users
  for select using (id = auth.uid() or public.current_user_role() = 'admin');

create policy "users_admin_update" on public.users
  for update using (public.current_user_role() = 'admin');

create policy "patients_own_or_admin" on public.patients
  for all using (user_id = auth.uid() or public.current_user_role() = 'admin');

create policy "clinics_public_read" on public.clinics
  for select using (true);

create policy "clinics_admin_write" on public.clinics
  for all using (public.current_user_role() = 'admin');

create policy "doctors_public_approved_read" on public.doctors
  for select using (
    verification_status = 'approved'
    or user_id = auth.uid()
    or public.current_user_role() = 'admin'
  );

create policy "doctors_self_or_admin_write" on public.doctors
  for all using (user_id = auth.uid() or public.current_user_role() = 'admin');

create policy "qualifications_read" on public.qualifications for select using (true);
create policy "achievements_read" on public.achievements for select using (true);
create policy "clinic_photos_read" on public.clinic_photos for select using (true);
create policy "medical_stores_read" on public.medical_stores for select using (true);

create policy "appointments_participant_or_admin" on public.appointments
  for select using (
    public.current_user_role() = 'admin'
    or patient_id in (select id from public.patients where user_id = auth.uid())
    or doctor_id in (select id from public.doctors where user_id = auth.uid())
  );

create policy "appointments_patient_insert" on public.appointments
  for insert with check (
    patient_id in (select id from public.patients where user_id = auth.uid())
  );

create policy "appointments_doctor_or_admin_update" on public.appointments
  for update using (
    public.current_user_role() = 'admin'
    or doctor_id in (select id from public.doctors where user_id = auth.uid())
    or patient_id in (select id from public.patients where user_id = auth.uid())
  );

create policy "reviews_public_read" on public.reviews for select using (true);
create policy "reviews_patient_insert" on public.reviews
  for insert with check (
    patient_id in (select id from public.patients where user_id = auth.uid())
  );

create policy "complaints_reporter_or_admin" on public.complaints
  for select using (reporter_id = auth.uid() or public.current_user_role() = 'admin');

create policy "complaints_insert" on public.complaints
  for insert with check (reporter_id = auth.uid());

create policy "notifications_own" on public.notifications
  for all using (user_id = auth.uid() or public.current_user_role() = 'admin');

create policy "audit_logs_admin_only" on public.admin_audit_logs
  for all using (public.current_user_role() = 'admin');

create policy "payments_participant_or_admin" on public.payments
  for select using (
    public.current_user_role() = 'admin'
    or patient_id in (select id from public.patients where user_id = auth.uid())
    or doctor_id in (select id from public.doctors where user_id = auth.uid())
  );

create policy "payments_patient_insert" on public.payments
  for insert with check (
    patient_id in (select id from public.patients where user_id = auth.uid())
  );
