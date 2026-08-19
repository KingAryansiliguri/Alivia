import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { inr, parseJson } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CourseDetail({ params }: { params: { slug: string } }) {
  const course = await db.course.findUnique({
    where: { slug: params.slug },
    include: { teachers: { include: { teacher: { include: { user: true } } } } },
  });
  if (!course) notFound();
  const syllabus = parseJson<{ module: string; topics: string[] }[]>(course.syllabus, []);
  const careers = parseJson<string[]>(course.careerOpportunities, []);
  const highlights = parseJson<string[]>(course.highlights, []);

  return (
    <PublicShell>
      <div className="relative isolate overflow-hidden">
        <img src={course.image || "/brand/hero-campus.jpg"} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-nsi-navy/80" />
        <div className="nsi-container relative py-14 text-white">
          <p className="nsi-kicker text-nsi-sand">{course.category}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold">{course.name}</h1>
          <p className="mt-3 max-w-2xl text-white/75">{course.shortDescription}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <StatusBadge status={course.type} />
            <Badge tone="gold">{course.duration}</Badge>
            <Badge tone="teal">{inr(course.fees)}</Badge>
          </div>
        </div>
      </div>
      <div className="nsi-container grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        <article className="space-y-8">
          <section className="nsi-card p-6">
            <h2 className="font-display text-2xl font-semibold">About this programme</h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{course.description}</p>
            {highlights.length ? (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-nsi-teal" /> {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
          <section className="nsi-card p-6">
            <h2 className="font-display text-2xl font-semibold">Syllabus</h2>
            <div className="mt-4 space-y-4">
              {syllabus.map((m, i) => (
                <div key={m.module} className="rounded-2xl bg-nsi-cream/70 p-4 dark:bg-white/5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-nsi-teal">Module {i + 1}</p>
                  <p className="font-semibold">{m.module}</p>
                  <p className="mt-1 text-sm text-slate-500">{m.topics?.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="nsi-card p-6">
            <h2 className="font-display text-2xl font-semibold">Career opportunities</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {careers.map((c) => (
                <Badge key={c} tone="navy">{c}</Badge>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500"><span className="font-semibold text-nsi-navy dark:text-white">Internship: </span>{course.internship}</p>
            <p className="mt-2 text-sm text-slate-500"><span className="font-semibold text-nsi-navy dark:text-white">Certification: </span>{course.certification}</p>
          </section>
          {course.teachers.length ? (
            <section className="nsi-card p-6">
              <h2 className="font-display text-2xl font-semibold">Faculty</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.teachers.map((ct) => (
                  <div key={ct.id} className="rounded-2xl border border-nsi-mist p-3 dark:border-white/10">
                    <p className="font-semibold">{ct.teacher.user.name}</p>
                    <p className="text-xs text-slate-500">{ct.teacher.qualification} · {ct.teacher.specialization}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </article>
        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="nsi-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500">Programme fee</p>
            <p className="font-display text-3xl font-semibold text-nsi-navy dark:text-white">{inr(course.fees)}</p>
            <p className="text-xs text-slate-500">Registration {inr(course.registrationFee)} extra</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt>Duration</dt><dd className="font-semibold">{course.duration}</dd></div>
              <div className="flex justify-between"><dt>Seats</dt><dd className="font-semibold">{course.seats}</dd></div>
              <div className="flex justify-between"><dt>Enrolled</dt><dd className="font-semibold">{course.enrolled}</dd></div>
              <div className="flex justify-between gap-4"><dt>Eligibility</dt><dd className="text-right font-semibold">{course.eligibility}</dd></div>
            </dl>
            <Button href={`/admission/apply?course=${course.slug}`} className="mt-5 w-full">Apply for admission</Button>
            <Button href="/enquiry" variant="outline" className="mt-2 w-full">Ask a counsellor</Button>
            <Button href={`/compare?a=${course.slug}`} variant="ghost" className="mt-2 w-full">Compare</Button>
          </div>
        </aside>
      </div>
    </PublicShell>
  );
}
