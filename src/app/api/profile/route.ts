import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";

export async function PATCH(req: Request) {
  const { user, res } = await withAuth();
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  await db.user.update({
    where: { id: user.id },
    data: {
      name: body.name || undefined,
      phone: body.phone || undefined,
      photo: body.photo || undefined,
      locale: body.locale || undefined,
      theme: body.theme || undefined,
    },
  });
  if (user.student && body.student) {
    await db.student.update({
      where: { id: user.student.id },
      data: {
        address: body.student.address,
        city: body.student.city,
        parentName: body.student.parentName,
        parentPhone: body.student.parentPhone,
        bloodGroup: body.student.bloodGroup,
        emergencyPhone: body.student.emergencyPhone,
      },
    });
  }
  return json({ ok: true });
}
