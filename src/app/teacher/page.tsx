"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/ui/StatCard";
import { formatDate } from "@/lib/utils";
import { BookOpen, ClipboardCheck, Users } from "lucide-react";

export default function TeacherHome() {
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then(setD);
  }, []);
  if (!d?.teacher) return <p>Loading faculty desk…</p>;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-500">Faculty desk</p>
        <h1 className="font-display text-3xl">{d.user.name}</h1>
        <p className="text-sm text-slate-500">{d.teacher.employeeId} · {d.teacher.department}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Students" value={d.students.length} icon={Users} tone="navy" />
        <StatCard label="Upcoming sessions" value={d.sessions.filter((s: any) => new Date(s.date) >= new Date()).length} icon={ClipboardCheck} tone="teal" />
        <StatCard label="Open assignments" value={d.assignments.length} icon={BookOpen} tone="gold" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">My courses</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {d.teacher.courses.map((c: any) => (
              <li key={c.id} className="rounded-xl bg-nsi-cream/70 px-3 py-2 dark:bg-white/5">{c.course.name}</li>
            ))}
          </ul>
        </section>
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Next classes</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {d.sessions.slice(0, 5).map((s: any) => (
              <li key={s.id}>
                <b>{s.title}</b>
                <span className="block text-xs text-slate-500">{formatDate(s.date)} · {s.startTime} · {s.course.name}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
