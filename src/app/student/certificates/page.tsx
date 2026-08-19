"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export default function CertificatesPage() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/certificates").then((r) => r.json()).then((d) => setItems(d.certificates || []));
  }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">Certificates</h1>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((c) => (
          <article key={c.id} className="nsi-card p-5">
            <p className="text-xs text-nsi-teal">{c.certNo}</p>
            <h2 className="font-display text-xl">{c.course.name}</h2>
            <p className="text-sm text-slate-500">Issued {formatDate(c.issueDate)} · Grade {c.grade}</p>
            <div className="mt-3 flex gap-2">
              <Button href={`/student/certificates/${c.id}`} size="sm">Open</Button>
              <Button href={`/verify?q=${c.certNo}`} size="sm" variant="outline">Verify</Button>
            </div>
          </article>
        ))}
        {!items.length ? <p className="text-sm text-slate-500">No certificate has been issued yet.</p> : null}
      </div>
    </div>
  );
}
