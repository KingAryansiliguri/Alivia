"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { inr } from "@/lib/utils";

type Course = { id: string; name: string; slug: string; fees: number; eligibility?: string; duration: string; category: string };

const STEPS = ["Course", "Personal", "Education", "Documents", "Review"];

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="nsi-container py-16">Loading form…</div>}>
      <ApplyInner />
    </Suspense>
  );
}

function ApplyInner() {
  const pre = useSearchParams().get("course") || "";
  const [step, setStep] = useState(0);
  const [courses, setCourses] = useState<Course[]>([]);
  const [done, setDone] = useState<{ applicationNo: string } | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    courseId: "",
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "Female",
    address: "",
    city: "Siliguri",
    state: "West Bengal",
    pincode: "734001",
    parentName: "",
    parentPhone: "",
    qualification: "",
    lastInstitution: "",
    yearOfPassing: "2024",
    percentage: "",
    photoUrl: "",
    signatureUrl: "",
    documents: { marksheet: "", aadhaar: "" },
  });

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((d) => {
        setCourses(d.courses || []);
        if (pre) {
          const found = (d.courses || []).find((c: Course) => c.slug === pre);
          if (found) setForm((f) => ({ ...f, courseId: found.id }));
        }
      });
  }, [pre]);

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function upload(file: File, field: "photoUrl" | "signatureUrl" | "marksheet" | "aadhaar") {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) {
      if (field === "marksheet" || field === "aadhaar") {
        setForm((f) => ({ ...f, documents: { ...f.documents, [field]: data.url } }));
      } else set(field, data.url);
    }
  }

  async function submit() {
    setError("");
    const res = await fetch("/api/admissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, documents: JSON.stringify(form.documents) }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not submit");
      return;
    }
    setDone({ applicationNo: data.admission.applicationNo });
  }

  const selected = courses.find((c) => c.id === form.courseId);

  if (done) {
    return (
      <PublicShell>
        <div className="nsi-container max-w-lg py-16">
          <div className="nsi-card p-8 text-center">
            <p className="nsi-kicker">Application received</p>
            <h1 className="mt-2 font-display text-3xl">Thank you</h1>
            <p className="mt-3 text-slate-500">Your application number is</p>
            <p className="mt-2 font-display text-3xl text-nsi-blue">{done.applicationNo}</p>
            <p className="mt-3 text-sm text-slate-500">Save this number. Use it to track status and complete fee payment after approval.</p>
            <div className="mt-6 flex justify-center gap-2">
              <Button href={`/admission/track?no=${done.applicationNo}`}>Track application</Button>
              <Button href="/courses" variant="outline">Browse courses</Button>
            </div>
          </div>
        </div>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <div className="nsi-container max-w-3xl py-10">
        <p className="nsi-kicker">Online admission</p>
        <h1 className="nsi-title mt-1">Application form</h1>
        <div className="mt-6 flex gap-2 overflow-x-auto">
          {STEPS.map((s, i) => (
            <button
              key={s}
              onClick={() => setStep(i)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${i === step ? "bg-nsi-navy text-white" : "bg-nsi-ice text-nsi-blue"}`}
            >
              {i + 1}. {s}
            </button>
          ))}
        </div>
        <div className="nsi-card mt-6 p-6">
          {step === 0 && (
            <div className="space-y-3">
              <label className="nsi-label">Select course</label>
              <select className="nsi-input" value={form.courseId} onChange={(e) => set("courseId", e.target.value)}>
                <option value="">Choose a programme</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} — {inr(c.fees)}
                  </option>
                ))}
              </select>
              {selected ? (
                <div className="rounded-2xl bg-nsi-cream p-4 text-sm dark:bg-white/5">
                  <p className="font-semibold">{selected.name}</p>
                  <p>Duration {selected.duration} · {selected.eligibility}</p>
                </div>
              ) : null}
            </div>
          )}
          {step === 1 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["fullName", "Full name"],
                ["email", "Email"],
                ["phone", "Mobile"],
                ["dob", "Date of birth"],
                ["parentName", "Parent / guardian"],
                ["parentPhone", "Parent mobile"],
                ["address", "Address"],
                ["city", "City"],
                ["state", "State"],
                ["pincode", "PIN"],
              ].map(([k, label]) => (
                <div key={k} className={k === "address" ? "sm:col-span-2" : ""}>
                  <label className="nsi-label">{label}</label>
                  <input
                    type={k === "dob" ? "date" : k === "email" ? "email" : "text"}
                    className="nsi-input"
                    value={form[k as keyof typeof form] as string}
                    onChange={(e) => set(k as keyof typeof form, e.target.value as never)}
                  />
                </div>
              ))}
              <div>
                <label className="nsi-label">Gender</label>
                <select className="nsi-input" value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="nsi-label">Highest qualification</label>
                <input className="nsi-input" value={form.qualification} onChange={(e) => set("qualification", e.target.value)} placeholder="HS / 10+2 / Graduate" />
              </div>
              <div>
                <label className="nsi-label">Last institution</label>
                <input className="nsi-input" value={form.lastInstitution} onChange={(e) => set("lastInstitution", e.target.value)} />
              </div>
              <div>
                <label className="nsi-label">Year of passing</label>
                <input className="nsi-input" value={form.yearOfPassing} onChange={(e) => set("yearOfPassing", e.target.value)} />
              </div>
              <div>
                <label className="nsi-label">Percentage / CGPA</label>
                <input className="nsi-input" value={form.percentage} onChange={(e) => set("percentage", e.target.value)} />
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Photograph", "photoUrl"],
                ["Signature", "signatureUrl"],
                ["Marksheet", "marksheet"],
                ["Aadhaar / ID", "aadhaar"],
              ].map(([label, field]) => (
                <div key={field}>
                  <label className="nsi-label">{label}</label>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="nsi-input"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) upload(f, field as "photoUrl");
                    }}
                  />
                </div>
              ))}
            </div>
          )}
          {step === 4 && (
            <div className="space-y-2 text-sm">
              <p><b>Course:</b> {selected?.name || "—"}</p>
              <p><b>Name:</b> {form.fullName}</p>
              <p><b>Contact:</b> {form.email} · {form.phone}</p>
              <p><b>Qualification:</b> {form.qualification} ({form.percentage}%)</p>
              <p className="text-slate-500">I confirm that the information is true and I agree to NSI admission rules and fee policy.</p>
              {error ? <p className="text-rose-600">{error}</p> : null}
            </div>
          )}
          <div className="mt-6 flex justify-between">
            <Button type="button" variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
            {step < 4 ? (
              <Button type="button" onClick={() => setStep((s) => s + 1)} disabled={step === 0 && !form.courseId}>
                Continue
              </Button>
            ) : (
              <Button type="button" onClick={submit}>Submit application</Button>
            )}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
