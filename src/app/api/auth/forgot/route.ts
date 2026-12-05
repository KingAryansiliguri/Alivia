import { z } from "zod";
import { db } from "@/lib/db";
import { fail, json, randomToken } from "@/lib/api";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = z.object({ email: z.string().email() }).safeParse(body);
  if (!parsed.success) return fail("Enter a valid email.");
  const user = await db.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user) return json({ message: "If this email is registered, a reset link has been created." });
  const token = randomToken(32);
  await db.passwordReset.create({
    data: {
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 1000 * 60 * 30),
    },
  });
  return json({
    message: "Reset created. In production this is emailed. The demo returns a token so you can finish the flow.",
    token,
  });
}
