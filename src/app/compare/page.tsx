import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";
import { inr } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export default async function ComparePage({ searchParams }: { searchParams: { a?: string; b?: string } }) {
  const courses = await db.course.findMany({ where: { isActive: true }, orderBy: { name: "asc" } });
  const a = courses.find((c) => c.slug === searchParams.a) || courses[0];
  const b = courses.find((c) => c.slug === searchParams.b) || courses[2] || courses[1];
  const pair = [a, b].filter(Boolean);

  return (
    <PublicShell>
      <div className="nsi-container py-12">
        <p className="nsi-kicker">Decide with clarity</p>
        <h1 className="nsi-title mt-1">Compare courses</h1>
        <form className="mt-6 flex flex-wrap gap-3">
          <select name="a" defaultValue={a?.slug} className="nsi-input max-w-xs">
            {courses.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
          <select name="b" defaultValue={b?.slug} className="nsi-input max-w-xs">
            {courses.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
          <Button type="submit">Compare</Button>
        </form>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr>
                <th className="p-3 text-left"> </th>
                {pair.map((c) => (
                  <th key={c.id} className="p-3 text-left font-display text-lg">{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Category", ...pair.map((c) => c.category)],
                ["Duration", ...pair.map((c) => c.duration)],
                ["Mode", ...pair.map((c) => c.type)],
                ["Fees", ...pair.map((c) => inr(c.fees))],
                ["Eligibility", ...pair.map((c) => c.eligibility || "—")],
                ["Certification", ...pair.map((c) => c.certification || "—")],
                ["Internship", ...pair.map((c) => c.internship || "—")],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-nsi-mist dark:border-white/10">
                  {row.map((cell, i) => (
                    <td key={i} className="p-3 align-top">{cell}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-nsi-mist">
                <td />
                {pair.map((c) => (
                  <td key={c.id} className="p-3">
                    <Button href={`/admission/apply?course=${c.slug}`}>Apply</Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </PublicShell>
  );
}
