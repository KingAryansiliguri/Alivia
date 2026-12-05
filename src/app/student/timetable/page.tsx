"use client";

import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function TimetablePage() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/classes").then((r) => r.json()).then((d) => setRows(d.sessions || []));
  }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">Class timetable</h1>
      <div className="mt-5 space-y-2">
        {rows.map((s) => (
          <div key={s.id} className="nsi-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">{s.title}</p>
              <p className="text-xs text-slate-500">
                {formatDate(s.date)} · {s.startTime}–{s.endTime} · {s.teacher?.user?.name}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={s.mode} />
              {s.meetingLink ? <Button href={s.meetingLink} size="sm">Join class</Button> : <span className="text-xs">{s.room}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
