import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["TEACHER"]);
  if (!user) return res;
  const teacher = await db.teacher.findUnique({
    where: { userId: user.id },
    include: { courses: { include: { course: true } } },
  });
  if (!teacher) return fail("Faculty profile not found", 404);
  const courseIds = teacher.courses.map((c) => c.courseId);
  const [students, sessions, assignments, exams, notices] = await Promise.all([
    db.student.findMany({
      where: { courseId: { in: courseIds } },
      include: { user: true, course: true },
      orderBy: { studentId: "asc" },
    }),
    db.classSession.findMany({
      where: { teacherId: teacher.id },
      orderBy: { date: "asc" },
      include: { course: true, attendances: true },
    }),
    db.assignment.findMany({ where: { teacherId: teacher.id }, include: { submissions: true, course: true } }),
    db.exam.findMany({ where: { teacherId: teacher.id }, include: { attempts: true, course: true } }),
    db.notice.findMany({
      where: { audience: { in: ["ALL", "TEACHER"] } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);
  return json({ teacher, user: { name: user.name, email: user.email }, students, sessions, assignments, exams, notices });
}
