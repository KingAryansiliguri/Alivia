import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const items = await db.galleryItem.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <PublicShell>
      <div className="nsi-container py-12">
        <p className="nsi-kicker">Life at NSI</p>
        <h1 className="nsi-title mt-1">Gallery</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((g) => (
            <figure key={g.id} className="nsi-card overflow-hidden">
              <img src={g.image} alt={g.title} className="h-52 w-full object-cover" />
              <figcaption className="p-3 text-sm font-semibold">{g.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
