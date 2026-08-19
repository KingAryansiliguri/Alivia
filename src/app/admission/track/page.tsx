"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="nsi-container py-16">Loading…</div>}>
      <TrackInner />
    </Suspense>
  );
}

function TrackInner() {
  const preset = useSearchParams().get("no") || "";
  const [no, setNo] = useState(preset);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  async function load(id = no) {
    setError("");
    const res = await fetch(`/api/admissions?applicationNo=${encodeURIComponent(id)}`);
    const json = await res.json();
    if (!json.admission) {
      setData(null);
      setError("No application found. Check the number.");
      return;
    }
    setData(json.admission);
  }

  useEffect(() => {
    if (preset) load(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  const flow = ["PENDING", "UNDER_REVIEW", "APPROVED", "FEE_PENDING", "ENROLLED"];

  return (
    <PublicShell>
      <div className="nsi-container max-w-xl py-12">
        <p className="nsi-kicker">Admissions</p>
        <h1 className="nsi-title mt-1">Track application</h1>
        <div className="nsi-card mt-6 p-5">
          <label className="nsi-label">Application number</label>
          <div className="flex gap-2">
            <input className="nsi-input" value={no} onChange={(e) => setNo(e.target.value)} placeholder="NSI2026…" />
            <Button onClick={() => load()}>Track</Button>
          </div>
          {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
          {data ? (
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-xl">{data.fullName}</p>
                  <p className="text-sm text-slate-500">{data.course?.name}</p>
                </div>
                <StatusBadge status={data.status} />
              </div>
              <div className="flex flex-wrap gap-2">
                {flow.map((s) => (
                  <span
                    key={s}
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                      flow.indexOf(s) <= flow.indexOf(data.status) ? "bg-nsi-navy text-white" : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {s.replace("_", " ")}
                  </span>
                ))}
              </div>
              {data.remarks ? <p className="rounded-xl bg-nsi-cream p-3 text-sm">{data.remarks}</p> : null}
              {["APPROVED", "FEE_PENDING"].includes(data.status) ? (
                <Button href="/login">Login to pay fees</Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </PublicShell>
  );
}
