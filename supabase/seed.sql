-- MediConnect Seed Data (Hassan, Karnataka)
-- Run after supabase/schema.sql

insert into public.clinics (id, name, address, city, lat, lng, phone) values
  ('11111111-1111-1111-1111-111111111101', 'Hassan Heart & Vascular Institute', 'BM Road, Near Hemavathi Statue, Hassan', 'Hassan', 13.0068, 76.0996, '+91 8172 268100'),
  ('11111111-1111-1111-1111-111111111102', 'Malnad Neuro & Spine Care', 'Salagame Road, Vidyanagar, Hassan', 'Hassan', 13.0145, 76.1082, '+91 8172 254320'),
  ('11111111-1111-1111-1111-111111111103', 'Cauvery Kidney & Multispecialty', 'Race Course Road, KR Puram, Hassan', 'Hassan', 13.0012, 76.0894, '+91 8172 241900'),
  ('11111111-1111-1111-1111-111111111104', 'Sahyadri Ortho & Joint Center', 'Ring Road, Kuvempunagar, Hassan', 'Hassan', 12.9968, 76.1045, '+91 8172 239410'),
  ('11111111-1111-1111-1111-111111111105', 'Belur Road Family & Child Clinic', 'Belur Road, Sampige Nagar, Hassan', 'Hassan', 13.0182, 76.0841, '+91 8172 271550')
on conflict (id) do nothing;

insert into public.medical_stores (clinic_id, name, address, phone, lat, lng, distance_km) values
  ('11111111-1111-1111-1111-111111111101', 'Janatha Medicos 24x7', 'Opposite Hemavathi Statue, BM Road, Hassan', '+91 98451 11223', 13.0064, 76.0991, 0.15),
  ('11111111-1111-1111-1111-111111111101', 'Apollo Pharmacy BM Road', 'Shop 4, BM Road, Hassan', '+91 98451 22334', 13.0074, 76.1004, 0.28),
  ('11111111-1111-1111-1111-111111111102', 'Malnad Generic Pharmacy', 'Vidyanagar Main, Salagame Road, Hassan', '+91 98451 33445', 13.0140, 76.1078, 0.12),
  ('11111111-1111-1111-1111-111111111103', 'Cauvery Care Chemist', 'KR Puram 2nd Cross, Hassan', '+91 98451 44556', 13.0018, 76.0901, 0.18),
  ('11111111-1111-1111-1111-111111111104', 'Sahyadri Surgical & Pharma', 'Kuvempunagar Circle, Hassan', '+91 98451 55667', 12.9972, 76.1039, 0.22),
  ('11111111-1111-1111-1111-111111111105', 'Sampige Wellness Pharmacy', 'Belur Road, Hassan', '+91 98451 66778', 13.0178, 76.0846, 0.14);
