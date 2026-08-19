"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { INSTITUTE, initials } from "@/lib/utils";
import { useAuth } from "@/context/AppProviders";

export default function IdCardPage() {
  const { user } = useAuth();
  const [qr, setQr] = useState("");
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    fetch("/api/dashboard/student")
      .then((r) => r.json())
      .then(async (d) => {
        setData(d);
        if (d.student) {
          const QR = await import("qrcode");
          setQr(await QR.toDataURL(`NSI-ID:${d.student.studentId}`));
        }
      });
  }, []);
  const s = data?.student;
  return (
    <div>
      <h1 className="font-display text-3xl">Digital student ID</h1>
      <div className="mx-auto mt-6 max-w-sm overflow-hidden rounded-3xl shadow-lift">
        <div className="relative bg-nsi-navy p-5 text-white">
          <img src="/brand/id-bg.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <img src="/brand/nsi-logo.png" alt="" className="h-10 w-10 rounded-full bg-white" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-nsi-sand">Northern Skill Institute</p>
                <p className="text-xs">Siliguri · Student Identity</p>
              </div>
            </div>
            <div className="mt-5 flex gap-4">
              <div className="grid h-24 w-20 place-items-center rounded-xl bg-white/15 font-display text-2xl">
                {initials(user?.name)}
              </div>
              <div>
                <p className="font-display text-2xl leading-tight">{user?.name}</p>
                <p className="mt-1 text-xs text-white/70">{s?.studentId}</p>
                <p className="text-xs text-white/70">{s?.course?.name}</p>
                <p className="text-xs text-white/70">{s?.batch} · {s?.bloodGroup}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between bg-white p-4 dark:bg-slate-900">
          <div className="text-[11px] text-slate-500">
            <p>{INSTITUTE.address}</p>
            <p>Emergency {s?.emergencyPhone || INSTITUTE.phone}</p>
          </div>
          {qr ? <img src={qr} alt="ID QR" className="h-16 w-16" /> : null}
        </div>
      </div>
      <div className="mt-4 flex justify-center no-print">
        <Button onClick={() => window.print()}>Download / Share</Button>
      </div>
    </div>
  );
}
