import { db } from "@/lib/db";
import { json } from "@/lib/api";

export async function GET(req: Request) {
  const type = new URL(req.url).searchParams.get("type");
  if (type === "events") return json({ events: await db.event.findMany({ orderBy: { date: "asc" } }) });
  if (type === "gallery") return json({ gallery: await db.galleryItem.findMany({ orderBy: { createdAt: "desc" } }) });
  if (type === "faqs") return json({ faqs: await db.fAQ.findMany({ orderBy: { sortOrder: "asc" } }) });
  if (type === "testimonials") return json({ testimonials: await db.testimonial.findMany() });
  return json({
    events: await db.event.findMany({ orderBy: { date: "asc" } }),
    gallery: await db.galleryItem.findMany(),
    faqs: await db.fAQ.findMany({ orderBy: { sortOrder: "asc" } }),
    testimonials: await db.testimonial.findMany(),
  });
}
