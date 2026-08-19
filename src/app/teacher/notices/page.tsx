"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function TeacherNotices() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ title: "", content: "", audience: "STUDENT", category: "GENERAL" });
  useEffect(() => {
    fetch("/api/notices").then((r) => r.json()).then((d) => setItems(d.notices || []));
  }, []);
  async function create() {
    await fetch("/api/notices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setItems((await fetch("/api/notices").then((r) => r.json())).notices || []);
  }
  return (
    <div>
      <h1 className="font-display text-3xl">Class notices</h1>
      <div className="nsi-card mt-4 space-y-3 p-5">
        <input className="nsi-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="nsi-input min-h-24" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <Button onClick={create}>Post</Button>
      </div>
      <div className="mt-4 space-y-2">
        {items.map((n) => (
          <div key={n.id} className="nsi-card p-3">
            <p className="font-semibold">{n.title}</p>
            <p className="text-sm text-slate-500">{n.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
