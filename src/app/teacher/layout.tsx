"use client";

import { TeacherShell } from "@/components/layout/AppShell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TeacherShell>{children}</TeacherShell>;
}
