import { db } from "@/lib/db";
import { json, withAuth } from "@/lib/api";

export async function GET() {
  const { user, res } = await withAuth();
  if (!user) return res;
  const notifications = await db.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return json({ notifications });
}

export async function PATCH() {
  const { user, res } = await withAuth();
  if (!user) return res;
  await db.notification.updateMany({ where: { userId: user.id }, data: { isRead: true } });
  return json({ ok: true });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["ADMIN", "STAFF"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (body.broadcast) {
    const users = await db.user.findMany({
      where: body.role ? { role: body.role } : undefined,
      select: { id: true },
    });
    await db.notification.createMany({
      data: users.map((u) => ({
        userId: u.id,
        title: body.title,
        body: body.body,
        type: body.type || "INFO",
        link: body.link,
      })),
    });
    return json({ ok: true, count: users.length });
  }
  return json({ ok: false });
}
