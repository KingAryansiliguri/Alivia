import { cookies } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { COOKIE, hashPassword, signToken, writeAudit } from "@/lib/auth";
import { fail, json } from "@/lib/api";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  password: z.string().min(8),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail("Please complete name, email, phone and an 8+ character password.");
  const email = parsed.data.email.toLowerCase();
  const exists = await db.user.findUnique({ where: { email } });
  if (exists) return fail("An account with this email already exists.");
  const count = await db.student.count();
  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email,
      phone: parsed.data.phone,
      passwordHash: await hashPassword(parsed.data.password),
      role: "STUDENT",
      student: {
        create: {
          studentId: `NSI${new Date().getFullYear()}${String(count + 20).padStart(4, "0")}`,
          referralCode: `NSI${parsed.data.name.replace(/\s+/g, "").slice(0, 8).toUpperCase()}${count + 1}`,
          status: "APPLICANT",
          city: "Siliguri",
          state: "West Bengal",
        },
      },
    },
    include: { student: true },
  });
  const token = await signToken({ sub: user.id, role: user.role, email: user.email, name: user.name });
  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  await writeAudit(user.id, "REGISTER", "User", user.id);
  const { passwordHash: _, ...safe } = user;
  return json({ user: safe }, 201);
}
