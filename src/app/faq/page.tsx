import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const faqs = await db.fAQ.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <PublicShell>
      <div className="nsi-container max-w-3xl py-12">
        <p className="nsi-kicker">Help</p>
        <h1 className="nsi-title mt-1">Frequently asked questions</h1>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.id} className="nsi-card group p-4">
              <summary className="cursor-pointer list-none font-semibold">
                <span className="mr-2 text-xs text-nsi-teal">{f.category}</span>
                {f.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
