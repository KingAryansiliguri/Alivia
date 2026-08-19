import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const course = await db.course.findFirst({
    where: { OR: [{ id: params.id }, { slug: params.id }] },
    include: { teachers: { include: { teacher: { include: { user: true } } } } },
  });
  if (!course) return fail("Course not found", 404);
  return json({ course });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["ADMIN", "STAFF"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  const data: Record<string, unknown> = { ...body };
  for (const key of ["careerOpportunities", "syllabus", "highlights"]) {
    if (data[key] && typeof data[key] !== "string") data[key] = JSON.stringify(data[key]);
  }
  delete data.id;
  const course = await db.course.update({ where: { id: params.id }, data });
  await writeAudit(user.id, "UPDATE", "Course", course.id, body);
  return json({ course });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["ADMIN"]);
  if (!user) return res;
  const course = await db.course.update({ where: { id: params.id }, data: { isActive: false } });
  await writeAudit(user.id, "ARCHIVE", "Course", course.id);
  return json({ ok: true });
}
