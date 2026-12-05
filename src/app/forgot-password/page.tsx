"use client";

import { useState } from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");

  async function requestReset(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setMsg(data.message || "If the email exists, a reset was created.");
    if (data.token) setToken(data.token);
  }

  async function reset(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const data = await res.json();
    setMsg(data.message || data.error);
  }

  return (
    <PublicShell>
      <div className="nsi-container max-w-md py-12">
        <div className="nsi-card p-6">
          <h1 className="font-display text-2xl">Reset password</h1>
          <form onSubmit={requestReset} className="mt-4 space-y-3">
            <input className="nsi-input" type="email" placeholder="Registered email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Button type="submit" className="w-full">Send reset link</Button>
          </form>
          {token ? (
            <form onSubmit={reset} className="mt-6 space-y-3 border-t border-nsi-mist pt-4">
              <p className="text-xs text-slate-500">Development token (shown only in this demo environment):</p>
              <input className="nsi-input" value={token} onChange={(e) => setToken(e.target.value)} />
              <input className="nsi-input" type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <Button type="submit" variant="secondary" className="w-full">Set new password</Button>
            </form>
          ) : null}
          {msg ? <p className="mt-3 text-sm text-nsi-teal">{msg}</p> : null}
        </div>
      </div>
    </PublicShell>
  );
}
