import { db } from "@/lib/db";
import { certNumber } from "@/lib/utils";
import { fail, json, randomToken, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT", "ADMIN", "STAFF"]);
  if (!user) return res;
  const where = user.role === "STUDENT" && user.student ? { studentId: user.student.id } : {};
  const certificates = await db.certificate.findMany({
    where,
    include: { student: { include: { user: true } }, course: true },
    orderBy: { issueDate: "desc" },
  });
  return json({ certificates });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["ADMIN", "STAFF"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.studentId || !body.courseId) return fail("Student and course are required.");
  const cert = await db.certificate.create({
    data: {
      studentId: body.studentId,
      courseId: body.courseId,
      certNo: body.certNo || certNumber(),
      duration: body.duration,
      grade: body.grade,
      verifyToken: randomToken(18),
    },
    include: { student: { include: { user: true } }, course: true },
  });
  const student = await db.student.findUnique({ where: { id: body.studentId } });
  if (student) {
    await db.notification.create({
      data: {
        userId: student.userId,
        title: "Certificate issued",
        body: `Certificate ${cert.certNo} is now available in your portal.`,
        type: "CERTIFICATE",
        link: "/student/certificates",
      },
    });
  }
  await writeAudit(user.id, "ISSUE", "Certificate", cert.id);
  return json({ certificate: cert }, 201);
}
