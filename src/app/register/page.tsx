"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Could not register");
      return;
    }
    router.push("/admission/apply");
  }

  return (
    <PublicShell>
      <div className="nsi-container max-w-lg py-12">
        <div className="nsi-card p-6 sm:p-8">
          <p className="nsi-kicker">New learner</p>
          <h1 className="mt-2 font-display text-3xl font-semibold">Create your NSI account</h1>
          <p className="mt-2 text-sm text-slate-500">After registration you can apply for a course and track admission.</p>
          <form onSubmit={submit} className="mt-6 space-y-3">
            <div>
              <label className="nsi-label">Full name</label>
              <input className="nsi-input" value={form.name} onChange={(e) => set("name", e.target.value)} required />
            </div>
            <div>
              <label className="nsi-label">Email</label>
              <input type="email" className="nsi-input" value={form.email} onChange={(e) => set("email", e.target.value)} required />
            </div>
            <div>
              <label className="nsi-label">Mobile</label>
              <input className="nsi-input" value={form.phone} onChange={(e) => set("phone", e.target.value)} required />
            </div>
            <div>
              <label className="nsi-label">Password</label>
              <input type="password" className="nsi-input" value={form.password} onChange={(e) => set("password", e.target.value)} required minLength={8} />
            </div>
            <div>
              <label className="nsi-label">Confirm password</label>
              <input type="password" className="nsi-input" value={form.confirm} onChange={(e) => set("confirm", e.target.value)} required />
            </div>
            {error ? <p className="text-sm text-rose-600">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={loading}>{loading ? "Creating…" : "Register"}</Button>
          </form>
          <p className="mt-4 text-sm text-slate-500">
            Already have an account? <Link href="/login" className="font-semibold text-nsi-blue">Login</Link>
          </p>
        </div>
      </div>
    </PublicShell>
  );
}
