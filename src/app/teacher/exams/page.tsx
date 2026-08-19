"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const sampleQ = [
  { id: "n1", q: "Select the correct statement about patient dignity.", options: ["Always introduce yourself", "Skip consent if busy", "Share files on WhatsApp groups", "Ignore language barriers"], answer: 0, marks: 20 },
  { id: "n2", q: "A good attendance mark is recorded when the student is:", options: ["Present in class", "On leave without note", "Absent", "Unknown"], answer: 0, marks: 20 },
  { id: "n3", q: "Hybrid learning at NSI means:", options: ["Online + offline", "Only YouTube", "Only hostel", "Self study only"], answer: 0, marks: 20 },
  { id: "n4", q: "Certificates can be verified using:", options: ["QR / certificate number", "Rumour", "Facebook post", "A friend's word"], answer: 0, marks: 20 },
  { id: "n5", q: "Fee receipts should be:", options: ["Downloaded and stored", "Deleted", "Shared as password", "Ignored"], answer: 0, marks: 20 },
];

export default function TeacherExams() {
  const [data, setData] = useState<any>(null);
  const [form, setForm] = useState({ title: "", courseId: "", type: "QUIZ", durationMin: 15 });
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => {
      setData(d);
      if (d.teacher?.courses?.[0]) setForm((f) => ({ ...f, courseId: d.teacher.courses[0].courseId }));
    });
  }, []);
  async function create() {
    await fetch("/api/exams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, questions: sampleQ, totalMarks: 100 }),
    });
    const d = await fetch("/api/dashboard/teacher").then((r) => r.json());
    setData(d);
  }
  if (!data) return <p>Loading…</p>;
  return (
    <div>
      <h1 className="font-display text-3xl">Quizzes & exams</h1>
      <div className="nsi-card mt-4 grid gap-3 p-5 md:grid-cols-2">
        <input className="nsi-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="nsi-input" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
          {data.teacher.courses.map((c: any) => <option key={c.courseId} value={c.courseId}>{c.course.name}</option>)}
        </select>
        <select className="nsi-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option>QUIZ</option><option>MCQ</option><option>MOCK</option><option>SUBJECT</option>
        </select>
        <Button onClick={create}>Create with template questions</Button>
      </div>
      <div className="mt-5 space-y-2">
        {data.exams.map((e: any) => (
          <div key={e.id} className="nsi-card p-4 text-sm">
            <p className="font-semibold">{e.title}</p>
            <p className="text-xs text-slate-500">{e.course.name} · {e.attempts.length} attempts</p>
          </div>
        ))}
      </div>
    </div>
  );
}
