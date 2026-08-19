"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate, INSTITUTE } from "@/lib/utils";

export default function CertificateView({ params }: { params: { id: string } }) {
  const [c, setC] = useState<any>(null);
  const [qr, setQr] = useState("");
  useEffect(() => {
    fetch("/api/certificates")
      .then((r) => r.json())
      .then(async (d) => {
        const found = (d.certificates || []).find((x: any) => x.id === params.id);
        setC(found);
        if (found) {
          const QR = await import("qrcode");
          const origin = window.location.origin;
          setQr(await QR.toDataURL(`${origin}/verify?q=${found.certNo}`));
        }
      });
  }, [params.id]);
  if (!c) return <p>Loading certificate…</p>;
  return (
    <div>
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border-4 border-nsi-gold bg-[#fbf8f1] p-8 text-nsi-navy shadow-gold">
        <img src="/brand/nsi-seal.png" alt="" className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 opacity-15" />
        <div className="flex items-center justify-between">
          <img src="/brand/nsi-logo.png" alt="" className="h-16 w-16 rounded-full" />
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.25em] text-nsi-teal">{INSTITUTE.subbrand}</p>
            <p className="font-display text-lg">{INSTITUTE.name}</p>
          </div>
        </div>
        <p className="mt-8 text-center text-xs uppercase tracking-[0.3em] text-nsi-gold">Certificate of completion</p>
        <h1 className="mt-3 text-center font-display text-4xl">This is to certify that</h1>
        <p className="mt-4 text-center font-display text-3xl text-nsi-blue">{c.student.user.name}</p>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed">
          has successfully completed the programme <b>{c.course.name}</b> of duration {c.duration || c.course.duration} at Northern Skill Institute Siliguri and is awarded this certificate with grade <b>{c.grade || "Pass"}</b>.
        </p>
        <div className="mt-10 flex items-end justify-between gap-4">
          <div>
            <img src="/brand/signature.png" alt="Authorised signature" className="h-12 object-contain" />
            <p className="text-xs">Director · Col. (Retd.) S.K. Thapa</p>
            <p className="text-[10px] text-slate-500">Authorised signatory</p>
          </div>
          <div className="text-center">
            {qr ? <img src={qr} alt="Verify QR" className="mx-auto h-20 w-20" /> : null}
            <p className="mt-1 text-[10px]">{c.certNo}</p>
          </div>
          <div className="text-right text-xs">
            <p>Issued {formatDate(c.issueDate)}</p>
            <p>Siliguri, West Bengal</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-2 no-print">
        <Button onClick={() => window.print()}>Download / Print</Button>
        <Button href="/student/certificates" variant="outline">Back</Button>
      </div>
    </div>
  );
}
