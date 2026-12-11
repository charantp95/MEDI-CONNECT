"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { ToastViewport, type ToastMessage } from "@/components/ui/ToastViewport";
import { useRealtimeNotifications } from "@/lib/realtime/useRealtimeNotifications";
import {
  SEED_APPOINTMENTS,
  SEED_CLINICS,
  SEED_DOCTORS,
  SEED_MEDICAL_STORES,
  SEED_REVIEWS,
  type AppointmentSeed,
  type ClinicSeed,
  type DoctorSeed,
  type MedicalStoreSeed,
  type PaymentMethod,
  type PaymentStatus,
  type ReviewSeed,
} from "@/data/seed-data";

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

interface PatientProfile {
  fullName: string;
  age: number;
  gender: string;
  bloodGroup: string;
  phone: string;
  address: string;
  medicalHistory: string[];
}

export interface PlatformUser {
  id: string;
  fullName: string;
  email: string;
  role: "patient" | "doctor" | "admin";
  status: "active" | "warned" | "suspended" | "blocked";
  phone: string;
}

export interface ComplaintItem {
  id: string;
  reporterName: string;
  targetUserId: string;
  targetName: string;
  reason: string;
  status: "open" | "resolved";
  adminAction?: string;
  createdAt: string;
}

export interface AuditLogItem {
  id: string;
  adminName: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}

interface MediConnectContextValue {
  doctors: DoctorSeed[];
  clinics: ClinicSeed[];
  medicalStores: MedicalStoreSeed[];
  appointments: AppointmentSeed[];
  reviews: ReviewSeed[];
  notifications: AppNotification[];
  patientProfile: PatientProfile;
  platformUsers: PlatformUser[];
  complaints: ComplaintItem[];
  auditLogs: AuditLogItem[];
  addAppointment: (
    apt: Omit<AppointmentSeed, "id" | "status" | "createdAt">
  ) => AppointmentSeed;
  updateAppointmentStatus: (
    id: string,
    status: AppointmentSeed["status"],
    scheduledAt?: string,
    rejectionReason?: string
  ) => void;
  recordPayment: (
    appointmentId: string,
    method: PaymentMethod,
    paymentStatus: PaymentStatus,
    transactionId?: string
  ) => void;
  addReview: (review: Omit<ReviewSeed, "id" | "createdAt">, appointmentId: string) => void;
  updatePatientProfile: (profile: Partial<PatientProfile>) => void;
  submitDoctorApplication: (
    doctor: Omit<DoctorSeed, "id" | "userId" | "verificationStatus" | "avgRating" | "reviewCount">,
    newClinic?: Omit<ClinicSeed, "id" | "rating">
  ) => DoctorSeed;
  updateDoctorProfile: (doctorId: string, partial: Partial<DoctorSeed>) => void;
  verifyDoctor: (doctorId: string, status: "approved" | "rejected") => void;
  moderateUser: (
    userId: string,
    status: PlatformUser["status"],
    complaintId?: string
  ) => void;
  removeReview: (reviewId: string) => void;
  addClinic: (clinic: Omit<ClinicSeed, "id" | "rating">) => ClinicSeed;
  updateClinicLocation: (clinicId: string, lat: number, lng: number, address?: string) => void;
  removeClinic: (clinicId: string) => void;
  addMedicalStore: (store: Omit<MedicalStoreSeed, "id">) => void;
  removeMedicalStore: (storeId: string) => void;
  addApprovedDoctor: (
    doctor: Omit<DoctorSeed, "id" | "userId" | "verificationStatus" | "avgRating" | "reviewCount">
  ) => DoctorSeed;
  removeDoctor: (doctorId: string) => void;
  broadcastAnnouncement: (title: string, body: string) => void;
  markAllNotificationsRead: () => void;
  pushNotification: (title: string, body: string, userId?: string) => void;
}

