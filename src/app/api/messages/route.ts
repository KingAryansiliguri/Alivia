import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function GET(req: Request) {
  const { user, res } = await withAuth();
  if (!user) return res;
  const peer = new URL(req.url).searchParams.get("peer");
  if (peer) {
    const messages = await db.message.findMany({
      where: {
        OR: [
          { fromId: user.id, toId: peer },
          { fromId: peer, toId: user.id },
        ],
      },
      orderBy: { createdAt: "asc" },
    });
    await db.message.updateMany({ where: { fromId: peer, toId: user.id }, data: { isRead: true } });
    return json({ messages });
  }
  const messages = await db.message.findMany({
    where: { OR: [{ fromId: user.id }, { toId: user.id }] },
    include: { from: true, to: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return json({ messages });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth();
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.toId || !body.content) return fail("Recipient and message are required.");
  const message = await db.message.create({
    data: { fromId: user.id, toId: body.toId, content: String(body.content).slice(0, 2000) },
  });
  return json({ message }, 201);
}
