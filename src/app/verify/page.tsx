"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="nsi-container py-16">Loading…</div>}>
      <VerifyInner />
    </Suspense>
  );
}

function VerifyInner() {
  const preset = useSearchParams().get("q") || "";
  const [q, setQ] = useState(preset);
  const [cert, setCert] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  async function run(id = q) {
    const res = await fetch(`/api/certificates/verify?q=${encodeURIComponent(id)}`);
    const data = await res.json();
    setCert(data.certificate);
    setSearched(true);
  }

  useEffect(() => {
    if (preset) run(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  return (
    <PublicShell>
      <div className="nsi-container max-w-xl py-12">
        <p className="nsi-kicker">Authenticity</p>
        <h1 className="nsi-title mt-1">Verify a certificate</h1>
        <p className="mt-2 text-sm text-slate-500">Enter the certificate number printed on the document or scanned from the QR code.</p>
        <div className="nsi-card mt-6 p-5">
          <div className="flex gap-2">
            <input className="nsi-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="NSI-CERT-2025-10421" />
            <Button onClick={() => run()}>Verify</Button>
          </div>
          {searched && !cert ? <p className="mt-4 text-sm text-rose-600">No authentic record found for this number.</p> : null}
          {cert ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <p className="text-xs font-semibold uppercase tracking-wide">Verified authentic</p>
              <p className="mt-2 font-display text-2xl">{cert.student.user.name}</p>
              <p className="text-sm">{cert.course.name}</p>
              <p className="mt-2 text-sm">Certificate {cert.certNo}</p>
              <p className="text-sm">Issued {formatDate(cert.issueDate)} · Grade {cert.grade || "—"}</p>
            </div>
          ) : null}
        </div>
      </div>
    </PublicShell>
  );
}
