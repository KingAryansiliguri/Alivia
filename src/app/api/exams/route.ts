import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT", "TEACHER", "ADMIN"]);
  if (!user) return res;
  const where = user.role === "STUDENT" && user.student?.courseId ? { courseId: user.student.courseId } : {};
  const exams = await db.exam.findMany({
    where: { ...where, isPublished: true },
    include: {
      course: true,
      attempts: user.student ? { where: { studentId: user.student.id } } : true,
    },
    orderBy: { createdAt: "desc" },
  });
  const sanitized = exams.map((e) => {
    if (user.role === "STUDENT") {
      const qs = e.questions ? JSON.parse(e.questions) : [];
      return { ...e, questions: qs.map(({ answer: _a, ...rest }: { answer?: number }) => rest) };
    }
    return e;
  });
  return json({ exams: sanitized });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["TEACHER", "ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.title || !body.courseId) return fail("Title and course are required.");
  const exam = await db.exam.create({
    data: {
      title: body.title,
      type: body.type || "MCQ",
      durationMin: Number(body.durationMin || 20),
      totalMarks: Number(body.totalMarks || 100),
      passingMarks: Number(body.passingMarks || 40),
      startAt: body.startAt ? new Date(body.startAt) : new Date(),
      endAt: body.endAt ? new Date(body.endAt) : new Date(Date.now() + 14 * 86400000),
      questions: JSON.stringify(body.questions || []),
      courseId: body.courseId,
      teacherId: user.teacher?.id,
    },
  });
  return json({ exam }, 201);
}
