"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CATEGORIES, inr } from "@/lib/utils";

export default function AdminCourses() {
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    category: CATEGORIES[0],
    duration: "6 months",
    durationMonths: 6,
    fees: 15000,
    eligibility: "10+2",
    type: "HYBRID",
    shortDescription: "",
    certification: "NSI Certificate",
  });
  async function load() {
    setRows((await fetch("/api/courses").then((r) => r.json())).courses || []);
  }
  useEffect(() => { load(); }, []);
  async function create() {
    await fetch("/api/courses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    load();
  }
  async function archive(id: string) {
    await fetch(`/api/courses/${id}`, { method: "DELETE" });
    load();
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        <h1 className="font-display text-3xl">Courses</h1>
        <div className="mt-4 space-y-2">
          {rows.map((c) => (
            <div key={c.id} className="nsi-card flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-xs text-slate-500">{c.category} · {c.duration} · {inr(c.fees)}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => archive(c.id)}>Archive</Button>
            </div>
          ))}
        </div>
      </div>
      <form className="nsi-card space-y-3 p-5" onSubmit={(e) => { e.preventDefault(); create(); }}>
        <h2 className="font-display text-xl">Add course</h2>
        <input className="nsi-input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <select className="nsi-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input className="nsi-input" placeholder="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
        <input type="number" className="nsi-input" placeholder="Fees" value={form.fees} onChange={(e) => setForm({ ...form, fees: Number(e.target.value) })} />
        <input className="nsi-input" placeholder="Eligibility" value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} />
        <textarea className="nsi-input min-h-20" placeholder="Short description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
        <Button type="submit">Create course</Button>
      </form>
    </div>
  );
}
