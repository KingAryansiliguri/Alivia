import { z } from "zod";
import { db } from "@/lib/db";
import { applicationNumber } from "@/lib/utils";
import { fail, json, withAuth } from "@/lib/api";
import { getCurrentUser, writeAudit } from "@/lib/auth";

const schema = z.object({
  courseId: z.string(),
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  dob: z.string().optional(),
  gender: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  pincode: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  qualification: z.string().optional(),
  lastInstitution: z.string().optional(),
  yearOfPassing: z.string().optional(),
  percentage: z.string().optional(),
  photoUrl: z.string().optional(),
  signatureUrl: z.string().optional(),
  documents: z.string().optional(),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const applicationNo = searchParams.get("applicationNo");
  if (applicationNo) {
    const admission = await db.admission.findUnique({
      where: { applicationNo },
      include: { course: true },
    });
    return json({ admission });
  }
  const { user, res } = await withAuth(["ADMIN", "STAFF", "COUNSELLOR"]);
  if (!user) return res;
  const status = searchParams.get("status") || undefined;
  const admissions = await db.admission.findMany({
    where: status ? { status } : undefined,
    include: { course: true },
    orderBy: { createdAt: "desc" },
  });
  return json({ admissions });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail("Please complete course, name, email and mobile.");
  const course = await db.course.findUnique({ where: { id: parsed.data.courseId } });
  if (!course) return fail("Selected course was not found.");
  const session = await getCurrentUser();
  const admission = await db.admission.create({
    data: {
      ...parsed.data,
      applicationNo: applicationNumber(),
      userId: session?.id,
      status: "PENDING",
    },
    include: { course: true },
  });
  if (session) {
    await db.notification.create({
      data: {
        userId: session.id,
        title: "Application submitted",
        body: `Your application ${admission.applicationNo} for ${course.name} is under review.`,
        type: "ADMISSION",
        link: "/admission/track",
      },
    });
  }
  await writeAudit(session?.id || null, "CREATE", "Admission", admission.id, {
    applicationNo: admission.applicationNo,
  });
  return json({ admission }, 201);
}
