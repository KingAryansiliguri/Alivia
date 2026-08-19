"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SoftStat, StatCard } from "@/components/ui/StatCard";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate, inr, initials } from "@/lib/utils";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  IndianRupee,
  IdCard,
  NotebookPen,
} from "lucide-react";

export default function StudentDashboard() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    fetch("/api/dashboard/student")
      .then((r) => r.json())
      .then(setData);
  }, []);
  if (!data?.student) return <p className="text-sm text-slate-500">Loading your desk…</p>;
  const s = data.student;
  const pending = (data.assignments || []).filter((a: any) => !a.submissions?.length);
  const nextExam = (data.exams || []).find((e: any) => !e.attempts?.length);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-nsi-navy font-display text-xl text-white">
            {initials(data.user.name)}
          </div>
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <h1 className="font-display text-2xl font-semibold">{data.user.name}</h1>
            <p className="text-xs text-slate-500">
              {s.studentId} · {s.course?.name} · {s.batch}
            </p>
          </div>
        </div>
        <Button href="/student/id-card" variant="outline">
          <IdCard className="h-4 w-4" /> Digital ID
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Attendance" value={`${data.attendance.pct}%`} hint={`${data.attendance.present}/${data.attendance.total} classes`} icon={ClipboardCheck} tone="teal" />
        <StatCard label="Fee due" value={inr(s.feeAccount?.dueAmount || 0)} hint={s.feeAccount?.status} icon={IndianRupee} tone="gold" />
        <StatCard label="Course progress" value={`${data.progress}%`} hint="Learning path" icon={BookOpen} tone="navy" />
        <StatCard label="Pending work" value={pending.length} hint="Assignments" icon={NotebookPen} tone="sky" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="nsi-card p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-xl">Upcoming classes</h2>
            <Link href="/student/timetable" className="text-xs font-semibold text-nsi-blue">Timetable</Link>
          </div>
          <div className="space-y-2">
            {(data.upcomingClasses || []).map((c: any) => (
              <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-nsi-cream/70 px-3 py-2 dark:bg-white/5">
                <div>
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-xs text-slate-500">
                    {formatDate(c.date)} · {c.startTime}–{c.endTime} · {c.teacher?.user?.name}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={c.mode} />
                  {c.meetingLink ? (
                    <Button href={c.meetingLink} size="sm" variant="secondary">Join</Button>
                  ) : (
                    <span className="text-xs text-slate-500">{c.room}</span>
                  )}
                </div>
              </div>
            ))}
            {!data.upcomingClasses?.length ? <p className="text-sm text-slate-500">No upcoming sessions.</p> : null}
          </div>
        </section>
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Quick actions</h2>
          <div className="mt-3 grid gap-2">
            {[
              ["/student/learning", "Open classroom"],
              ["/student/fees", "Pay fees"],
              ["/student/assignments", "Submit assignment"],
              ["/student/exams", "Take a quiz"],
              ["/student/messages", "Message faculty"],
            ].map(([href, label]) => (
              <Button key={href} href={href} variant="outline" className="justify-start">
                {label}
              </Button>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Pending assignments</h2>
          <ul className="mt-3 space-y-2">
            {pending.slice(0, 4).map((a: any) => (
              <li key={a.id} className="flex items-center justify-between text-sm">
                <span>{a.title}</span>
                <span className="text-xs text-slate-500">Due {formatDate(a.dueDate)}</span>
              </li>
            ))}
            {!pending.length ? <p className="text-sm text-slate-500">You are clear.</p> : null}
          </ul>
        </section>
        <section className="nsi-card p-5">
          <h2 className="font-display text-xl">Notices & exams</h2>
          {nextExam ? (
            <div className="mt-2 rounded-xl bg-nsi-ice p-3 text-sm dark:bg-white/5">
              Next exam: <b>{nextExam.title}</b>
            </div>
          ) : null}
          <ul className="mt-3 space-y-2">
            {(data.notices || []).slice(0, 4).map((n: any) => (
              <li key={n.id} className="text-sm">
                <Badge tone="blue">{n.category || "Notice"}</Badge> {n.title}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
