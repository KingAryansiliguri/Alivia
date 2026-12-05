"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function TeacherTimetable() {
  const [data, setData] = useState<any>(null);
  const [form, setForm] = useState({ title: "", courseId: "", date: "", startTime: "10:00", endTime: "11:30", mode: "OFFLINE", room: "LH-2" });
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => {
      setData(d);
      if (d.teacher?.courses?.[0]) setForm((f) => ({ ...f, courseId: d.teacher.courses[0].courseId }));
    });
  }, []);
  async function create() {
    await fetch("/api/classes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setData(await fetch("/api/dashboard/teacher").then((r) => r.json()));
  }
  if (!data) return <p>Loading…</p>;
  return (
    <div>
      <h1 className="font-display text-3xl">Timetable</h1>
      <div className="nsi-card mt-4 grid gap-3 p-5 md:grid-cols-2">
        <input className="nsi-input" placeholder="Session title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="nsi-input" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
          {data.teacher.courses.map((c: any) => <option key={c.courseId} value={c.courseId}>{c.course.name}</option>)}
        </select>
        <input type="date" className="nsi-input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <select className="nsi-input" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
          <option>OFFLINE</option><option>ONLINE</option><option>HYBRID</option>
        </select>
        <Button onClick={create}>Schedule class</Button>
      </div>
      <div className="mt-4 space-y-2">
        {data.sessions.map((s: any) => (
          <div key={s.id} className="nsi-card p-3 text-sm">
            <b>{s.title}</b> · {formatDate(s.date)} · {s.startTime} · {s.mode}
          </div>
        ))}
      </div>
    </div>
  );
}
