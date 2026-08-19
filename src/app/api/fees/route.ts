import { db } from "@/lib/db";
import { json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth(["STUDENT", "ADMIN", "STAFF"]);
  if (!user) return res;
  if (user.role === "STUDENT") {
    const student = await db.student.findUnique({
      where: { userId: user.id },
      include: {
        feeAccount: { include: { installments: true, payments: { orderBy: { createdAt: "desc" } }, course: true } },
        course: true,
      },
    });
    return json({ account: student?.feeAccount || null, student });
  }
  const accounts = await db.feeAccount.findMany({
    include: { student: { include: { user: true } }, course: true, payments: true, installments: true },
    orderBy: { dueAmount: "desc" },
  });
  return json({ accounts });
}
