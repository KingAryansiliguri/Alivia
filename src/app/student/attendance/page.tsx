"use client";

import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function AttendancePage() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/attendance").then((r) => r.json()).then((d) => setRows(d.rows || []));
  }, []);
  const present = rows.filter((r) => r.status !== "ABSENT").length;
  const pct = rows.length ? Math.round((present / rows.length) * 100) : 0;
  return (
    <div>
      <h1 className="font-display text-3xl">Attendance</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="nsi-card p-4"><p className="text-xs text-slate-500">Total classes</p><p className="font-display text-2xl">{rows.length}</p></div>
        <div className="nsi-card p-4"><p className="text-xs text-slate-500">Present / late</p><p className="font-display text-2xl">{present}</p></div>
        <div className="nsi-card p-4"><p className="text-xs text-slate-500">Percentage</p><p className="font-display text-2xl">{pct}%</p></div>
      </div>
      <div className="nsi-card mt-5 overflow-x-auto p-4">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">Date</th><th>Session</th><th>Mode</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-nsi-mist dark:border-white/10">
                <td className="py-2">{formatDate(r.session?.date)}</td>
                <td>{r.session?.title}</td>
                <td>{r.session?.mode}</td>
                <td><StatusBadge status={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
