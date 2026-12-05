import { db } from "@/lib/db";
import { json } from "@/lib/api";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") || "";
  if (!q) return json({ certificate: null });
  const certificate = await db.certificate.findFirst({
    where: { OR: [{ certNo: q }, { verifyToken: q }] },
    include: { student: { include: { user: true } }, course: true },
  });
  return json({ certificate });
}
