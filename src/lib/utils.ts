import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function inr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(value?: string | Date | null, withTime = false) {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(d);
}

export function initials(name?: string | null) {
  if (!name) return "NSI";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function gradeFrom(pct: number) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "F";
}

export function parseJson<T>(raw?: string | null, fallback?: T): T {
  if (!raw) return (fallback as T) ?? ([] as T);
  try {
    return JSON.parse(raw) as T;
  } catch {
    return (fallback as T) ?? ([] as T);
  }
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function applicationNumber() {
  const y = new Date().getFullYear();
  const n = Math.floor(100000 + Math.random() * 900000);
  return `NSI${y}${n}`;
}

export function receiptNumber() {
  return `RCPT-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
}

export function txnId() {
  return `TXN${Date.now()}${Math.floor(100 + Math.random() * 900)}`;
}

export function certNumber() {
  const y = new Date().getFullYear();
  return `NSI-CERT-${y}-${Math.floor(10000 + Math.random() * 90000)}`;
}

export function studentIdFrom(index: number, year = 2026) {
  return `NSI${year}${String(index).padStart(4, "0")}`;
}

export function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
}

export const CATEGORIES = [
  "Hospital Management",
  "Paramedical Courses",
  "Computer Courses",
  "IT & Digital Skills",
  "Vocational Courses",
  "Healthcare Skills",
  "Professional Development Courses",
] as const;

export const INSTITUTE = {
  name: "Northern Skill Institute Siliguri",
  short: "NSI",
  tagline: "Learn Skills • Build Careers • Shape Your Future",
  subbrand: "Education • Skill Development • Career",
  address: "2nd Floor, Sevoke Road, Near City Centre, Siliguri, Darjeeling, West Bengal 734001",
  city: "Siliguri",
  district: "Darjeeling",
  state: "West Bengal",
  country: "India",
  phone: "+91 353 250 4100",
  whatsapp: "+91 98765 43210",
  whatsappE164: "919876543210",
  email: "admissions@nsisiliguri.edu.in",
  supportEmail: "support@nsisiliguri.edu.in",
  website: "www.nsisiliguri.edu.in",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM",
  socials: {
    facebook: "https://facebook.com/nsisiliguri",
    instagram: "https://instagram.com/nsisiliguri",
    youtube: "https://youtube.com/@nsisiliguri",
    linkedin: "https://linkedin.com/company/nsisiliguri",
  },
};

export function attendancePct(present: number, total: number) {
  if (!total) return 0;
  return Math.round((present / total) * 100);
}
