"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function AdminNotices() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ title: "", content: "", audience: "ALL", category: "GENERAL", isPinned: false, priority: "NORMAL" });
  async function load() {
    setItems((await fetch("/api/notices").then((r) => r.json())).notices || []);
  }
  useEffect(() => { load(); }, []);
  async function create() {
    await fetch("/api/notices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    load();
  }
  async function blast() {
    await fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ broadcast: true, title: form.title, body: form.content, type: "NOTICE" }),
    });
  }
  return (
    <div>
      <h1 className="font-display text-3xl">Announcements</h1>
      <div className="nsi-card mt-4 space-y-3 p-5">
        <input className="nsi-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="nsi-input min-h-24" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <div className="grid gap-2 sm:grid-cols-3">
          <select className="nsi-input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
            <option>ALL</option><option>STUDENT</option><option>TEACHER</option>
          </select>
          <select className="nsi-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>GENERAL</option><option>ADMISSION</option><option>FEE</option><option>EXAM</option><option>EVENT</option>
          </select>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isPinned} onChange={(e) => setForm({ ...form, isPinned: e.target.checked })} /> Pin</label>
        </div>
        <div className="flex gap-2">
          <Button onClick={create}>Publish notice</Button>
          <Button variant="outline" onClick={blast}>Push to all inboxes</Button>
        </div>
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
