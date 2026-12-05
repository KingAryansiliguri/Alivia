import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { COOKIE, signToken, verifyPassword, writeAudit } from "@/lib/auth";
import { fail, json } from "@/lib/api";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail("Enter a valid email and password.");
  const user = await db.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
    include: { student: true, teacher: true, staff: true },
  });
  if (!user || !user.isActive) return fail("Invalid email or password.", 401);
  const ok = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!ok) return fail("Invalid email or password.", 401);
  const token = await signToken({
    sub: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
  });
  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await writeAudit(user.id, "LOGIN", "User", user.id);
  const { passwordHash: _, ...safe } = user;
  return json({ user: safe });
}
