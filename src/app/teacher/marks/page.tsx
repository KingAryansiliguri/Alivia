"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function TeacherMarks() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then(setData);
  }, []);
  async function grade(assignmentId: string, submissionId: string, marks: number) {
    await fetch(`/api/assignments/${assignmentId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ submissionId, marks, feedback: "Checked by faculty" }),
    });
    setData(await fetch("/api/dashboard/teacher").then((r) => r.json()));
  }
  if (!data) return <p>Loading…</p>;
  return (
    <div>
      <h1 className="font-display text-3xl">Enter marks</h1>
      <div className="mt-5 space-y-4">
        {data.assignments.map((a: any) => (
          <section key={a.id} className="nsi-card p-4">
            <h2 className="font-semibold">{a.title}</h2>
            {a.submissions.map((s: any) => (
              <div key={s.id} className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-nsi-cream/60 px-3 py-2 text-sm dark:bg-white/5">
                <span>Submission {s.id.slice(-6)} · {s.status} {s.marks != null ? `· ${s.marks}` : ""}</span>
                <Button size="sm" onClick={() => grade(a.id, s.id, Math.min(a.maxMarks, 40))}>Award 40</Button>
              </div>
            ))}
            {!a.submissions.length ? <p className="mt-2 text-xs text-slate-500">No submissions yet.</p> : null}
          </section>
        ))}
      </div>
    </div>
  );
}
