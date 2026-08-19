"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function TeacherMaterials() {
  const [courses, setCourses] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ title: "", courseId: "", type: "PDF", url: "", module: "Module 1" });

  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => {
      setCourses(d.teacher?.courses?.map((c: any) => c.course) || []);
      if (d.teacher?.courses?.[0]) setForm((f) => ({ ...f, courseId: d.teacher.courses[0].courseId }));
    });
    fetch("/api/materials").then((r) => r.json()).then((d) => setItems(d.materials || []));
  }, []);

  async function uploadFile(file: File) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) setForm((f) => ({ ...f, url: data.url }));
  }

  async function create() {
    await fetch("/api/materials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const d = await fetch("/api/materials").then((r) => r.json());
    setItems(d.materials || []);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-3xl">Upload materials</h1>
        <div className="nsi-card mt-4 space-y-3 p-5">
          <input className="nsi-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select className="nsi-input" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select className="nsi-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option>PDF</option><option>VIDEO</option><option>EBOOK</option><option>NOTE</option><option>LINK</option>
          </select>
          <input className="nsi-input" placeholder="URL or upload below" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
          <input type="file" className="nsi-input" onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0])} />
          <input className="nsi-input" placeholder="Module" value={form.module} onChange={(e) => setForm({ ...form, module: e.target.value })} />
          <Button onClick={create}>Publish</Button>
        </div>
      </div>
      <div>
        <h2 className="font-display text-2xl">Library</h2>
        <div className="mt-4 space-y-2">
          {items.map((m) => (
            <div key={m.id} className="nsi-card p-3 text-sm">
              <p className="font-semibold">{m.title}</p>
              <p className="text-xs text-slate-500">{m.type} · {m.course?.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
