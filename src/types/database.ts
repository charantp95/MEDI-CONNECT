export type UserRole = "patient" | "doctor" | "admin";
export type UserStatus = "active" | "warned" | "suspended" | "blocked";
export type VerificationStatus = "pending" | "approved" | "rejected";
export type AppointmentStatus =
  | "pending"
  | "accepted"
  | "scheduled"
  | "completed"
  | "rejected"
  | "cancelled";

export interface AppSession {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
  status: UserStatus;
  mode: "supabase" | "demo";
}
