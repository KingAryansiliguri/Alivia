"use client";

import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/Badge";
import { inr } from "@/lib/utils";

export default function AdminFees() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/fees").then((r) => r.json()).then((d) => setRows(d.accounts || []));
  }, []);
  const collected = rows.reduce((s, r) => s + r.paidAmount, 0);
  const due = rows.reduce((s, r) => s + r.dueAmount, 0);
  return (
    <div>
      <h1 className="font-display text-3xl">Fee ledger</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="nsi-card p-4"><p className="text-xs">Collected</p><p className="font-display text-2xl">{inr(collected)}</p></div>
        <div className="nsi-card p-4"><p className="text-xs">Outstanding</p><p className="font-display text-2xl">{inr(due)}</p></div>
      </div>
      <div className="nsi-card mt-4 overflow-x-auto p-4">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">Student</th><th>Course</th><th>Paid</th><th>Due</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="border-t border-nsi-mist dark:border-white/10">
                <td className="py-2">{a.student.user.name}</td>
                <td>{a.course.name}</td>
                <td>{inr(a.paidAmount)}</td>
                <td>{inr(a.dueAmount)}</td>
                <td><StatusBadge status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
