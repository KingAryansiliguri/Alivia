import Link from "next/link";
import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CATEGORIES, inr } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string; type?: string };
}) {
  const q = searchParams.q?.trim() || "";
  const category = searchParams.category || "";
  const type = searchParams.type || "";
  const courses = await db.course.findMany({
    where: {
      isActive: true,
      ...(category ? { category } : {}),
      ...(type ? { type } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q } },
              { shortDescription: { contains: q } },
              { category: { contains: q } },
            ],
          }
        : {}),
    },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });

  return (
    <PublicShell>
      <div className="bg-nsi-navy py-12 text-white">
        <div className="nsi-container">
          <p className="nsi-kicker text-nsi-sand">Academics</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">Courses at NSI Siliguri</h1>
          <p className="mt-2 max-w-2xl text-white/70">
            Hospital management, paramedical, computer, IT, vocational and professional development programmes — designed for employability in North Bengal.
          </p>
        </div>
      </div>
      <div className="nsi-container py-8">
        <form className="nsi-card grid gap-3 p-4 md:grid-cols-4">
          <input name="q" defaultValue={q} placeholder="Search courses" className="nsi-input md:col-span-2" />
          <select name="category" defaultValue={category} className="nsi-input">
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <select name="type" defaultValue={type} className="nsi-input">
              <option value="">Any mode</option>
              <option value="ONLINE">Online</option>
              <option value="OFFLINE">Offline</option>
              <option value="HYBRID">Hybrid</option>
            </select>
            <Button type="submit">Filter</Button>
          </div>
        </form>
        <p className="mt-4 text-sm text-slate-500">{courses.length} programmes</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <article key={c.id} className="nsi-card flex flex-col overflow-hidden">
              <div className="relative h-40">
                <img src={c.image || "/brand/hero-campus.jpg"} alt="" className="h-full w-full object-cover" />
                <div className="absolute left-3 top-3 flex gap-2">
                  <StatusBadge status={c.type} />
                  {c.featured ? <Badge tone="gold">Featured</Badge> : null}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-nsi-teal">{c.category}</p>
                <h2 className="mt-1 font-display text-lg font-semibold leading-snug">{c.name}</h2>
                <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">{c.shortDescription}</p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <div><span className="block text-slate-400">Duration</span>{c.duration}</div>
                  <div><span className="block text-slate-400">Fees</span>{inr(c.fees)}</div>
                  <div className="col-span-2"><span className="block text-slate-400">Eligibility</span>{c.eligibility}</div>
                </dl>
                <div className="mt-4 flex gap-2">
                  <Button href={`/courses/${c.slug}`} variant="outline" className="flex-1">Details</Button>
                  <Button href={`/admission/apply?course=${c.slug}`} className="flex-1">Apply</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button href="/compare" variant="ghost">Compare two courses</Button>
        </div>
      </div>
    </PublicShell>
  );
}
