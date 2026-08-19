"use client";

import { useEffect, useState } from "react";

export default function AdminExams() {
  const [exams, setExams] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/exams").then((r) => r.json()).then((d) => setExams(d.exams || []));
  }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">Examination board</h1>
      <div className="mt-5 space-y-3">
        {exams.map((e) => (
          <div key={e.id} className="nsi-card p-4">
            <p className="font-semibold">{e.title}</p>
            <p className="text-sm text-slate-500">{e.course?.name} · {e.type} · {Array.isArray(e.attempts) ? e.attempts.length : 0} attempts</p>
          </div>
        ))}
      </div>
    </div>
  );
}
