import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function GET() {
  const notices = await db.notice.findMany({
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
  });
  return json({ notices });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["ADMIN", "STAFF", "TEACHER"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  if (!body.title || !body.content) return fail("Title and content are required.");
  const notice = await db.notice.create({
    data: {
      title: body.title,
      content: body.content,
      audience: body.audience || "ALL",
      priority: body.priority || "NORMAL",
      category: body.category,
      isPinned: Boolean(body.isPinned),
    },
  });
  await writeAudit(user.id, "CREATE", "Notice", notice.id);
  return json({ notice }, 201);
}
