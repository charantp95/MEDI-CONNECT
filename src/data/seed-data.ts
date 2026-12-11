import type { AppointmentStatus } from "@/types/database";

export interface ClinicSeed {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  phone: string;
  rating: number;
  photos: string[];
}

export interface MedicalStoreSeed {
  id: string;
  clinicId: string;
  name: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  distanceKm: number;
}

export interface QualificationSeed {
  degree: string;
  college: string;
  year: number;
}

export interface AchievementSeed {
  title: string;
  year: number;
}

export interface ReviewSeed {
  id: string;
  doctorId: string;
  patientName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface DoctorSeed {
  id: string;
  userId: string;
  clinicId: string;
  fullName: string;
  initials: string;
  photoUrl?: string;
  upiId?: string;
  upiQrUrl?: string;
  specialty: string;
  gender: "Male" | "Female";
  registrationNo: string;
  experienceYears: number;
  surgeriesCount: number;
  consultationFee: number;
  languages: string[];
  workingDays: string[];
  workingHours: string;
  verificationStatus: "approved" | "pending" | "rejected";
  isOnline: boolean;
  avgRating: number;
  reviewCount: number;
  bio: string;
  qualifications: QualificationSeed[];
  achievements: AchievementSeed[];
}

export type PaymentStatus = "unpaid" | "paid" | "pay_at_clinic" | "refunded";
export type PaymentMethod = "upi" | "card" | "netbanking" | "pay_at_clinic";

export interface AppointmentSeed {
  id: string;
  patientId: string;
  doctorId: string;
  clinicId: string;
  patientName: string;
  age: number;
  gender: string;
  symptoms: string;
  existingConditions?: string;
  reportName?: string;
  preferredDate: string;
  scheduledAt?: string;
  visitType: "in_clinic" | "virtual";
  fee: number;
  status: AppointmentStatus;
  paymentStatus?: PaymentStatus;
  paymentMethod?: PaymentMethod;
  transactionId?: string;
  paidAt?: string;
  rejectionReason?: string;
  rated?: boolean;
  createdAt: string;
}

export const HASSAN_CENTER = { lat: 13.0072, lng: 76.0962 };

export const SEED_CLINICS: ClinicSeed[] = [
  {
    id: "clinic-1",
    name: "Hassan Heart & Vascular Institute",
    address: "BM Road, Near Hemavathi Statue, Hassan",
    city: "Hassan",
    lat: 13.0068,
    lng: 76.0996,
    phone: "+91 8172 268100",
    rating: 4.9,
    photos: ["Cardiac Cath Lab", "Outpatient Lounge", "Diagnostic Wing"],
  },
  {
    id: "clinic-2",
    name: "Malnad Neuro & Spine Care",
    address: "Salagame Road, Vidyanagar, Hassan",
    city: "Hassan",
    lat: 13.0145,
    lng: 76.1082,
    phone: "+91 8172 254320",
    rating: 4.8,
    photos: ["Neuro ICU", "MRI & EEG Suite", "Consultation Bay"],
  },
  {
    id: "clinic-3",
    name: "Cauvery Kidney & Multispecialty",
    address: "Race Course Road, KR Puram, Hassan",
    city: "Hassan",
    lat: 13.0012,
    lng: 76.0894,
    phone: "+91 8172 241900",
    rating: 4.8,
    photos: ["Dialysis Unit", "Nephrology Wing"],
  },
  {
    id: "clinic-4",
    name: "Sahyadri Ortho & Joint Center",
    address: "ring Road, Kuvempunagar, Hassan",
    city: "Hassan",
    lat: 12.9968,
    lng: 76.1045,
    phone: "+91 8172 239410",
    rating: 4.7,
    photos: ["Physio Rehab", "Arthroscopy Suite"],
  },
  {
    id: "clinic-5",
    name: "Belur Road Family & Child Clinic",
    address: "Belur Road, Sampige Nagar, Hassan",
    city: "Hassan",
    lat: 13.0182,
    lng: 76.0841,
    phone: "+91 8172 271550",
    rating: 4.9,
    photos: ["Pediatric Play Zone", "Vaccination Room"],
  },
];

export const SEED_MEDICAL_STORES: MedicalStoreSeed[] = [
  {
    id: "med-1",
    clinicId: "clinic-1",
    name: "Janatha Medicos 24x7",
    address: "Opposite Hemavathi Statue, BM Road, Hassan",
    phone: "+91 98451 11223",
    lat: 13.0064,
    lng: 76.0991,
    distanceKm: 0.15,
  },
  {
    id: "med-2",
    clinicId: "clinic-1",
    name: "Apollo Pharmacy BM Road",
    address: "Shop 4, BM Road, Hassan",
    phone: "+91 98451 22334",
    lat: 13.0074,
    lng: 76.1004,
    distanceKm: 0.28,
  },
  {
    id: "med-3",
    clinicId: "clinic-2",
    name: "Malnad Generic Pharmacy",
    address: "Vidyanagar Main, Salagame Road, Hassan",
    phone: "+91 98451 33445",
    lat: 13.014,
    lng: 76.1078,
    distanceKm: 0.12,
  },
  {
    id: "med-4",
    clinicId: "clinic-3",
    name: "Cauvery Care Chemist",
    address: "KR Puram 2nd Cross, Hassan",
    phone: "+91 98451 44556",
    lat: 13.0018,
    lng: 76.0901,
    distanceKm: 0.18,
  },
  {
    id: "med-5",
    clinicId: "clinic-4",
    name: "Sahyadri Surgical & Pharma",
    address: "Kuvempunagar Circle, Hassan",
    phone: "+91 98451 55667",
    lat: 12.9972,
    lng: 76.1039,
    distanceKm: 0.22,
  },
  {
    id: "med-6",
    clinicId: "clinic-5",
    name: "Sampige Wellness Pharmacy",
    address: "Belur Road, Hassan",
    phone: "+91 98451 66778",
    lat: 13.0178,
    lng: 76.0846,
    distanceKm: 0.14,
  },
];

export const SEED_DOCTORS: DoctorSeed[] = [
  {
    id: "doc-1",
    userId: "demo-doctor-01",
    clinicId: "clinic-1",
    fullName: "Dr. Ananya Deshmukh",
    initials: "AD",
    specialty: "Cardiology",
    gender: "Female",
    registrationNo: "KMC-84921",
    experienceYears: 14,
    surgeriesCount: 620,
    consultationFee: 650,
    upiId: "dr.ananya@okicici",
    languages: ["English", "Kannada", "Hindi"],
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    workingHours: "09:30 AM - 05:30 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.9,
    reviewCount: 184,
    bio: "Senior Interventional Cardiologist specializing in preventive cardiology, echocardiography, and complex coronary interventions.",
    qualifications: [
      { degree: "MBBS", college: "Bangalore Medical College", year: 2008 },
      { degree: "MD (General Medicine)", college: "JSS Medical College, Mysuru", year: 2012 },
      { degree: "DM (Cardiology)", college: "Sri Jayadeva Institute, Bengaluru", year: 2016 },
    ],
    achievements: [
      { title: "Best Interventional Cardiologist — Karnataka Chapter", year: 2023 },
      { title: "600+ Successful Angioplasties Milestone", year: 2024 },
    ],
  },
  {
    id: "doc-2",
    userId: "u-doc-2",
    clinicId: "clinic-2",
    fullName: "Dr. Vikramaditya Rao",
    initials: "VR",
    specialty: "Neurology",
    gender: "Male",
    registrationNo: "KMC-77210",
    experienceYears: 12,
    surgeriesCount: 310,
    consultationFee: 700,
    upiId: "dr.vikram@oksbi",
    languages: ["English", "Kannada"],
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    workingHours: "10:00 AM - 06:00 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.8,
    reviewCount: 142,
    bio: "Consultant Neurologist focused on stroke rehabilitation, migraine management, epilepsy, and peripheral neuropathy.",
    qualifications: [
      { degree: "MBBS", college: "KMC Manipal", year: 2010 },
      { degree: "DM (Neurology)", college: "NIMHANS Bengaluru", year: 2015 },
    ],
    achievements: [
      { title: "NIMHANS Gold Medalist in Clinical Neurology", year: 2015 },
      { title: "Rural Stroke Outreach Award", year: 2022 },
    ],
  },
  {
    id: "doc-3",
    userId: "u-doc-3",
    clinicId: "clinic-3",
    fullName: "Dr. Meera Subramanian",
    initials: "MS",
    specialty: "Nephrology",
    gender: "Female",
    registrationNo: "KMC-91043",
    experienceYears: 11,
    surgeriesCount: 240,
    consultationFee: 550,
    languages: ["English", "Kannada", "Tamil"],
    workingDays: ["Mon", "Wed", "Thu", "Fri", "Sat"],
    workingHours: "09:00 AM - 04:30 PM",
    verificationStatus: "approved",
    isOnline: false,
    avgRating: 4.9,
    reviewCount: 118,
    bio: "Nephrologist and dialysis specialist managing chronic kidney disease, hypertension, and renal transplant follow-ups.",
    qualifications: [
      { degree: "MBBS", college: "MMC Mysuru", year: 2011 },
      { degree: "DM (Nephrology)", college: "CMC Vellore", year: 2016 },
    ],
    achievements: [{ title: "Hassan Renal Care Excellence Award", year: 2023 }],
  },
  {
    id: "doc-4",
    userId: "u-doc-4",
    clinicId: "clinic-4",
    fullName: "Dr. Karthik Gowda",
    initials: "KG",
    specialty: "Orthopedics",
    gender: "Male",
    registrationNo: "KMC-66318",
    experienceYears: 15,
    surgeriesCount: 890,
    consultationFee: 500,
    languages: ["English", "Kannada"],
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    workingHours: "09:30 AM - 06:30 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.8,
    reviewCount: 205,
    bio: "Joint replacement and sports injury surgeon with expertise in minimally invasive arthroscopy and trauma care.",
    qualifications: [
      { degree: "MBBS", college: "HIMS Hassan", year: 2007 },
      { degree: "MS (Orthopedics)", college: "St. John's Medical College", year: 2011 },
    ],
    achievements: [
      { title: "850+ Joint & Arthroscopic Surgeries", year: 2024 },
      { title: "Karnataka Ortho Society Fellow", year: 2021 },
    ],
  },
  {
    id: "doc-5",
    userId: "u-doc-5",
    clinicId: "clinic-5",
    fullName: "Dr. Priya Kulkarni",
    initials: "PK",
    specialty: "Pediatrics",
    gender: "Female",
    registrationNo: "KMC-94210",
    experienceYears: 9,
    surgeriesCount: 45,
    consultationFee: 400,
    languages: ["English", "Kannada", "Hindi"],
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    workingHours: "09:00 AM - 05:00 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.9,
    reviewCount: 167,
    bio: "Pediatrician & neonatologist dedicated to immunization, developmental milestones, and pediatric respiratory care.",
    qualifications: [
      { degree: "MBBS", college: "JJM Medical College", year: 2013 },
      { degree: "MD (Pediatrics)", college: "IGICH Bengaluru", year: 2017 },
    ],
    achievements: [{ title: "Community Child Wellness Champion", year: 2023 }],
  },
  {
    id: "doc-6",
    userId: "u-doc-6",
    clinicId: "clinic-2",
    fullName: "Dr.Siddharth Menon",
    initials: "SM",
    specialty: "Neurosurgery",
    gender: "Male",
    registrationNo: "KMC-71204",
    experienceYears: 16,
    surgeriesCount: 740,
    consultationFee: 900,
    languages: ["English", "Kannada", "Malayalam"],
    workingDays: ["Tue", "Thu", "Sat"],
    workingHours: "10:30 AM - 04:00 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.9,
    reviewCount: 96,
    bio: "Micro-neurosurgeon specializing in spine decompression, cranial tumor surgery, and neuro-trauma.",
    qualifications: [
      { degree: "MBBS", college: "Calicut Medical College", year: 2006 },
      { degree: "MCh (Neurosurgery)", college: "SCTIMST Trivandrum", year: 2012 },
    ],
    achievements: [
      { title: "700+ Micro-Neurosurgical Procedures", year: 2024 },
      { title: "National Spine Society Speaker", year: 2022 },
    ],
  },
  {
    id: "doc-7",
    userId: "u-doc-7",
    clinicId: "clinic-5",
    fullName: "Dr. Lakshmi Narasimhan",
    initials: "LN",
    specialty: "Gynecology",
    gender: "Female",
    registrationNo: "KMC-83019",
    experienceYears: 13,
    surgeriesCount: 510,
    consultationFee: 500,
    languages: ["English", "Kannada"],
    workingDays: ["Mon", "Tue", "Wed", "Fri", "Sat"],
    workingHours: "10:00 AM - 05:30 PM",
    verificationStatus: "approved",
    isOnline: false,
    avgRating: 4.7,
    reviewCount: 132,
    bio: "Obstetrician & laparoscopic gynecologist focused on high-risk pregnancies and minimally invasive women's care.",
    qualifications: [
      { degree: "MBBS", college: "Mysore Medical College", year: 2009 },
      { degree: "MS (OBG)", college: "Vani Vilas Hospital, Bengaluru", year: 2013 },
    ],
    achievements: [{ title: "Maternal Safety Excellence Citation", year: 2022 }],
  },
  {
    id: "doc-8",
    userId: "u-doc-8",
    clinicId: "clinic-3",
    fullName: "Dr. Rohan Joshi",
    initials: "RJ",
    specialty: "Dermatology",
    gender: "Male",
    registrationNo: "KMC-98122",
    experienceYears: 7,
    surgeriesCount: 120,
    consultationFee: 450,
    languages: ["English", "Kannada", "Hindi"],
    workingDays: ["Mon", "Tue", "Thu", "Fri", "Sat"],
    workingHours: "11:00 AM - 07:00 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.6,
    reviewCount: 89,
    bio: "Clinical dermatologist treating eczema, psoriasis, acne scarring, and dermoscopy-guided skin evaluations.",
    qualifications: [
      { degree: "MBBS", college: "KIMS Bengaluru", year: 2015 },
      { degree: "MD (Dermatology)", college: "Father Muller Medical College", year: 2019 },
    ],
    achievements: [{ title: "Young Dermatologist Grant", year: 2023 }],
  },
  {
    id: "doc-9",
    userId: "u-doc-9",
    clinicId: "clinic-4",
    fullName: "Dr. Divya Bhat",
    initials: "DB",
    specialty: "ENT",
    gender: "Female",
    registrationNo: "KMC-90211",
    experienceYears: 10,
    surgeriesCount: 380,
    consultationFee: 450,
    languages: ["English", "Kannada"],
    workingDays: ["Mon", "Wed", "Thu", "Fri", "Sat"],
    workingHours: "09:30 AM - 04:30 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.7,
    reviewCount: 74,
    bio: "ENT & endoscopic sinus surgeon treating vertigo, hearing loss, tonsillitis, and allergy-related sinusitis.",
    qualifications: [
      { degree: "MBBS", college: "KMC Mangalore", year: 2012 },
      { degree: "MS (ENT)", college: "JSS Mysuru", year: 2016 },
    ],
    achievements: [{ title: "Endoscopic Sinus Workshop Faculty", year: 2023 }],
  },
  {
    id: "doc-10",
    userId: "u-doc-10",
    clinicId: "clinic-1",
    fullName: "Dr.Harish Kumar S",
    initials: "HK",
    specialty: "General Medicine",
    gender: "Male",
    registrationNo: "KMC-61890",
    experienceYears: 18,
    surgeriesCount: 60,
    consultationFee: 350,
    languages: ["English", "Kannada"],
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    workingHours: "08:30 AM - 05:00 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.8,
    reviewCount: 248,
    bio: "Senior Internal Medicine physician managing diabetes, thyroid disorders, fevers, and preventive health checkups.",
    qualifications: [
      { degree: "MBBS", college: "BMC Bengaluru", year: 2004 },
      { degree: "MD (Internal Medicine)", college: "MMC Mysuru", year: 2008 },
    ],
    achievements: [{ title: "Hassan District Medical Service Honor", year: 2021 }],
  },
  {
    id: "doc-11",
    userId: "u-doc-11",
    clinicId: "clinic-5",
    fullName: "Dr. Nisha Hegde",
    initials: "NH",
    specialty: "Nutrition",
    gender: "Female",
    registrationNo: "IDA-44109",
    experienceYears: 8,
    surgeriesCount: 0,
    consultationFee: 350,
    languages: ["English", "Kannada", "Hindi"],
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    workingHours: "10:00 AM - 06:00 PM",
    verificationStatus: "approved",
    isOnline: true,
    avgRating: 4.8,
    reviewCount: 112,
    bio: "Clinical nutritionist & metabolic coach designing evidence-based plans for diabetes, PCOS, and cardiac recovery.",
    qualifications: [
      { degree: "M.Sc (Clinical Nutrition)", college: "NIMHANS / Mysore Univ", year: 2016 },
    ],
    achievements: [{ title: "Metabolic Wellness Innovator", year: 2024 }],
  },
  {
    id: "doc-12",
    userId: "u-doc-12",
    clinicId: "clinic-1",
    fullName: "Dr. Arvind Prasad",
    initials: "AP",
    specialty: "Cardiology",
    gender: "Male",
    registrationNo: "KMC-88401",
    experienceYears: 11,
    surgeriesCount: 410,
    consultationFee: 600,
    languages: ["English", "Kannada"],
    workingDays: ["Mon", "Wed", "Fri", "Sat"],
    workingHours: "10:00 AM - 06:00 PM",
    verificationStatus: "approved",
    isOnline: false,
    avgRating: 4.7,
    reviewCount: 95,
    bio: "Non-invasive & preventive cardiologist specializing in heart failure clinics, TMT, and lipid management.",
    qualifications: [
      { degree: "MBBS", college: "HIMS Hassan", year: 2011 },
      { degree: "DM (Cardiology)", college: "KMC Manipal", year: 2017 },
    ],
    achievements: [{ title: "Preventive Heart Camp Lead — Hassan", year: 2023 }],
  },
];

export const SEED_REVIEWS: ReviewSeed[] = [
  {
    id: "rev-1",
    doctorId: "doc-1",
    patientName: "Rohan Hegde",
    rating: 5,
    comment: "Explained the ECG and echo findings clearly without rushing. Very reassuring.",
    createdAt: "2026-11-22",
  },
  {
    id: "rev-2",
    doctorId: "doc-1",
    patientName: "Kavitha M",
    rating: 5,
    comment: "Timely appointment at Hassan Heart Institute. Staff and pharmacy nearby were helpful.",
    createdAt: "2026-11-18",
  },
  {
    id: "rev-3",
    doctorId: "doc-2",
    patientName: "Sneha Narayan",
    rating: 5,
    comment: "Migraine plan worked within two weeks. Very thorough neurological exam.",
    createdAt: "2026-11-25",
  },
  {
    id: "rev-4",
    doctorId: "doc-4",
    patientName: "Manjunath R",
    rating: 5,
    comment: "My father's knee replacement recovery was smooth thanks to Dr. Karthik's team.",
    createdAt: "2026-11-15",
  },
];

export const SEED_APPOINTMENTS: AppointmentSeed[] = [
  {
    id: "apt-101",
    patientId: "demo-patient-01",
    doctorId: "doc-1",
    clinicId: "clinic-1",
    patientName: "Aarav Sharma",
    age: 34,
    gender: "Male",
    symptoms: "Mild chest tightness during morning jog and elevated resting heart rate.",
    existingConditions: "Borderline hypertension",
    preferredDate: "2026-12-06",
    scheduledAt: "2026-12-06 10:30 AM",
    visitType: "in_clinic",
    fee: 650,
    status: "scheduled",
    paymentStatus: "paid",
    paymentMethod: "upi",
    transactionId: "TXN_MC_904218",
    paidAt: "2026-12-04T10:18:00Z",
    createdAt: "2026-12-04T10:15:00Z",
  },
  {
    id: "apt-102",
    patientId: "demo-patient-01",
    doctorId: "doc-2",
    clinicId: "clinic-2",
    patientName: "Aarav Sharma",
    age: 34,
    gender: "Male",
    symptoms: "Recurring tension headaches over the past 10 days.",
    preferredDate: "2026-12-08",
    visitType: "virtual",
    fee: 700,
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: "2026-12-04T18:00:00Z",
  },
  {
    id: "apt-103",
    patientId: "demo-patient-01",
    doctorId: "doc-10",
    clinicId: "clinic-1",
    patientName: "Aarav Sharma",
    age: 34,
    gender: "Male",
    symptoms: "Annual preventive blood panel & metabolic review.",
    preferredDate: "2026-11-20",
    scheduledAt: "2026-11-20 09:30 AM",
    visitType: "in_clinic",
    fee: 350,
    status: "completed",
    paymentStatus: "paid",
    paymentMethod: "card",
    transactionId: "TXN_MC_781104",
    paidAt: "2026-11-18T08:35:00Z",
    rated: false,
    createdAt: "2026-11-18T08:30:00Z",
  },
];
