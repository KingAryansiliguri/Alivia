"use client";

import { useEffect, useState } from "react";

export default function ResultsPage() {
  const [exams, setExams] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/exams").then((r) => r.json()).then((d) => setExams(d.exams || []));
  }, []);
  const graded = exams.filter((e) => e.attempts?.[0]?.status === "GRADED");
  return (
    <div>
      <h1 className="font-display text-3xl">Results</h1>
      <div className="nsi-card mt-5 overflow-x-auto p-4">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">Exam</th><th>Score</th><th>%</th><th>Grade</th></tr></thead>
          <tbody>
            {graded.map((e) => (
              <tr key={e.id} className="border-t border-nsi-mist dark:border-white/10">
                <td className="py-2">{e.title}</td>
                <td>{e.attempts[0].score} / {e.totalMarks}</td>
                <td>{e.attempts[0].percentage}%</td>
                <td className="font-semibold">{e.attempts[0].grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!graded.length ? <p className="p-4 text-sm text-slate-500">No published results yet.</p> : null}
      </div>
    </div>
  );
}
