import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";

const paths = [
  { title: "Hospitals & nursing homes", text: "Front office, ward coordination, medical records, quality desks across Siliguri and North Bengal." },
  { title: "Diagnostic labs", text: "DMLT and radiology graduates join collection centres, pathology labs and imaging units." },
  { title: "IT & offices", text: "DCA and digital-skills students move into billing, data, social media and junior web roles." },
  { title: "Self-employment", text: "Beauty, Tally and care-giving alumni often start neighbourhood practices with NSI mentoring." },
];

export default function CareerPage() {
  return (
    <PublicShell>
      <div className="bg-nsi-navy py-12 text-white">
        <div className="nsi-container">
          <p className="nsi-kicker text-nsi-sand">Placements</p>
          <h1 className="mt-2 font-display text-4xl">Career guidance & opportunities</h1>
          <p className="mt-3 max-w-2xl text-white/70">
            We do not sell fake job guarantees. We map internships, polish interviews and introduce you to partners who actually hire in this region.
          </p>
        </div>
      </div>
      <div className="nsi-container grid gap-4 py-12 md:grid-cols-2">
        {paths.map((p) => (
          <div key={p.title} className="nsi-card p-5">
            <h2 className="font-display text-2xl">{p.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{p.text}</p>
          </div>
        ))}
      </div>
      <div className="nsi-container mb-12 rounded-3xl bg-nsi-cream p-8 dark:bg-slate-900">
        <h2 className="font-display text-2xl">Career cell</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>CV and interview labs every month</li>
          <li>Hospital and lab internship mapping</li>
          <li>Alumni talks from Siliguri workplaces</li>
          <li>Referral bonus when a friend enrols and completes fee payment</li>
        </ul>
        <Button href="/enquiry" className="mt-5">Book career counselling</Button>
      </div>
    </PublicShell>
  );
}
