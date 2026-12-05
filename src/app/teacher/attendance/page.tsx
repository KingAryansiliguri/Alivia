"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function TeacherAttendance() {
  const [data, setData] = useState<any>(null);
  const [sessionId, setSessionId] = useState("");
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => {
      setData(d);
      const next = d.sessions?.[0]?.id;
      if (next) setSessionId(next);
    });
  }, []);

  async function save() {
    await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        marks: (data.students || []).map((s: any) => ({ studentId: s.id, status: marks[s.id] || "PRESENT" })),
      }),
    });
    setMsg("Attendance saved");
  }

  if (!data) return <p>Loading…</p>;
  return (
    <div>
      <h1 className="font-display text-3xl">Mark attendance</h1>
      <select className="nsi-input mt-4 max-w-lg" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
        {(data.sessions || []).map((s: any) => (
          <option key={s.id} value={s.id}>{s.title} · {formatDate(s.date)} · {s.course.name}</option>
        ))}
      </select>
      <div className="nsi-card mt-4 divide-y divide-nsi-mist dark:divide-white/10">
        {(data.students || []).map((s: any) => (
          <div key={s.id} className="flex items-center justify-between px-4 py-2 text-sm">
            <span>{s.user.name} · {s.studentId}</span>
            <select className="nsi-input w-36" value={marks[s.id] || "PRESENT"} onChange={(e) => setMarks((m) => ({ ...m, [s.id]: e.target.value }))}>
              <option>PRESENT</option>
              <option>ABSENT</option>
              <option>LATE</option>
              <option>EXCUSED</option>
            </select>
          </div>
        ))}
      </div>
      <Button className="mt-4" onClick={save}>Save attendance</Button>
      {msg ? <p className="mt-2 text-sm text-teal-700">{msg}</p> : null}
    </div>
  );
}
