"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function AssignmentsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [open, setOpen] = useState<any>(null);
  const [content, setContent] = useState("");
  useEffect(() => {
    fetch("/api/assignments").then((r) => r.json()).then((d) => setItems(d.assignments || []));
  }, []);

  async function submit() {
    await fetch(`/api/assignments/${open.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    setOpen(null);
    const d = await fetch("/api/assignments").then((r) => r.json());
    setItems(d.assignments || []);
  }

  return (
    <div>
      <h1 className="font-display text-3xl">Assignments</h1>
      <div className="mt-5 space-y-3">
        {items.map((a) => {
          const sub = a.submissions?.[0];
          return (
            <article key={a.id} className="nsi-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl">{a.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">{a.description}</p>
                  <p className="mt-2 text-xs text-slate-400">Due {formatDate(a.dueDate)} · {a.maxMarks} marks</p>
                </div>
                <div className="flex items-center gap-2">
                  {sub ? <StatusBadge status={sub.status} /> : <StatusBadge status="PENDING" />}
                  <Button size="sm" onClick={() => { setOpen(a); setContent(sub?.content || ""); }}>
                    {sub ? "Update" : "Submit"}
                  </Button>
                </div>
              </div>
              {sub?.feedback ? <p className="mt-3 rounded-xl bg-nsi-cream p-3 text-sm">Feedback: {sub.feedback} {sub.marks != null ? `· ${sub.marks}/${a.maxMarks}` : ""}</p> : null}
            </article>
          );
        })}
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="nsi-card w-full max-w-lg p-5">
            <h3 className="font-display text-xl">{open.title}</h3>
            <textarea className="nsi-input mt-3 min-h-36" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your answer or paste a drive link" />
            <div className="mt-3 flex gap-2">
              <Button onClick={submit}>Submit</Button>
              <Button variant="outline" onClick={() => setOpen(null)}>Close</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
