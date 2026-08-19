"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function StudentNotices() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/notices").then((r) => r.json()).then((d) => setItems(d.notices || []));
  }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">Notices</h1>
      <div className="mt-5 space-y-3">
        {items.filter((n) => ["ALL", "STUDENT"].includes(n.audience)).map((n) => (
          <article key={n.id} className="nsi-card p-4">
            <div className="flex gap-2">
              <Badge>{n.category || "General"}</Badge>
              <span className="text-xs text-slate-400">{formatDate(n.createdAt)}</span>
            </div>
            <h2 className="mt-1 font-semibold">{n.title}</h2>
            <p className="text-sm text-slate-500">{n.content}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
