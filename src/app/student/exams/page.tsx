"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function ExamsPage() {
  const [exams, setExams] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/exams").then((r) => r.json()).then((d) => setExams(d.exams || []));
  }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">Exams & quizzes</h1>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {exams.map((e) => {
          const att = e.attempts?.[0];
          return (
            <article key={e.id} className="nsi-card p-5">
              <div className="flex items-center justify-between">
                <StatusBadge status={e.type} />
                {att ? <StatusBadge status={att.status} /> : null}
              </div>
              <h2 className="mt-2 font-display text-xl">{e.title}</h2>
              <p className="text-sm text-slate-500">{e.durationMin} min · {e.totalMarks} marks · pass {e.passingMarks}</p>
              <p className="text-xs text-slate-400">Window {formatDate(e.startAt)} – {formatDate(e.endAt)}</p>
              {att?.status === "GRADED" ? (
                <p className="mt-3 text-sm font-semibold">Score {att.score} ({att.percentage}%) · Grade {att.grade}</p>
              ) : (
                <Button href={`/student/exams/${e.id}`} className="mt-4">Start exam</Button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
