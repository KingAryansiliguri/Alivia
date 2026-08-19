"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, inr } from "@/lib/utils";
import { GraduationCap, IndianRupee, UserPlus, Users } from "lucide-react";

export default function AdminHome() {
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    fetch("/api/dashboard/admin").then((r) => r.json()).then(setD);
  }, []);
  if (!d?.kpis) return <p>Loading console…</p>;
  const maxAdm = Math.max(...d.months.map((m: any) => m.admissions), 1);
  const maxRev = Math.max(...d.months.map((m: any) => m.revenue), 1);
  return (
    <div className="space-y-6">
      <div>
        <p className="nsi-kicker">Governance</p>
        <h1 className="font-display text-3xl">Admin dashboard</h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Students" value={d.kpis.students} icon={Users} tone="navy" />
        <StatCard label="Pending admissions" value={d.kpis.pending} hint={`${d.kpis.newAdmissions} new this month`} icon={UserPlus} tone="gold" />
        <StatCard label="Fee collection" value={inr(d.kpis.collected)} hint={`${inr(d.kpis.outstanding)} outstanding`} icon={IndianRupee} tone="teal" />
        <StatCard label="Teachers / courses" value={`${d.kpis.teachers} / ${d.kpis.courses}`} hint={`${d.kpis.attPct}% attendance`} icon={GraduationCap} tone="sky" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Monthly admissions</h2>
          <div className="mt-4 flex h-40 items-end gap-2">
            {d.months.map((m: any) => (
              <div key={m.label} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t-lg bg-nsi-navy" style={{ height: `${(m.admissions / maxAdm) * 100}%`, minHeight: 6 }} />
                <span className="text-[10px] text-slate-500">{m.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Monthly revenue</h2>
          <div className="mt-4 flex h-40 items-end gap-2">
            {d.months.map((m: any) => (
              <div key={m.label} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t-lg bg-teal-600" style={{ height: `${(m.revenue / maxRev) * 100}%`, minHeight: 6 }} />
                <span className="text-[10px] text-slate-500">{m.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Latest applications</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {d.recentAdmissions.map((a: any) => (
              <li key={a.id} className="flex items-center justify-between gap-2">
                <span>{a.fullName} · {a.course.name}</span>
                <StatusBadge status={a.status} />
              </li>
            ))}
          </ul>
        </section>
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Audit trail</h2>
          <ul className="mt-3 space-y-2 text-xs text-slate-500">
            {d.audit.map((a: any) => (
              <li key={a.id}>
                <b className="text-nsi-navy dark:text-white">{a.action}</b> {a.entity} · {a.user?.name || "system"} · {formatDate(a.createdAt, true)}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
