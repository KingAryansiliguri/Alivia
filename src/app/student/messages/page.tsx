"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import { useAuth } from "@/context/AppProviders";

export default function MessagesPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [text, setText] = useState("");
  const [peer, setPeer] = useState("");

  async function load() {
    const res = await fetch("/api/messages");
    const d = await res.json();
    setRows(d.messages || []);
  }
  useEffect(() => {
    load();
  }, []);

  const people = new Map<string, { id: string; name: string }>();
  for (const m of rows) {
    const other = m.fromId === user?.id ? m.to : m.from;
    if (other) people.set(other.id, { id: other.id, name: other.name });
  }
  const thread = rows
    .filter((m) => m.fromId === peer || m.toId === peer)
    .slice()
    .reverse();

  async function send() {
    if (!peer || !text) return;
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toId: peer, content: text }),
    });
    setText("");
    load();
  }

  return (
    <div className="grid gap-4 md:grid-cols-[240px_1fr]">
      <aside className="nsi-card p-3">
        <h1 className="px-2 font-display text-xl">Messages</h1>
        <div className="mt-2 space-y-1">
          {[...people.values()].map((p) => (
            <button key={p.id} onClick={() => setPeer(p.id)} className={`w-full rounded-xl px-3 py-2 text-left text-sm ${peer === p.id ? "bg-nsi-navy text-white" : "hover:bg-nsi-ice"}`}>
              {p.name}
            </button>
          ))}
          {!people.size ? <p className="px-2 text-xs text-slate-500">No conversations yet. Faculty will appear after they message you.</p> : null}
        </div>
      </aside>
      <section className="nsi-card flex min-h-[420px] flex-col p-4">
        <div className="flex-1 space-y-2 overflow-y-auto">
          {thread.map((m) => (
            <div key={m.id} className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.fromId === user?.id ? "ml-auto bg-nsi-navy text-white" : "bg-nsi-cream dark:bg-white/10"}`}>
              <p>{m.content}</p>
              <p className="mt-1 text-[10px] opacity-60">{formatDate(m.createdAt, true)}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input className="nsi-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" />
          <Button onClick={send}>Send</Button>
        </div>
      </section>
    </div>
  );
}