const MediConnectContext = createContext<MediConnectContextValue | undefined>(
  undefined
);

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n-1",
    userId: "demo-patient-01",
    title: "Appointment Scheduled",
    body: "Dr. Ananya Deshmukh confirmed your Cardiology consult for Dec 6 at 10:30 AM.",
    read: false,
    createdAt: "2026-12-04T12:00:00Z",
  },
  {
    id: "n-2",
    userId: "demo-patient-01",
    title: "Rate Your Visit",
    body: "How was your preventive checkup with Dr. Harish Kumar S?",
    read: false,
    createdAt: "2026-11-21T09:00:00Z",
  },
];

const INITIAL_PATIENT_PROFILE: PatientProfile = {
  fullName: "Aarav Sharma",
  age: 34,
  gender: "Male",
  bloodGroup: "O+",
  phone: "+91 98450 77112",
  address: "Kuvempunagar, Hassan, Karnataka",
  medicalHistory: [
    "Borderline hypertension (monitored since 2024)",
    "No known drug allergies",
  ],
};

const INITIAL_USERS: PlatformUser[] = [
  {
    id: "demo-patient-01",
    fullName: "Aarav Sharma",
    email: "patient@mediconnect.in",
    role: "patient",
    status: "active",
    phone: "+91 98450 77112",
  },
  {
    id: "demo-doctor-01",
    fullName: "Dr. Ananya Deshmukh",
    email: "dr.ananya@mediconnect.in",
    role: "doctor",
    status: "active",
    phone: "+91 98451 88990",
  },
  {
    id: "u-doc-8",
    fullName: "Dr. Rohan Joshi",
    email: "rohan.joshi@mediconnect.in",
    role: "doctor",
    status: "active",
    phone: "+91 98452 33110",
  },
  {
    id: "u-pat-02",
    fullName: "Sneha Narayan",
    email: "sneha.n@example.com",
    role: "patient",
    status: "active",
    phone: "+91 99001 44512",
  },
];

const INITIAL_COMPLAINTS: ComplaintItem[] = [
  {
    id: "cmp-1",
    reporterName: "Sneha Narayan",
    targetUserId: "u-doc-8",
    targetName: "Dr. Rohan Joshi",
    reason: "Clinic wait time exceeded 90 minutes without prior reschedule notice.",
    status: "open",
    createdAt: "2026-12-03",
  },
];

const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: "aud-1",
    adminName: "MediConnect Admin",
    action: "APPROVED_DOCTOR",
    target: "Dr. Ananya Deshmukh",
    details: "Verified KMC-84921 & Hassan Heart Institute credentials",
    createdAt: "2026-12-01 11:20 AM",
  },
];

const PENDING_DEMO_DOCTOR: DoctorSeed = {
  id: "doc-pending-1",
  userId: "u-doc-pending-1",
  clinicId: "clinic-2",
  fullName: "Dr. Nandini Murthy",
  initials: "NM",
  specialty: "Gynecology",
  gender: "Female",
  registrationNo: "KMC-99104",
  experienceYears: 6,
  surgeriesCount: 95,
  consultationFee: 500,
  languages: ["English", "Kannada"],
  workingDays: ["Mon", "Tue", "Wed", "Fri", "Sat"],
  workingHours: "10:00 AM - 05:00 PM",
  verificationStatus: "pending",
  isOnline: true,
  avgRating: 5.0,
  reviewCount: 0,
  bio: "Obstetrician & maternal care specialist awaiting credential verification.",
  qualifications: [
    { degree: "MBBS", college: "HIMS Hassan", year: 2016 },
    { degree: "MS (OBG)", college: "BMC Bengaluru", year: 2020 },
  ],
  achievements: [{ title: "Best Resident OBG Paper", year: 2020 }],
};

