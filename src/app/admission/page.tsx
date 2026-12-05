import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";

const steps = [
  "Select a course and confirm eligibility",
  "Fill personal and parent details",
  "Enter last qualification",
  "Upload documents, photograph and signature",
  "Submit — receive an application number",
  "Track status from this app",
  "Pay admission / course fees",
  "Download receipt and join orientation",
];

export default function AdmissionPage() {
  return (
    <PublicShell>
      <div className="bg-nsi-navy py-12 text-white">
        <div className="nsi-container">
          <p className="nsi-kicker text-nsi-sand">Admissions 2026</p>
          <h1 className="mt-2 font-display text-4xl">Join Northern Skill Institute Siliguri</h1>
          <p className="mt-3 max-w-2xl text-white/70">A transparent, mobile-first admission desk. Visit us at Gopa Sarkar Street, Baghajatin Colony, or apply online in minutes.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/admission/apply" variant="gold">Start application</Button>
            <Button href="/admission/track" variant="outline" className="border-white/30 bg-white/10 text-white">Track status</Button>
          </div>
        </div>
      </div>
      <div className="nsi-container grid gap-6 py-12 lg:grid-cols-2">
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={s} className="nsi-card flex gap-3 p-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-nsi-navy text-sm font-bold text-white">{i + 1}</span>
              <p className="pt-1 font-medium">{s}</p>
            </li>
          ))}
        </ol>
        <div className="space-y-4">
          <div className="nsi-card p-6">
            <h2 className="font-display text-2xl">Documents checklist</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Recent passport photograph</li>
              <li>Scanned signature</li>
              <li>Class 10 admit / marksheet</li>
              <li>Last qualification marksheet</li>
              <li>Aadhaar (you may mask digits)</li>
              <li>Category / domicile certificate if claiming reservation or scholarship</li>
            </ul>
          </div>
          <div className="nsi-card p-6">
            <h2 className="font-display text-2xl">Need help?</h2>
            <p className="mt-2 text-sm text-slate-500">Counsellors reply on WhatsApp and phone during working hours. You can also leave an enquiry.</p>
            <div className="mt-4 flex gap-2">
              <Button href="/enquiry">Enquiry form</Button>
              <Button href="/faq" variant="outline">FAQ</Button>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
