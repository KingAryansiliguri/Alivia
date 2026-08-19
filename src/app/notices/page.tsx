import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function NoticesPage() {
  const notices = await db.notice.findMany({
    where: { audience: { in: ["ALL", "STUDENT"] } },
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
  });
  return (
    <PublicShell>
      <div className="nsi-container max-w-3xl py-12">
        <p className="nsi-kicker">Announcements</p>
        <h1 className="nsi-title mt-1">Institute notices</h1>
        <div className="mt-8 space-y-4">
          {notices.map((n) => (
            <article key={n.id} className="nsi-card p-5">
              <div className="flex flex-wrap gap-2">
                {n.isPinned ? <Badge tone="gold">Pinned</Badge> : null}
                <Badge tone="blue">{n.category || "General"}</Badge>
                <span className="text-xs text-slate-400">{formatDate(n.createdAt)}</span>
              </div>
              <h2 className="mt-2 font-display text-xl">{n.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{n.content}</p>
            </article>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
