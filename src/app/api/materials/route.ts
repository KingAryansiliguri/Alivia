import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT", "TEACHER", "ADMIN"]);
  if (!user) return res;
  const courseId = user.role === "STUDENT" ? user.student?.courseId : undefined;
  const materials = await db.material.findMany({
    where: {
      isPublished: true,
      ...(courseId ? { courseId } : {}),
    },
    include: { course: true, teacher: { include: { user: true } } },
    orderBy: { createdAt: "desc" },
  });
  return json({ materials });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["TEACHER", "ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.title || !body.courseId || !body.url) return fail("Title, course and file/url are required.");
  const material = await db.material.create({
    data: {
      title: body.title,
      description: body.description,
      type: body.type || "PDF",
      url: body.url,
      module: body.module,
      duration: body.duration,
      courseId: body.courseId,
      teacherId: user.teacher?.id,
    },
  });
  await writeAudit(user.id, "UPLOAD", "Material", material.id);
  return json({ material }, 201);
}
