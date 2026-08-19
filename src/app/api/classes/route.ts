import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT", "TEACHER", "ADMIN"]);
  if (!user) return res;
  const where =
    user.role === "STUDENT" && user.student?.courseId
      ? { courseId: user.student.courseId }
      : user.role === "TEACHER" && user.teacher
        ? { teacherId: user.teacher.id }
        : {};
  const sessions = await db.classSession.findMany({
    where,
    include: { course: true, teacher: { include: { user: true } } },
    orderBy: { date: "asc" },
  });
  return json({ sessions });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["TEACHER", "ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.title || !body.courseId || !body.date) return fail("Title, course and date are required.");
  const session = await db.classSession.create({
    data: {
      title: body.title,
      topic: body.topic,
      courseId: body.courseId,
      teacherId: user.teacher?.id,
      date: new Date(body.date),
      startTime: body.startTime || "10:00",
      endTime: body.endTime || "11:30",
      mode: body.mode || "OFFLINE",
      room: body.room,
      meetingLink: body.meetingLink,
    },
  });
  return json({ session }, 201);
}
