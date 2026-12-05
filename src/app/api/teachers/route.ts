import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { hashPassword, writeAudit } from "@/lib/auth";

export async function GET() {
  const { user, res } = await withAuth(["ADMIN", "STAFF"]);
  if (!user) return res;
  const teachers = await db.teacher.findMany({
    include: { user: true, courses: { include: { course: true } } },
    orderBy: { employeeId: "asc" },
  });
  return json({ teachers });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.name || !body.email) return fail("Name and email are required.");
  const count = await db.teacher.count();
  const created = await db.user.create({
    data: {
      name: body.name,
      email: String(body.email).toLowerCase(),
      phone: body.phone,
      passwordHash: await hashPassword(body.password || "Nsi@Teach2026"),
      role: "TEACHER",
      teacher: {
        create: {
          employeeId: body.employeeId || `NSI-FAC-${String(count + 10).padStart(3, "0")}`,
          department: body.department,
          specialization: body.specialization,
          qualification: body.qualification,
          experienceYears: Number(body.experienceYears || 0),
          joiningDate: new Date(),
          bio: body.bio,
        },
      },
    },
    include: { teacher: true },
  });
  await writeAudit(user.id, "CREATE", "Teacher", created.id);
  return json({ teacher: created }, 201);
}
