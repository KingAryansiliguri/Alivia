import { PublicShell } from "@/components/layout/PublicShell";
import { INSTITUTE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <PublicShell>
      <div className="bg-nsi-navy py-12 text-white">
        <div className="nsi-container">
          <p className="nsi-kicker text-nsi-sand">Campus</p>
          <h1 className="mt-2 font-display text-4xl">Contact NSI Siliguri</h1>
        </div>
      </div>
      <div className="nsi-container grid gap-6 py-10 lg:grid-cols-3">
        {[
          ["Admissions", INSTITUTE.email, INSTITUTE.phone],
          ["Student support", INSTITUTE.supportEmail, INSTITUTE.whatsapp],
          ["Visit", INSTITUTE.address, INSTITUTE.hours],
        ].map(([t, a, b]) => (
          <div key={t} className="nsi-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-nsi-teal">{t}</p>
            <p className="mt-2 font-semibold">{a}</p>
            <p className="text-sm text-slate-500">{b}</p>
          </div>
        ))}
      </div>
      <div className="nsi-container mb-12 overflow-hidden rounded-3xl border border-nsi-mist">
        <iframe
          title="NSI Siliguri map"
          className="h-80 w-full"
          loading="lazy"
          src="https://maps.google.com/maps?q=Baghajatin%20Colony%20Siliguri%20734003&t=&z=15&ie=UTF8&iwloc=&output=embed"
        />
      </div>
      <div className="nsi-container mb-12 flex flex-wrap gap-3">
        <Button href="/enquiry">Admission enquiry</Button>
        <Button href={`https://wa.me/${INSTITUTE.whatsappE164}`} variant="secondary">WhatsApp</Button>
      </div>
    </PublicShell>
  );
}
