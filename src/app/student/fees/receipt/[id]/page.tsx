"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate, inr, INSTITUTE } from "@/lib/utils";

export default function ReceiptPage({ params }: { params: { id: string } }) {
  const [p, setP] = useState<any>(null);
  useEffect(() => {
    fetch("/api/fees")
      .then((r) => r.json())
      .then((d) => setP(d.account?.payments?.find((x: any) => x.id === params.id)));
  }, [params.id]);
  if (!p) return <p>Loading receipt…</p>;
  return (
    <div className="mx-auto max-w-xl">
      <div className="nsi-card p-8">
        <div className="flex items-center justify-between">
          <img src="/brand/nsi-logo.png" alt="" className="h-14 w-14 rounded-full" />
          <div className="text-right">
            <p className="font-display text-xl">Fee Receipt</p>
            <p className="text-xs text-slate-500">{p.receiptNo}</p>
          </div>
        </div>
        <p className="mt-4 text-sm font-semibold">{INSTITUTE.name}</p>
        <p className="text-xs text-slate-500">{INSTITUTE.address}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div><dt className="text-slate-500">Date</dt><dd>{formatDate(p.createdAt, true)}</dd></div>
          <div><dt className="text-slate-500">Method</dt><dd>{p.method}</dd></div>
          <div><dt className="text-slate-500">Txn ID</dt><dd className="break-all">{p.txnId}</dd></div>
          <div><dt className="text-slate-500">Status</dt><dd>{p.status}</dd></div>
          <div className="col-span-2"><dt className="text-slate-500">Amount</dt><dd className="font-display text-3xl">{inr(p.amount)}</dd></div>
        </dl>
        <p className="mt-6 text-[11px] text-slate-400">This is a computer-generated receipt. Gateway: {p.gateway}. For a GST invoice write to thevoiceofsiliguri@gmail.com.</p>
      </div>
      <div className="mt-4 flex gap-2 no-print">
        <Button onClick={() => window.print()}>Print / PDF</Button>
        <Button href="/student/fees" variant="outline">Back</Button>
      </div>
    </div>
  );
}
