import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await db.event.findMany({ orderBy: { date: "asc" } });
  return (
    <PublicShell>
      <div className="nsi-container py-12">
        <p className="nsi-kicker">Campus calendar</p>
        <h1 className="nsi-title mt-1">Events</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {events.map((e) => (
            <article key={e.id} className="nsi-card overflow-hidden">
              {e.image ? <img src={e.image} alt="" className="h-44 w-full object-cover" /> : null}
              <div className="p-5">
                <p className="text-xs font-semibold text-nsi-teal">{formatDate(e.date)} · {e.venue}</p>
                <h2 className="mt-1 font-display text-2xl">{e.title}</h2>
                <p className="mt-2 text-sm text-slate-500">{e.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
