"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, inr } from "@/lib/utils";

export default function FeesPage() {
  const [data, setData] = useState<any>(null);
  const [paying, setPaying] = useState<any>(null);
  const [method, setMethod] = useState("UPI");
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/fees");
    setData(await res.json());
  }
  useEffect(() => {
    load();
  }, []);

  async function pay() {
    if (!paying) return;
    const res = await fetch("/api/fees/pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ installmentId: paying.id, amount: paying.amount, method }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(json.error);
      return;
    }
    setMsg(`Payment successful. Receipt ${json.payment.receiptNo}`);
    setPaying(null);
    load();
  }

  const acc = data?.account;
  if (!acc) return <p className="text-sm text-slate-500">Loading fee account…</p>;

  return (
    <div className="space-y-5">
      <div>
        <p className="nsi-kicker">Accounts</p>
        <h1 className="font-display text-3xl">Fees & receipts</h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="nsi-card p-4"><p className="text-xs text-slate-500">Total</p><p className="font-display text-2xl">{inr(acc.totalAmount)}</p></div>
        <div className="nsi-card p-4"><p className="text-xs text-slate-500">Paid</p><p className="font-display text-2xl text-teal-700">{inr(acc.paidAmount)}</p></div>
        <div className="nsi-card p-4"><p className="text-xs text-slate-500">Due</p><p className="font-display text-2xl text-amber-700">{inr(acc.dueAmount)}</p></div>
      </div>
      <section className="nsi-card p-5">
        <h2 className="font-display text-xl">Instalments</h2>
        <div className="mt-3 space-y-2">
          {acc.installments.map((i: any) => (
            <div key={i.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-nsi-mist px-3 py-2 dark:border-white/10">
              <div>
                <p className="font-semibold">{i.label}</p>
                <p className="text-xs text-slate-500">Due {formatDate(i.dueDate)} · {inr(i.amount)}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={i.status} />
                {i.status !== "PAID" ? (
                  <Button size="sm" onClick={() => setPaying(i)}>Pay now</Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="nsi-card p-5">
        <h2 className="font-display text-xl">Payment history</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">Receipt</th><th>Date</th><th>Method</th><th>Amount</th><th></th></tr></thead>
            <tbody>
              {acc.payments.map((p: any) => (
                <tr key={p.id} className="border-t border-nsi-mist dark:border-white/10">
                  <td className="py-2 font-semibold">{p.receiptNo}</td>
                  <td>{formatDate(p.createdAt)}</td>
                  <td>{p.method}</td>
                  <td>{inr(p.amount)}</td>
                  <td><Button href={`/student/fees/receipt/${p.id}`} size="sm" variant="ghost">Receipt</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {paying ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-nsi-ink/50 p-4">
          <div className="nsi-card w-full max-w-md p-6">
            <h3 className="font-display text-2xl">Secure checkout</h3>
            <p className="mt-1 text-sm text-slate-500">{paying.label} · {inr(paying.amount)}</p>
            <p className="mt-3 text-xs text-slate-500">Gateway placeholder — ready for Razorpay / Cashfree. This demo completes a signed ledger entry.</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["UPI", "CARD", "NETBANKING"].map((m) => (
                <button key={m} onClick={() => setMethod(m)} className={`rounded-xl border px-2 py-2 text-xs font-semibold ${method === m ? "border-nsi-navy bg-nsi-ice" : "border-nsi-mist"}`}>{m}</button>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={pay} className="flex-1">Confirm payment</Button>
              <Button variant="outline" onClick={() => setPaying(null)}>Cancel</Button>
            </div>
          </div>
        </div>
      ) : null}
      {msg ? <p className="text-sm text-teal-700">{msg}</p> : null}
    </div>
  );
}
