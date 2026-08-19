"use client";

import { useState } from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { INSTITUTE } from "@/lib/utils";

export default function EnquiryPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "", message: "" });
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not send");
      return;
    }
    setOk(true);
  }

  return (
    <PublicShell>
      <div className="nsi-container grid gap-8 py-12 lg:grid-cols-2">
        <div>
          <p className="nsi-kicker">Admissions desk</p>
          <h1 className="nsi-title mt-1">Talk to a counsellor</h1>
          <p className="mt-3 text-slate-500">
            Tell us what you want to study. Riya Sharma and the admissions team reply on phone and WhatsApp during {INSTITUTE.hours}.
          </p>
          <div className="nsi-card mt-6 space-y-2 p-5 text-sm">
            <p><b>WhatsApp</b> {INSTITUTE.whatsapp}</p>
            <p><b>Phone</b> {INSTITUTE.phone}</p>
            <p><b>Email</b> {INSTITUTE.email}</p>
            <p><b>Campus</b> {INSTITUTE.address}</p>
          </div>
        </div>
        <div className="nsi-card p-6">
          {ok ? (
            <div>
              <h2 className="font-display text-2xl">Received</h2>
              <p className="mt-2 text-slate-500">A counsellor will contact you shortly. You can also message us on WhatsApp.</p>
              <Button href={`https://wa.me/${INSTITUTE.whatsappE164}`} className="mt-4">Open WhatsApp</Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <input className="nsi-input" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <input className="nsi-input" placeholder="Mobile" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              <input className="nsi-input" placeholder="Email (optional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input className="nsi-input" placeholder="Course of interest" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} />
              <textarea className="nsi-input min-h-28" placeholder="Your question" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              {error ? <p className="text-sm text-rose-600">{error}</p> : null}
              <Button type="submit" className="w-full">Send enquiry</Button>
            </form>
          )}
        </div>
      </div>
    </PublicShell>
  );
}
