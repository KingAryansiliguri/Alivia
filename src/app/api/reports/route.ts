import { db } from "@/lib/db";
import { json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["ADMIN", "STAFF"]);
  if (!user) return res;
  const [students, fees, exams, attendance, admissions] = await Promise.all([
    db.student.findMany({ include: { user: true, course: true } }),
    db.feeAccount.findMany({ include: { student: { include: { user: true } }, course: true } }),
    db.examAttempt.findMany({ include: { exam: true, student: { include: { user: true } } } }),
    db.attendance.groupBy({ by: ["status"], _count: true }),
    db.admission.groupBy({ by: ["status"], _count: true }),
  ]);
  return json({
    students: students.length,
    feeRows: fees,
    examRows: exams,
    attendance,
    admissions,
  });
}
