import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT"]);
  if (!user) return res;
  const student = await db.student.findUnique({
    where: { userId: user.id },
    include: {
      course: true,
      feeAccount: { include: { installments: true, payments: { orderBy: { createdAt: "desc" } } } },
      enrollments: true,
      certificates: { include: { course: true } },
    },
  });
  if (!student) return fail("Student profile not found", 404);

  const courseId = student.courseId || undefined;
  const [sessions, attendance, assignments, exams, notices, materials] = await Promise.all([
    db.classSession.findMany({
      where: { courseId, date: { gte: new Date(Date.now() - 86400000) } },
      orderBy: { date: "asc" },
      take: 6,
      include: { teacher: { include: { user: true } } },
    }),
    db.attendance.findMany({ where: { studentId: student.id }, include: { session: true } }),
    db.assignment.findMany({
      where: { courseId },
      include: { submissions: { where: { studentId: student.id } } },
      orderBy: { dueDate: "asc" },
    }),
    db.exam.findMany({
      where: { courseId, isPublished: true },
      include: { attempts: { where: { studentId: student.id } } },
      orderBy: { startAt: "asc" },
    }),
    db.notice.findMany({
      where: { audience: { in: ["ALL", "STUDENT"] } },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      take: 5,
    }),
    db.material.findMany({ where: { courseId, isPublished: true }, orderBy: { createdAt: "desc" }, take: 8 }),
  ]);

  const present = attendance.filter((a) => a.status === "PRESENT" || a.status === "LATE").length;
  const pct = attendance.length ? Math.round((present / attendance.length) * 100) : 0;

  return json({
    student,
    user: { name: user.name, email: user.email, photo: user.photo, role: user.role },
    attendance: { total: attendance.length, present, absent: attendance.length - present, pct, rows: attendance },
    upcomingClasses: sessions,
    assignments,
    exams,
    notices,
    materials,
    progress: student.enrollments[0]?.progress || 0,
  });
}
