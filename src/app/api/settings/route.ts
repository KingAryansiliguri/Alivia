import { db } from "@/lib/db";
import { json, withAuth } from "@/lib/api";
import { writeAudit } from "@/lib/auth";

export async function GET() {
  const settings = await db.setting.findMany();
  return json({ settings: Object.fromEntries(settings.map((s) => [s.key, s.value])) });
}

export async function PATCH(req: Request) {
  const { user, res } = await withAuth(["ADMIN"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  for (const [key, value] of Object.entries(body)) {
    await db.setting.upsert({
      where: { key },
      update: { value: String(value) },
      create: { key, value: String(value) },
    });
  }
  await writeAudit(user.id, "UPDATE", "Setting");
  return json({ ok: true });
}
