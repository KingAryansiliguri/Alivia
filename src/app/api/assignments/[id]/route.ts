import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["STUDENT"]);
  if (!user || !user.student) return res || fail("Students only", 403);
  const body = await req.json().catch(() => ({}));
  const submission = await db.assignmentSubmission.upsert({
    where: { assignmentId_studentId: { assignmentId: params.id, studentId: user.student.id } },
    update: { content: body.content, fileUrl: body.fileUrl, status: "SUBMITTED", submittedAt: new Date() },
    create: {
      assignmentId: params.id,
      studentId: user.student.id,
      content: body.content,
      fileUrl: body.fileUrl,
    },
  });
  return json({ submission });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["TEACHER", "ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (body.submissionId) {
    const graded = await db.assignmentSubmission.update({
      where: { id: body.submissionId },
      data: { marks: Number(body.marks), feedback: body.feedback, status: "GRADED" },
    });
    return json({ submission: graded });
  }
  return fail("Nothing to update");
}
