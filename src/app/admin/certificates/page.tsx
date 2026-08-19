"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function AdminCertificates() {
  const [certs, setCerts] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [form, setForm] = useState({ studentId: "", courseId: "", grade: "A" });
  useEffect(() => {
    fetch("/api/certificates").then((r) => r.json()).then((d) => setCerts(d.certificates || []));
    fetch("/api/students").then((r) => r.json()).then((d) => {
      setStudents(d.students || []);
      if (d.students?.[0]) setForm({ studentId: d.students[0].id, courseId: d.students[0].courseId, grade: "A" });
    });
  }, []);
  async function issue() {
    await fetch("/api/certificates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setCerts((await fetch("/api/certificates").then((r) => r.json())).certificates || []);
  }
  return (
    <div>
      <h1 className="font-display text-3xl">Certificates</h1>
      <div className="nsi-card mt-4 grid gap-3 p-5 md:grid-cols-3">
        <select className="nsi-input" value={form.studentId} onChange={(e) => {
          const s = students.find((x) => x.id === e.target.value);
          setForm({ ...form, studentId: e.target.value, courseId: s?.courseId });
        }}>
          {students.map((s) => <option key={s.id} value={s.id}>{s.user.name} · {s.studentId}</option>)}
        </select>
        <input className="nsi-input" placeholder="Grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} />
        <Button onClick={issue}>Issue certificate</Button>
      </div>
      <div className="mt-4 space-y-2">
        {certs.map((c) => (
          <div key={c.id} className="nsi-card flex items-center justify-between p-4 text-sm">
            <div>
              <p className="font-semibold">{c.student.user.name}</p>
              <p className="text-xs text-slate-500">{c.certNo} · {c.course.name} · {formatDate(c.issueDate)}</p>
            </div>
            <Button href={`/verify?q=${c.certNo}`} size="sm" variant="outline">Verify</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
