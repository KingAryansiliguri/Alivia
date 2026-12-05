"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function LearningPage() {
  const [items, setItems] = useState<any[]>([]);
  const [active, setActive] = useState<any>(null);
  useEffect(() => {
    fetch("/api/materials")
      .then((r) => r.json())
      .then((d) => {
        setItems(d.materials || []);
        setActive(d.materials?.[0] || null);
      });
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      <aside className="nsi-card p-3">
        <h1 className="px-2 font-display text-xl">Classroom</h1>
        <div className="mt-3 space-y-1">
          {items.map((m) => (
            <button
              key={m.id}
              onClick={() => setActive(m)}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm ${active?.id === m.id ? "bg-nsi-navy text-white" : "hover:bg-nsi-ice dark:hover:bg-white/5"}`}
            >
              <span className="block text-[10px] uppercase opacity-70">{m.type} · {m.module}</span>
              {m.title}
            </button>
          ))}
        </div>
      </aside>
      <section className="nsi-card overflow-hidden">
        {active ? (
          <div>
            <div className="border-b border-nsi-mist p-4 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{active.type}</Badge>
                <h2 className="font-display text-2xl">{active.title}</h2>
              </div>
              <p className="mt-1 text-sm text-slate-500">{active.description}</p>
            </div>
            <div className="p-4">
              {active.type === "VIDEO" ? (
                <div className="aspect-video overflow-hidden rounded-2xl bg-black">
                  <iframe src={active.url} className="h-full w-full" title={active.title} allowFullScreen />
                </div>
              ) : (
                <iframe src={active.url} className="h-[70vh] w-full rounded-2xl bg-white" title={active.title} />
              )}
              <div className="mt-4">
                <Button href={active.url}>Open / download</Button>
              </div>
            </div>
          </div>
        ) : (
          <p className="p-8 text-sm text-slate-500">No materials yet for your course.</p>
        )}
      </section>
    </div>
  );
}
