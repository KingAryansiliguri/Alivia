"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AppProviders";
import Link from "next/link";

const demos = [
  { role: "Student", email: "student@nsisiliguri.edu.in", password: "Nsi@Student2026" },
  { role: "Teacher", email: "teacher@nsisiliguri.edu.in", password: "Nsi@Teach2026" },
  { role: "Admin", email: "admin@nsisiliguri.edu.in", password: "Nsi@Admin2026" },
  { role: "Counsellor", email: "counsellor@nsisiliguri.edu.in", password: "Nsi@Counsel2026" },
];

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center">Loading…</div>}>
      <LoginInner />
    </Suspense>
  );
}

function LoginInner() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const { refresh } = useAuth();
  const [email, setEmail] = useState("student@nsisiliguri.edu.in");
  const [password, setPassword] = useState("Nsi@Student2026");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Unable to sign in");
      return;
    }
    await refresh();
    const dest =
      next ||
      (data.user.role === "TEACHER"
        ? "/teacher"
        : data.user.role === "STUDENT"
          ? "/student/dashboard"
          : "/admin");
    router.push(dest);
  }

  return (
    <PublicShell>
      <div className="nsi-container grid gap-10 py-12 lg:grid-cols-2">
        <div className="hidden lg:block">
          <p className="nsi-kicker">Secure access</p>
          <h1 className="nsi-title mt-2">Sign in to the NSI campus app</h1>
          <p className="mt-3 text-slate-500">
            Students, faculty and administrators use one login. Your role opens the right desk — learning, teaching or governance.
          </p>
          <img src="/brand/hero-campus.jpg" alt="" className="mt-8 h-72 w-full rounded-3xl object-cover shadow-card" />
        </div>
        <div className="nsi-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">Use your NSI email. Demo accounts are listed below.</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="nsi-label">Email</label>
              <input className="nsi-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="nsi-label">Password</label>
              <input className="nsi-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error ? <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in…" : "Login"}
            </Button>
          </form>
          <div className="mt-4 flex justify-between text-sm">
            <Link href="/forgot-password" className="text-nsi-blue">Forgot password?</Link>
            <Link href="/register" className="text-nsi-blue">Create account</Link>
          </div>
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Demo access</p>
            <div className="mt-2 grid gap-2">
              {demos.map((d) => (
                <button
                  key={d.role}
                  type="button"
                  onClick={() => {
                    setEmail(d.email);
                    setPassword(d.password);
                  }}
                  className="flex items-center justify-between rounded-xl border border-nsi-mist px-3 py-2 text-left text-sm hover:bg-nsi-ice dark:border-white/10 dark:hover:bg-white/5"
                >
                  <span className="font-semibold">{d.role}</span>
                  <span className="text-xs text-slate-500">{d.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
