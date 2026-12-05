"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function TeacherMessages() {
  const [students, setStudents] = useState<any[]>([]);
  const [toId, setToId] = useState("");
  const [text, setText] = useState("");
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => {
      setStudents(d.students || []);
      if (d.students?.[0]) setToId(d.students[0].userId);
    });
  }, []);
  async function send() {
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toId, content: text }),
    });
    setText("");
  }
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-3xl">Message a student</h1>
      <div className="nsi-card mt-4 space-y-3 p-5">
        <select className="nsi-input" value={toId} onChange={(e) => setToId(e.target.value)}>
          {students.map((s) => <option key={s.id} value={s.userId}>{s.user.name} · {s.studentId}</option>)}
        </select>
        <textarea className="nsi-input min-h-28" value={text} onChange={(e) => setText(e.target.value)} />
        <Button onClick={send}>Send</Button>
      </div>
    </div>
  );
}
