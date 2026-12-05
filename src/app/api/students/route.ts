import { db } from "@/lib/db";
import { json, withAuth } from "@/lib/api";

export async function GET(req: Request) {
  const { user, res } = await withAuth(["ADMIN", "STAFF", "TEACHER", "COUNSELLOR"]);
  if (!user) return res;
  const q = new URL(req.url).searchParams.get("q") || "";
  const students = await db.student.findMany({
    where: q
      ? {
          OR: [
            { studentId: { contains: q } },
            { user: { name: { contains: q } } },
            { user: { email: { contains: q } } },
          ],
        }
      : undefined,
    include: { user: true, course: true, feeAccount: true },
    orderBy: { studentId: "asc" },
  });
  return json({ students });
}
