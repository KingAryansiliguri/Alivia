"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function AdminTeachers() {
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", email: "", department: "Computer & IT", qualification: "" });
  async function load() {
    setRows((await fetch("/api/teachers").then((r) => r.json())).teachers || []);
  }
  useEffect(() => { load(); }, []);
  async function create() {
    await fetch("/api/teachers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    load();
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        <h1 className="font-display text-3xl">Teachers</h1>
        <div className="nsi-card mt-4 overflow-x-auto p-4">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">Emp</th><th>Name</th><th>Dept</th><th>Courses</th></tr></thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} className="border-t border-nsi-mist dark:border-white/10">
                  <td className="py-2">{t.employeeId}</td>
                  <td>{t.user.name}<div className="text-xs text-slate-400">{t.qualification}</div></td>
                  <td>{t.department}</td>
                  <td>{t.courses.map((c: any) => c.course.name).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <form className="nsi-card space-y-3 p-5" onSubmit={(e) => { e.preventDefault(); create(); }}>
        <h2 className="font-display text-xl">Add faculty</h2>
        <input className="nsi-input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="nsi-input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="nsi-input" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        <input className="nsi-input" placeholder="Qualification" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} />
        <Button type="submit">Create teacher</Button>
      </form>
    </div>
  );
}
