import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { user, res } = await withAuth(["ADMIN", "STAFF", "COUNSELLOR"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  const status = body.status as string | undefined;
  const admission = await db.admission.update({
    where: { id: params.id },
    data: {
      status: status || undefined,
      remarks: body.remarks,
      reviewedBy: user.id,
      reviewedAt: new Date(),
    },
    include: { course: true },
  });

  if (status === "APPROVED") {
    const existing = await db.user.findUnique({ where: { email: admission.email.toLowerCase() } });
    if (existing && !existing.student) {
      const count = await db.student.count();
      await db.student.create({
        data: {
          userId: existing.id,
          studentId: `NSI${new Date().getFullYear()}${String(count + 30).padStart(4, "0")}`,
          referralCode: `NSI${admission.fullName.replace(/\s+/g, "").slice(0, 6).toUpperCase()}${count}`,
          courseId: admission.courseId,
          status: "ACTIVE",
          admissionDate: new Date(),
          city: admission.city,
          parentName: admission.parentName,
          parentPhone: admission.parentPhone,
        },
      });
    }
    if (existing) {
      await db.notification.create({
        data: {
          userId: existing.id,
          title: "Admission approved",
          body: `Congratulations. Application ${admission.applicationNo} is approved. Please pay fees to confirm your seat.`,
          type: "ADMISSION",
          link: "/student/fees",
        },
      });
    }
  }
  await writeAudit(user.id, status || "UPDATE", "Admission", admission.id, body);
  return json({ admission });
}
