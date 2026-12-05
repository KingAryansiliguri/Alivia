import { z } from "zod";
import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { receiptNumber, txnId } from "@/lib/utils";
import { writeAudit } from "@/lib/auth";

const schema = z.object({
  installmentId: z.string().optional(),
  amount: z.number().positive(),
  method: z.string().default("UPI"),
});

export async function POST(req: Request) {
  const { user, res } = await withAuth(["STUDENT", "ADMIN", "STAFF"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail("Enter a valid amount.");

  let student = user.student;
  if (!student && body.studentId) {
    student = await db.student.findUnique({ where: { id: body.studentId } });
  }
  if (!student) return fail("Student fee account not found.");

  const account = await db.feeAccount.findUnique({
    where: { studentId: student.id },
    include: { installments: true },
  });
  if (!account) return fail("No fee account on file.");
  if (parsed.data.amount > account.dueAmount) return fail("Amount exceeds due balance.");

  const payment = await db.payment.create({
    data: {
      feeAccountId: account.id,
      amount: parsed.data.amount,
      method: parsed.data.method,
      txnId: txnId(),
      receiptNo: receiptNumber(),
      status: "SUCCESS",
      gateway: "MOCK",
      note: "Sandbox payment — replace with Razorpay/Cashfree in production.",
    },
  });

  if (parsed.data.installmentId) {
    await db.installment.update({
      where: { id: parsed.data.installmentId },
      data: { status: "PAID", paidAt: new Date() },
    });
  }

  const paidAmount = account.paidAmount + parsed.data.amount;
  const dueAmount = account.totalAmount - paidAmount;
  await db.feeAccount.update({
    where: { id: account.id },
    data: {
      paidAmount,
      dueAmount,
      status: dueAmount <= 0 ? "PAID" : "PARTIAL",
    },
  });

  await db.notification.create({
    data: {
      userId: user.id,
      title: "Payment confirmed",
      body: `Receipt ${payment.receiptNo} for ₹${parsed.data.amount} is ready to download.`,
      type: "FEE",
      link: "/student/fees",
    },
  });
  await writeAudit(user.id, "PAY", "Payment", payment.id, { amount: parsed.data.amount });
  return json({ payment });
}
