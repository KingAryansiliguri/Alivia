import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function GET(req: Request) {
  const { user, res } = await withAuth(["STUDENT", "TEACHER", "ADMIN", "STAFF"]);
  if (!user) return res;
  const sessionId = new URL(req.url).searchParams.get("sessionId");
  if (user.role === "STUDENT" && user.student) {
    const rows = await db.attendance.findMany({
      where: { studentId: user.student.id },
      include: { session: { include: { course: true } } },
      orderBy: { markedAt: "desc" },
    });
    return json({ rows });
  }
  if (sessionId) {
    const rows = await db.attendance.findMany({
      where: { sessionId },
      include: { student: { include: { user: true } } },
    });
    return json({ rows });
  }
  const rows = await db.attendance.findMany({
    include: { student: { include: { user: true } }, session: true },
    take: 200,
    orderBy: { markedAt: "desc" },
  });
  return json({ rows });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["TEACHER", "ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  const { sessionId, marks } = body as {
    sessionId: string;
    marks: { studentId: string; status: string }[];
  };
  if (!sessionId || !Array.isArray(marks)) return fail("Session and attendance marks are required.");
  const teacherId = user.teacher?.id;
  for (const m of marks) {
    await db.attendance.upsert({
      where: { studentId_sessionId: { studentId: m.studentId, sessionId } },
      update: { status: m.status, markedById: teacherId, markedAt: new Date() },
      create: { studentId: m.studentId, sessionId, status: m.status, markedById: teacherId },
    });
  }
  await writeAudit(user.id, "MARK", "Attendance", sessionId, { count: marks.length });
  return json({ ok: true });
}
