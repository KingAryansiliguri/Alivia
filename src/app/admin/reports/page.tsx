"use client";

import { useEffect, useState } from "react";
import { inr } from "@/lib/utils";

export default function AdminReports() {
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    fetch("/api/reports").then((r) => r.json()).then(setD);
  }, []);
  if (!d) return <p>Compiling reports…</p>;
  return (
    <div>
      <h1 className="font-display text-3xl">Reports & analytics</h1>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Admissions by status</h2>
          <ul className="mt-3 text-sm">
            {(d.admissions || []).map((a: any) => (
              <li key={a.status} className="flex justify-between py-1"><span>{a.status}</span><b>{a._count}</b></li>
            ))}
          </ul>
        </section>
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Attendance mix</h2>
          <ul className="mt-3 text-sm">
            {(d.attendance || []).map((a: any) => (
              <li key={a.status} className="flex justify-between py-1"><span>{a.status}</span><b>{a._count}</b></li>
            ))}
          </ul>
        </section>
      </div>
      <section className="nsi-card mt-4 overflow-x-auto p-4">
        <h2 className="font-display text-xl">Fee outstanding</h2>
        <table className="mt-2 w-full text-sm">
          <tbody>
            {(d.feeRows || []).filter((f: any) => f.dueAmount > 0).map((f: any) => (
              <tr key={f.id} className="border-t border-nsi-mist dark:border-white/10">
                <td className="py-2">{f.student.user.name}</td>
                <td>{f.course.name}</td>
                <td>{inr(f.dueAmount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
