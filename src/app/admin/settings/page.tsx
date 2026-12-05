"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function AdminSettings() {
  const [s, setS] = useState<Record<string, string>>({});
  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then((d) => setS(d.settings || {}));
  }, []);
  async function save() {
    await fetch("/api/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
  }
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">Institute settings</h1>
      <div className="nsi-card mt-4 space-y-3 p-5">
        {["institute_name", "tagline", "address", "phone", "whatsapp", "email", "offer_banner"].map((k) => (
          <div key={k}>
            <label className="nsi-label">{k.replace(/_/g, " ")}</label>
            <input className="nsi-input" value={s[k] || ""} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
          </div>
        ))}
        <Button onClick={save}>Save content</Button>
      </div>
    </div>
  );
}
