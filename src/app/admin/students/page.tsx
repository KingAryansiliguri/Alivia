"use client";

import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/Badge";
import { inr } from "@/lib/utils";

export default function AdminStudents() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<any[]>([]);
  async function load(query = q) {
    const d = await fetch(`/api/students?q=${encodeURIComponent(query)}`).then((r) => r.json());
    setRows(d.students || []);
  }
  useEffect(() => { load(""); }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">Students</h1>
      <input className="nsi-input mt-4 max-w-md" placeholder="Search name / ID / email" value={q} onChange={(e) => { setQ(e.target.value); load(e.target.value); }} />
      <div className="nsi-card mt-4 overflow-x-auto p-4">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">ID</th><th>Name</th><th>Course</th><th>Fee</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-nsi-mist dark:border-white/10">
                <td className="py-2">{s.studentId}</td>
                <td>{s.user.name}<div className="text-xs text-slate-400">{s.user.email}</div></td>
                <td>{s.course?.name || "—"}</td>
                <td>{s.feeAccount ? inr(s.feeAccount.dueAmount) + " due" : "—"}</td>
                <td><StatusBadge status={s.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
