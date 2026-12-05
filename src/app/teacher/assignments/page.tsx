"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function TeacherAssignments() {
  const [data, setData] = useState<any>(null);
  const [form, setForm] = useState({ title: "", courseId: "", dueDate: "", description: "", maxMarks: 50 });
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => {
      setData(d);
      if (d.teacher?.courses?.[0]) setForm((f) => ({ ...f, courseId: d.teacher.courses[0].courseId }));
    });
  }, []);
  async function create() {
    await fetch("/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const d = await fetch("/api/dashboard/teacher").then((r) => r.json());
    setData(d);
  }
  if (!data) return <p>Loading…</p>;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-3xl">Create assignment</h1>
        <div className="nsi-card mt-4 space-y-3 p-5">
          <input className="nsi-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select className="nsi-input" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
            {data.teacher.courses.map((c: any) => <option key={c.courseId} value={c.courseId}>{c.course.name}</option>)}
          </select>
          <input type="date" className="nsi-input" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <textarea className="nsi-input min-h-24" placeholder="Brief" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button onClick={create}>Publish</Button>
        </div>
      </div>
      <div className="space-y-3">
        {data.assignments.map((a: any) => (
          <article key={a.id} className="nsi-card p-4">
            <p className="font-semibold">{a.title}</p>
            <p className="text-xs text-slate-500">{a.course.name} · due {formatDate(a.dueDate)} · {a.submissions.length} submissions</p>
          </article>
        ))}
      </div>
    </div>
  );
}
