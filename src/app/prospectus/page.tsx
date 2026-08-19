"use client";

import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { INSTITUTE } from "@/lib/utils";

export default function ProspectusPage() {
  return (
    <PublicShell>
      <div className="nsi-container max-w-3xl py-12">
        <p className="nsi-kicker">Download</p>
        <h1 className="nsi-title mt-1">NSI prospectus 2026</h1>
        <article className="nsi-card mt-6 space-y-4 p-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <p className="font-display text-2xl text-nsi-navy dark:text-white">{INSTITUTE.name}</p>
          <p>{INSTITUTE.tagline}. Established as a hybrid skill institute serving Siliguri, the hills and the Northeast corridor.</p>
          <p><b>Campus:</b> {INSTITUTE.address}</p>
          <p><b>Mode:</b> Online + Offline classes with digital student ID, fee receipts and verifiable certificates.</p>
          <h2 className="font-display text-xl text-nsi-navy dark:text-white">Schools</h2>
          <ul className="list-disc pl-5">
            <li>Hospital Management</li>
            <li>Paramedical & Healthcare Skills</li>
            <li>Computer, IT & Digital Skills</li>
            <li>Vocational & Professional Development</li>
          </ul>
          <p>Print this page or save as PDF from your browser for a shareable prospectus.</p>
          <div className="flex gap-2 no-print">
            <Button onClick={() => typeof window !== "undefined" && window.print()}>Print / Save PDF</Button>
            <Button href="/admission/apply" variant="secondary">Apply</Button>
          </div>
        </article>
      </div>
    </PublicShell>
  );
}
