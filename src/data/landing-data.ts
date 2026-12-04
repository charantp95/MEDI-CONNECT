export interface LandingDoctor {
  id: string;
  name: string;
  specialty: string;
  clinic: string;
  city: string;
  rating: number;
  reviews: number;
  fee: number;
  experienceYears: number;
  surgeriesCount: number;
  online: boolean;
  verified: boolean;
  initials: string;
}

export const TOP_DOCTORS: LandingDoctor[] = [
  {
    id: "doc-1",
    name: "Dr. Ananya Deshmukh",
    specialty: "Cardiology",
    clinic: "Hassan Heart & Vascular Institute",
    city: "Hassan, KA",
    rating: 4.9,
    reviews: 184,
    fee: 650,
    experienceYears: 14,
    surgeriesCount: 620,
    online: true,
    verified: true,
    initials: "AD",
  },
  {
    id: "doc-2",
    name: "Dr. Vikramaditya Rao",
    specialty: "Neurology",
    clinic: "Malnad Neuro Care Center",
    city: "Hassan, KA",
    rating: 4.8,
    reviews: 142,
    fee: 700,
    experienceYears: 12,
    surgeriesCount: 310,
    online: true,
    verified: true,
    initials: "VR",
  },
  {
    id: "doc-3",
    name: "Dr. Meera Subramanian",
    specialty: "Nephrology",
    clinic: "Cauvery Kidney & Dialysis Clinic",
    city: "Hassan, KA",
    rating: 4.9,
    reviews: 118,
    fee: 550,
    experienceYears: 11,
    surgeriesCount: 240,
    online: false,
    verified: true,
    initials: "MS",
  },
  {
    id: "doc-4",
    name: "Dr. Karthik Gowda",
    specialty: "Orthopedics",
    clinic: "Sahyadri Ortho & Joint Clinic",
    city: "Hassan, KA",
    rating: 4.8,
    reviews: 205,
    fee: 500,
    experienceYears: 15,
    surgeriesCount: 890,
    online: true,
    verified: true,
    initials: "KG",
  },
  {
    id: "doc-5",
    name: "Dr. Priya Kulkarni",
    specialty: "Pediatrics",
    clinic: "Belur Road Child Care",
    city: "Hassan, KA",
    rating: 4.9,
    reviews: 167,
    fee: 400,
    experienceYears: 9,
    surgeriesCount: 45,
    online: true,
    verified: true,
    initials: "PK",
  },
];

export const SPECIALTIES_GRID = [
  { name: "Cardiology", doctors: 14, desc: "Heart & vascular specialists" },
  { name: "Neurology", doctors: 9, desc: "Brain, spine & nerve care" },
  { name: "Nephrology", doctors: 7, desc: "Kidney & metabolic health" },
  { name: "Neurosurgery", doctors: 5, desc: "Precision cranial & spine care" },
  { name: "Orthopedics", doctors: 12, desc: "Joints, sports & trauma" },
  { name: "Pediatrics", doctors: 16, desc: "Child & adolescent wellness" },
  { name: "Gynecology", doctors: 11, desc: "Women's & maternal health" },
  { name: "Nutrition", doctors: 8, desc: "Clinical diet & lifestyle" },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    patient: "Rohan Hegde",
    city: "Hassan",
    quote:
      "Booked a cardiology consult at Hassan Heart Institute in under two minutes. The live slot confirmation and clinic map saved us an entire morning.",
    doctor: "Dr. Ananya Deshmukh",
  },
  {
    id: "t2",
    patient: "Sneha Narayan",
    city: "Arsikere",
    quote:
      "Being able to check verified credentials, consultation fees, and nearby pharmacies before leaving home made my mother's neurology visit stress-free.",
    doctor: "Dr. Vikramaditya Rao",
  },
  {
    id: "t3",
    patient: "Arjun Shetty",
    city: "Channarayapatna",
    quote:
      "The real-time appointment tracker kept us updated from Pending to Scheduled, and the virtual follow-up option was super smooth.",
    doctor: "Dr. Meera Subramanian",
  },
];

export const WELLNESS_TIPS = [
  {
    id: "w1",
    tag: "Heart Health",
    title: "30 Minutes of Brisk Walking Lowers Resting Heart Rate",
    summary:
      "Consistent moderate aerobic movement improves vascular elasticity and keeps resting BPM in the optimal 60–75 range.",
    readTime: "3 min read",
  },
  {
    id: "w2",
    tag: "Neuro & Sleep",
    title: "Consistent Sleep Windows Boost Neural Recovery",
    summary:
      "Going to bed within the same 30-minute window nightly supports glymphatic clearance and sharper daytime focus.",
    readTime: "4 min read",
  },
  {
    id: "w3",
    tag: "Hydration",
    title: "Balanced Electrolytes Support Kidney Filtration",
    summary:
      "Pair steady water intake with potassium-rich whole foods to keep renal filtration and blood pressure balanced.",
    readTime: "2 min read",
  },
];
