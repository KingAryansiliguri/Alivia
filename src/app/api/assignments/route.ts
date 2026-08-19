import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT", "TEACHER", "ADMIN"]);
  if (!user) return res;
  const where = user.role === "STUDENT" && user.student?.courseId ? { courseId: user.student.courseId } : {};
  const assignments = await db.assignment.findMany({
    where,
    include: {
      course: true,
      submissions: user.student ? { where: { studentId: user.student.id } } : true,
    },
    orderBy: { dueDate: "asc" },
  });
  return json({ assignments });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["TEACHER", "ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.title || !body.courseId || !body.dueDate) return fail("Title, course and due date are required.");
  const assignment = await db.assignment.create({
    data: {
      title: body.title,
      description: body.description,
      dueDate: new Date(body.dueDate),
      maxMarks: Number(body.maxMarks || 100),
      courseId: body.courseId,
      teacherId: user.teacher?.id,
      attachment: body.attachment,
    },
  });
  return json({ assignment }, 201);
}
