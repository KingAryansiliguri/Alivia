"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuth, useI18n, useTheme } from "@/context/AppProviders";
import { LOCALES } from "@/lib/i18n";

export default function ProfilePage() {
  const { user, refresh, logout } = useAuth();
  const { locale, setLocale } = useI18n();
  const { theme, toggle } = useTheme();
  const [data, setData] = useState<any>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/dashboard/student").then((r) => r.json()).then(setData);
  }, []);

  async function save() {
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: data.student.emergencyPhone,
        student: {
          address: data.student.address,
          city: data.student.city,
          parentName: data.student.parentName,
          parentPhone: data.student.parentPhone,
          bloodGroup: data.student.bloodGroup,
          emergencyPhone: data.student.emergencyPhone,
        },
      }),
    });
    setMsg("Profile updated");
    refresh();
  }

  if (!data?.student) return <p>Loading profile…</p>;
  const s = data.student;

  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-3xl">Profile</h1>
      <div className="nsi-card p-5">
        <p className="font-semibold">{user?.name}</p>
        <p className="text-sm text-slate-500">{user?.email} · {s.studentId}</p>
        <p className="text-sm text-slate-500">{s.course?.name}</p>
        <p className="mt-2 text-xs">Referral code <b>{s.referralCode}</b> — share for a fee credit after your friend enrols.</p>
      </div>
      <div className="nsi-card grid gap-3 p-5 sm:grid-cols-2">
        {["address", "city", "parentName", "parentPhone", "bloodGroup", "emergencyPhone"].map((k) => (
          <div key={k}>
            <label className="nsi-label">{k}</label>
            <input className="nsi-input" value={s[k] || ""} onChange={(e) => setData({ ...data, student: { ...s, [k]: e.target.value } })} />
          </div>
        ))}
        <div>
          <label className="nsi-label">Language</label>
          <select className="nsi-input" value={locale} onChange={(e) => setLocale(e.target.value as any)}>
            {LOCALES.map((l) => <option key={l.id} value={l.id}>{l.native}</option>)}
          </select>
        </div>
        <div>
          <label className="nsi-label">Theme</label>
          <Button type="button" variant="outline" onClick={toggle}>{theme === "dark" ? "Switch to light" : "Switch to dark"}</Button>
        </div>
      </div>
      <div className="flex gap-2">
        <Button onClick={save}>Save</Button>
        <Button variant="danger" onClick={logout}>Logout</Button>
      </div>
      {msg ? <p className="text-sm text-teal-700">{msg}</p> : null}
    </div>
  );
}
