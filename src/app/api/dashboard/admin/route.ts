import { db } from "@/lib/db";
import { json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["ADMIN", "STAFF", "COUNSELLOR"]);
  if (!user) return res;

  const [students, teachers, courses, admissions, fees, payments, attendance] = await Promise.all([
    db.student.count(),
    db.teacher.count(),
    db.course.count({ where: { isActive: true } }),
    db.admission.findMany(),
    db.feeAccount.findMany(),
    db.payment.findMany({ orderBy: { createdAt: "asc" } }),
    db.attendance.findMany(),
  ]);

  const pending = admissions.filter((a) => ["PENDING", "UNDER_REVIEW"].includes(a.status)).length;
  const collected = fees.reduce((s, f) => s + f.paidAmount, 0);
  const outstanding = fees.reduce((s, f) => s + f.dueAmount, 0);
  const present = attendance.filter((a) => a.status !== "ABSENT").length;
  const attPct = attendance.length ? Math.round((present / attendance.length) * 100) : 0;

  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const label = d.toLocaleString("en-IN", { month: "short" });
    const monthAdmissions = admissions.filter((a) => {
      const x = new Date(a.createdAt);
      return `${x.getFullYear()}-${x.getMonth()}` === key;
    }).length;
    const monthRev = payments
      .filter((p) => {
        const x = new Date(p.createdAt);
        return `${x.getFullYear()}-${x.getMonth()}` === key;
      })
      .reduce((s, p) => s + p.amount, 0);
    return { label, admissions: monthAdmissions, revenue: monthRev };
  });

  const recentAdmissions = await db.admission.findMany({
    include: { course: true },
    orderBy: { createdAt: "desc" },
    take: 6,
  });
  const audit = await db.auditLog.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  return json({
    kpis: {
      students,
      teachers,
      courses,
      pending,
      newAdmissions: admissions.filter((a) => Date.now() - new Date(a.createdAt).getTime() < 1000 * 60 * 60 * 24 * 30).length,
      collected,
      outstanding,
      attPct,
    },
    months,
    recentAdmissions,
    audit,
  });
}
