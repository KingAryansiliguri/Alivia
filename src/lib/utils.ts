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
  tagline: "Your Gateway to Higher Education & Professional Skills",
  subbrand: "Empowering Skills, Building Futures",
  unitOf: "A unit of The Voice of Siliguri & Darjeeling News",
  address: "2/1, Gopa Sarkar Street, Baghajatin Colony, Siliguri, Darjeeling, West Bengal 734003",
  city: "Siliguri",
  district: "Darjeeling",
  state: "West Bengal",
  pincode: "734003",
  country: "India",
  phone: "+91 85091 95848",
  whatsapp: "+91 85091 95848",
  whatsappE164: "918509195848",
  email: "thevoiceofsiliguri@gmail.com",
  supportEmail: "thevoiceofsiliguri@gmail.com",
  website: "sites.google.com/view/www-northernskillinstitute-com/home",
  websiteUrl: "https://sites.google.com/view/www-northernskillinstitute-com/home",
  hours: "Call / WhatsApp for admissions",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61593004019053",
    instagram: "https://www.instagram.com/instituteslg/",
    youtube: "https://www.youtube.com/@Absparamedicalinstitute",
    linkedin: "https://www.facebook.com/profile.php?id=61593004019053",
  },
};

export function attendancePct(present: number, total: number) {
  if (!total) return 0;
  return Math.round((present / total) * 100);
}
