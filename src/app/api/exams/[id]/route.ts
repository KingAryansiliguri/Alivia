import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { gradeFrom } from "@/lib/utils";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["STUDENT", "TEACHER", "ADMIN"]);
  if (!user) return res;
  const exam = await db.exam.findUnique({
    where: { id: params.id },
    include: { course: true, attempts: user.student ? { where: { studentId: user.student.id } } : true },
  });
  if (!exam) return fail("Exam not found", 404);
  const questions = exam.questions ? JSON.parse(exam.questions) : [];
  const forStudent = user.role === "STUDENT" ? questions.map(({ answer: _a, ...q }: { answer?: number }) => q) : questions;
  return json({ exam: { ...exam, questions: forStudent } });
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["STUDENT"]);
  if (!user || !user.student) return res || fail("Students only", 403);
  const body = await req.json().catch(() => ({}));
  const action = body.action || "start";
  const exam = await db.exam.findUnique({ where: { id: params.id } });
  if (!exam) return fail("Exam not found", 404);

  if (action === "start") {
    const attempt = await db.examAttempt.upsert({
      where: { examId_studentId: { examId: exam.id, studentId: user.student.id } },
      update: {},
      create: { examId: exam.id, studentId: user.student.id, status: "IN_PROGRESS" },
    });
    return json({ attempt });
  }

  const questions: { id: string; answer: number; marks: number }[] = exam.questions ? JSON.parse(exam.questions) : [];
  const answers = body.answers || {};
  let score = 0;
  for (const q of questions) {
    if (Number(answers[q.id]) === Number(q.answer)) score += q.marks || 0;
  }
  const percentage = exam.totalMarks ? Math.round((score / exam.totalMarks) * 100) : 0;
  const attempt = await db.examAttempt.upsert({
    where: { examId_studentId: { examId: exam.id, studentId: user.student.id } },
    update: {
      answers: JSON.stringify(answers),
      score,
      percentage,
      grade: gradeFrom(percentage),
      submittedAt: new Date(),
      status: "GRADED",
    },
    create: {
      examId: exam.id,
      studentId: user.student.id,
      answers: JSON.stringify(answers),
      score,
      percentage,
      grade: gradeFrom(percentage),
      submittedAt: new Date(),
      status: "GRADED",
    },
  });
  return json({ attempt });
}
