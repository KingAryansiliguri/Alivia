import { z } from "zod";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { fail, json } from "@/lib/api";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = z.object({ token: z.string().min(8), password: z.string().min(8) }).safeParse(body);
  if (!parsed.success) return fail("Token and a new password (8+ characters) are required.");
  const row = await db.passwordReset.findUnique({ where: { token: parsed.data.token } });
  if (!row || row.used || row.expiresAt < new Date()) return fail("This reset link is invalid or expired.");
  await db.user.update({
    where: { id: row.userId },
    data: { passwordHash: await hashPassword(parsed.data.password) },
  });
  await db.passwordReset.update({ where: { id: row.id }, data: { used: true } });
  return json({ message: "Password updated. You can now login." });
}
