"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function TakeExam({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [exam, setExam] = useState<any>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(0);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/exams/${params.id}`)
      .then((r) => r.json())
      .then((d) => {
        setExam(d.exam);
        setLeft((d.exam?.durationMin || 20) * 60);
        fetch(`/api/exams/${params.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "start" }),
        });
      });
  }, [params.id]);

  useEffect(() => {
    if (!left || result) return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [left, result]);

  useEffect(() => {
    if (left === 0 && exam && !result) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  async function submit() {
    const res = await fetch(`/api/exams/${params.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "submit", answers }),
    });
    const data = await res.json();
    setResult(data.attempt);
  }

  const mm = useMemo(() => `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`, [left]);

  if (!exam) return <p>Preparing your paper…</p>;
  if (result) {
    return (
      <div className="nsi-card mx-auto max-w-lg p-8 text-center">
        <p className="nsi-kicker">Result</p>
        <h1 className="mt-2 font-display text-3xl">{result.percentage}%</h1>
        <p className="mt-2">Score {result.score} · Grade {result.grade}</p>
        <Button href="/student/results" className="mt-6">Go to results</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-2xl">{exam.title}</h1>
        <span className="rounded-full bg-nsi-navy px-3 py-1 text-sm font-semibold text-white">{mm}</span>
      </div>
      <div className="space-y-4">
        {(exam.questions || []).map((q: any, i: number) => (
          <article key={q.id} className="nsi-card p-4">
            <p className="font-semibold">{i + 1}. {q.q}</p>
            <div className="mt-3 grid gap-2">
              {q.options.map((opt: string, idx: number) => (
                <label key={opt} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm ${answers[q.id] === idx ? "border-nsi-navy bg-nsi-ice" : "border-nsi-mist dark:border-white/10"}`}>
                  <input type="radio" name={q.id} checked={answers[q.id] === idx} onChange={() => setAnswers((a) => ({ ...a, [q.id]: idx }))} />
                  {opt}
                </label>
              ))}
            </div>
          </article>
        ))}
      </div>
      <Button className="mt-6" onClick={submit}>Submit paper</Button>
    </div>
  );
}
