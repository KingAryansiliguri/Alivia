import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function StaffPage() {
  const staff = await db.staff.findMany({ include: { user: true } });
  return (
    <div>
      <h1 className="font-display text-3xl">Staff directory</h1>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {staff.map((s) => (
          <div key={s.id} className="nsi-card p-4">
            <p className="font-semibold">{s.user.name}</p>
            <p className="text-sm text-slate-500">{s.designation} · {s.department}</p>
            <p className="text-xs text-slate-400">{s.employeeId} · {s.user.email} · {s.user.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