export function MediConnectProvider({ children }: { children: React.ReactNode }) {
  const [doctors, setDoctors] = useState<DoctorSeed[]>([
    ...SEED_DOCTORS,
    PENDING_DEMO_DOCTOR,
  ]);
  const [clinics, setClinics] = useState<ClinicSeed[]>(SEED_CLINICS);
  const [medicalStores, setMedicalStores] = useState<MedicalStoreSeed[]>(
    SEED_MEDICAL_STORES
  );
  const [appointments, setAppointments] = useState<AppointmentSeed[]>(SEED_APPOINTMENTS);
  const [reviews, setReviews] = useState<ReviewSeed[]>(SEED_REVIEWS);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(
    INITIAL_PATIENT_PROFILE
  );
  const [platformUsers, setPlatformUsers] = useState<PlatformUser[]>(INITIAL_USERS);
  const [complaints, setComplaints] = useState<ComplaintItem[]>(INITIAL_COMPLAINTS);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);

  useEffect(() => {
    try {
      const savedDoctors = window.localStorage.getItem("mc_doctors");
      if (savedDoctors) setDoctors(JSON.parse(savedDoctors));
      const savedClinics = window.localStorage.getItem("mc_clinics");
      if (savedClinics) setClinics(JSON.parse(savedClinics));
      const savedStores = window.localStorage.getItem("mc_medical_stores");
      if (savedStores) setMedicalStores(JSON.parse(savedStores));
      const savedApts = window.localStorage.getItem("mc_appointments");
      if (savedApts) setAppointments(JSON.parse(savedApts));
      const savedRevs = window.localStorage.getItem("mc_reviews");
      if (savedRevs) setReviews(JSON.parse(savedRevs));
      const savedProf = window.localStorage.getItem("mc_patient_profile");
      if (savedProf) setPatientProfile(JSON.parse(savedProf));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistApts = (next: AppointmentSeed[]) => {
    setAppointments(next);
    try {
      window.localStorage.setItem("mc_appointments", JSON.stringify(next));
    } catch {}
  };

  const pushNotification = useCallback(
    (title: string, body: string, userId = "demo-patient-01") => {
      const id = `n-${Date.now()}`;
      const item: AppNotification = {
        id,
        userId,
        title,
        body,
        read: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [item, ...prev]);
      setToasts((prev) => [...prev, { id, title, body }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  useRealtimeNotifications(
    useCallback(
      (title, body) => {
        pushNotification(title, body);
      },
      [pushNotification]
    )
  );

  const addAppointment: MediConnectContextValue["addAppointment"] = (apt) => {
    const created: AppointmentSeed = {
      ...apt,
      id: `apt-${Date.now()}`,
      status: "pending",
      paymentStatus: apt.paymentStatus ?? "unpaid",
      createdAt: new Date().toISOString(),
    };
    persistApts([created, ...appointments]);
    pushNotification(
      "Booking Request Sent",
      `Your request for ${apt.preferredDate} is awaiting doctor confirmation.`
    );
    return created;
  };

  const recordPayment: MediConnectContextValue["recordPayment"] = (
    appointmentId,
    method,
    paymentStatus,
    transactionId
  ) => {
    const paidAt = paymentStatus === "paid" ? new Date().toISOString() : undefined;
    const next = appointments.map((a) =>
      a.id === appointmentId
        ? {
            ...a,
            paymentStatus,
            paymentMethod: method,
            transactionId: transactionId ?? a.transactionId,
            paidAt: paidAt ?? a.paidAt,
          }
        : a
    );
    persistApts(next);
    pushNotification(
      paymentStatus === "paid" ? "Payment Successful" : "Pay at Clinic Selected",
      paymentStatus === "paid"
        ? `Receipt ${transactionId || ""} confirmed via ${method.toUpperCase()}.`
        : "You can pay the consultation fee at the clinic reception."
    );
  };

  const updateAppointmentStatus: MediConnectContextValue["updateAppointmentStatus"] = (
    id,
    status,
    scheduledAt,
    rejectionReason
  ) => {
    const next = appointments.map((a) =>
      a.id === id
        ? {
            ...a,
            status,
            scheduledAt: scheduledAt ?? a.scheduledAt,
            rejectionReason: rejectionReason ?? a.rejectionReason,
          }
        : a
    );
    persistApts(next);
    pushNotification(
      `Appointment ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      scheduledAt
        ? `Confirmed for ${scheduledAt}.`
        : `Appointment status updated to ${status}.`
    );
  };

  const addReview: MediConnectContextValue["addReview"] = (rev, appointmentId) => {
    const created: ReviewSeed = {
      ...rev,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const nextRevs = [created, ...reviews];
    setReviews(nextRevs);
    try {
      window.localStorage.setItem("mc_reviews", JSON.stringify(nextRevs));
    } catch {}

    persistApts(
      appointments.map((a) => (a.id === appointmentId ? { ...a, rated: true } : a))
    );
  };

  const updatePatientProfile = (partial: Partial<PatientProfile>) => {
    const next = { ...patientProfile, ...partial };
    setPatientProfile(next);
    try {
      window.localStorage.setItem("mc_patient_profile", JSON.stringify(next));
    } catch {}
  };

  const submitDoctorApplication: MediConnectContextValue["submitDoctorApplication"] = (
    doctorInput,
    newClinic
  ) => {
    let clinicId = doctorInput.clinicId;
    if (newClinic) {
      const createdClinic: ClinicSeed = {
        ...newClinic,
        id: `clinic-${Date.now()}`,
        rating: 4.8,
      };
      setClinics((prev) => [createdClinic, ...prev]);
      clinicId = createdClinic.id;
    }

    const createdDoc: DoctorSeed = {
      ...doctorInput,
      clinicId,
      id: `doc-${Date.now()}`,
      userId: `u-doc-${Date.now()}`,
      verificationStatus: "pending",
      avgRating: 5.0,
      reviewCount: 0,
    };
    setDoctors((prev) => [createdDoc, ...prev]);
    pushNotification(
      "Doctor Application Submitted",
      `${createdDoc.fullName} is now in the Admin verification queue.`
    );
    return createdDoc;
  };

  const updateDoctorProfile: MediConnectContextValue["updateDoctorProfile"] = (
    doctorId,
    partial
  ) => {
    setDoctors((prev) => {
      const next = prev.map((d) => (d.id === doctorId ? { ...d, ...partial } : d));
      try {
        window.localStorage.setItem("mc_doctors", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const logAudit = (action: string, target: string, details: string) => {
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        adminName: "MediConnect Admin",
        action,
        target,
        details,
        createdAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
  };

  const verifyDoctor = (doctorId: string, status: "approved" | "rejected") => {
    const targetDoc = doctors.find((d) => d.id === doctorId);
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === doctorId ? { ...d, verificationStatus: status } : d
      )
    );
    if (targetDoc) {
      logAudit(
        status === "approved" ? "APPROVED_DOCTOR" : "REJECTED_DOCTOR",
        targetDoc.fullName,
        `Registration ${targetDoc.registrationNo} marked ${status}`
      );
      pushNotification(
        `Verification ${status}`,
        `${targetDoc.fullName} is now ${status}.`
      );
    }
  };

  const moderateUser = (
    userId: string,
    status: PlatformUser["status"],
    complaintId?: string
  ) => {
    const targetUser = platformUsers.find((u) => u.id === userId);
    setPlatformUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status } : u))
    );
    // If blocked/suspended doctor, hide their listing from discovery
    if (status === "blocked" || status === "suspended") {
      setDoctors((prev) =>
        prev.map((d) =>
          d.userId === userId ? { ...d, verificationStatus: "rejected" } : d
        )
      );
    }
    if (complaintId) {
      setComplaints((prev) =>
        prev.map((c) =>
          c.id === complaintId
            ? { ...c, status: "resolved", adminAction: `User ${status}` }
            : c
        )
      );
    }
    logAudit(
      `USER_${status.toUpperCase()}`,
      targetUser?.fullName || userId,
      `Account status changed to ${status}`
    );
  };

  const removeReview = (reviewId: string) => {
    const rev = reviews.find((r) => r.id === reviewId);
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    logAudit("REMOVED_REVIEW", rev?.patientName || reviewId, "Moderation removal");
  };

  const addClinic = (clinic: Omit<ClinicSeed, "id" | "rating">): ClinicSeed => {
    const created: ClinicSeed = {
      ...clinic,
      id: `clinic-${Date.now()}`,
      rating: 4.8,
    };
    setClinics((prev) => {
      const next = [created, ...prev];
      try {
        window.localStorage.setItem("mc_clinics", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("ADDED_CLINIC", clinic.name, clinic.address);
    pushNotification("Clinic Added", `${clinic.name} is now live in the directory.`);
    return created;
  };

  const updateClinicLocation = (
    clinicId: string,
    lat: number,
    lng: number,
    address?: string
  ) => {
    setClinics((prev) => {
      const next = prev.map((c) =>
        c.id === clinicId
          ? { ...c, lat, lng, address: address?.trim() || c.address }
          : c
      );
      try {
        window.localStorage.setItem("mc_clinics", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("UPDATED_CLINIC_LOCATION", clinicId, `${lat.toFixed(4)}, ${lng.toFixed(4)}`);
  };

  const removeClinic = (clinicId: string) => {
    const c = clinics.find((item) => item.id === clinicId);
    setClinics((prev) => {
      const next = prev.filter((item) => item.id !== clinicId);
      try {
        window.localStorage.setItem("mc_clinics", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("REMOVED_CLINIC", c?.name || clinicId, "Clinic deleted by admin");
  };

  const addMedicalStore = (store: Omit<MedicalStoreSeed, "id">) => {
    setMedicalStores((prev) => {
      const next = [{ ...store, id: `med-${Date.now()}` }, ...prev];
      try {
        window.localStorage.setItem("mc_medical_stores", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("ADDED_MEDICAL_STORE", store.name, store.address);
    pushNotification("Medical Store Added", `${store.name} added to clinic directory.`);
  };

  const removeMedicalStore = (storeId: string) => {
    const s = medicalStores.find((item) => item.id === storeId);
    setMedicalStores((prev) => {
      const next = prev.filter((item) => item.id !== storeId);
      try {
        window.localStorage.setItem("mc_medical_stores", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("REMOVED_MEDICAL_STORE", s?.name || storeId, "Store removed by admin");
  };

  const addApprovedDoctor: MediConnectContextValue["addApprovedDoctor"] = (
    doctorInput
  ) => {
    const created: DoctorSeed = {
      ...doctorInput,
      id: `doc-${Date.now()}`,
      userId: `u-doc-${Date.now()}`,
      verificationStatus: "approved",
      avgRating: 4.9,
      reviewCount: 1,
    };
    setDoctors((prev) => {
      const next = [created, ...prev];
      try {
        window.localStorage.setItem("mc_doctors", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("ADDED_DOCTOR", created.fullName, `${created.specialty} at ${created.clinicId}`);
    pushNotification("Doctor Added", `${created.fullName} (${created.specialty}) is now live.`);
    return created;
  };

  const removeDoctor = (doctorId: string) => {
    const doc = doctors.find((d) => d.id === doctorId);
    setDoctors((prev) => {
      const next = prev.filter((d) => d.id !== doctorId);
      try {
        window.localStorage.setItem("mc_doctors", JSON.stringify(next));
      } catch {}
      return next;
    });
    logAudit("REMOVED_DOCTOR", doc?.fullName || doctorId, "Doctor removed by admin");
    pushNotification("Doctor Removed", `${doc?.fullName || "Doctor"} removed from directory.`);
  };

  const broadcastAnnouncement = (title: string, body: string) => {
    pushNotification(`Announcement: ${title}`, body);
    logAudit("BROADCAST_ANNOUNCEMENT", "All Users", title);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <MediConnectContext.Provider
      value={{
        doctors,
        clinics,
        medicalStores,
        appointments,
        reviews,
        notifications,
        patientProfile,
        platformUsers,
        complaints,
        auditLogs,
        addAppointment,
        updateAppointmentStatus,
        recordPayment,
        addReview,
        updatePatientProfile,
        submitDoctorApplication,
        updateDoctorProfile,
        verifyDoctor,
        moderateUser,
        removeReview,
        addClinic,
        updateClinicLocation,
        removeClinic,
        addMedicalStore,
        removeMedicalStore,
        addApprovedDoctor,
        removeDoctor,
        broadcastAnnouncement,
        markAllNotificationsRead,
        pushNotification,
      }}
    >
      {children}
      <ToastViewport
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </MediConnectContext.Provider>
  );
}

export function useMediConnect() {
  const ctx = useContext(MediConnectContext);
  if (!ctx) {
    throw new Error("useMediConnect must be used inside MediConnectProvider");
  }
  return ctx;
}
