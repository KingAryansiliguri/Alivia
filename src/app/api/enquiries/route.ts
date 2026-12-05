import { z } from "zod";
import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email().optional().or(z.literal("")),
  course: z.string().optional(),
  message: z.string().optional(),
});

export async function GET() {
  const { user, res } = await withAuth(["ADMIN", "STAFF", "COUNSELLOR"]);
  if (!user) return res;
  const enquiries = await db.enquiry.findMany({ orderBy: { createdAt: "desc" } });
  return json({ enquiries });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail("Please share your name and a working mobile number.");
  const enquiry = await db.enquiry.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || undefined,
      course: parsed.data.course,
      message: parsed.data.message,
    },
  });
  return json({ enquiry }, 201);
}

export async function PATCH(req: Request) {
  const { user, res } = await withAuth(["ADMIN", "STAFF", "COUNSELLOR"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  const enquiry = await db.enquiry.update({
    where: { id: body.id },
    data: { status: body.status, assignedTo: user.id },
  });
  return json({ enquiry });
}
