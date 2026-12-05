"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";

export default function AdminAdmissions() {
  const [rows, setRows] = useState<any[]>([]);
  async function load() {
    setRows((await fetch("/api/admissions").then((r) => r.json())).admissions || []);
  }
  useEffect(() => { load(); }, []);
  async function setStatus(id: string, status: string) {
    await fetch(`/api/admissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, remarks: status === "APPROVED" ? "Seat allotted. Pay fees to confirm." : status === "REJECTED" ? "Does not meet current eligibility / documents." : "Moved to review." }),
    });
    load();
  }
  return (
    <div>
      <h1 className="font-display text-3xl">Admissions desk</h1>
      <div className="mt-5 space-y-3">
        {rows.map((a) => (
          <article key={a.id} className="nsi-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">{a.applicationNo}</p>
                <h2 className="font-display text-xl">{a.fullName}</h2>
                <p className="text-sm text-slate-500">{a.course.name} · {a.phone} · {a.qualification || "—"}</p>
                {a.remarks ? <p className="mt-1 text-xs">{a.remarks}</p> : null}
              </div>
              <StatusBadge status={a.status} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => setStatus(a.id, "UNDER_REVIEW")}>Review</Button>
              <Button size="sm" variant="secondary" onClick={() => setStatus(a.id, "APPROVED")}>Approve</Button>
              <Button size="sm" variant="danger" onClick={() => setStatus(a.id, "REJECTED")}>Reject</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
