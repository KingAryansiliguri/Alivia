"use client";

import { useEffect, useState } from "react";

export default function TeacherStudents() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/dashboard/teacher").then((r) => r.json()).then((d) => setRows(d.students || []));
  }, []);
  return (
    <div>
      <h1 className="font-display text-3xl">My students</h1>
      <div className="nsi-card mt-5 overflow-x-auto p-4">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-slate-500"><th className="py-2">ID</th><th>Name</th><th>Course</th><th>Phone</th></tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-nsi-mist dark:border-white/10">
                <td className="py-2">{s.studentId}</td>
                <td>{s.user.name}</td>
                <td>{s.course?.name}</td>
                <td>{s.user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
