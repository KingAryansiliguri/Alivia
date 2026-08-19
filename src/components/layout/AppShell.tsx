"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth, useI18n, useTheme } from "@/context/AppProviders";
import { Logo } from "./Logo";
import { cn, initials } from "@/lib/utils";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  FileBadge2,
  GraduationCap,
  Home,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Settings,
  Sun,
  Users,
  BarChart3,
  NotebookPen,
  IdCard,
  Award,
  Megaphone,
  Library,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";

type Item = { href: string; label: string; icon: typeof Home };

export function StudentBottomNav() {
  const { t } = useI18n();
  const path = usePathname();
  const items: Item[] = [
    { href: "/student/dashboard", label: t("home"), icon: Home },
    { href: "/courses", label: t("courses"), icon: GraduationCap },
    { href: "/student/learning", label: t("learning"), icon: BookOpen },
    { href: "/student/fees", label: t("fees"), icon: CreditCard },
    { href: "/student/profile", label: t("profile"), icon: UserRound },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-nsi-mist bg-white/95 px-2 py-1.5 backdrop-blur md:hidden dark:border-white/10 dark:bg-slate-950/90">
      <ul className="grid grid-cols-5">
        {items.map((it) => {
          const active = path.startsWith(it.href);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold",
                  active ? "text-nsi-blue" : "text-slate-500"
                )}
              >
                <it.icon className="h-5 w-5" />
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Side({
  items,
  title,
}: {
  items: Item[];
  title: string;
}) {
  const path = usePathname();
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-nsi-mist bg-white md:flex dark:border-white/10 dark:bg-slate-950">
      <div className="border-b border-nsi-mist p-4 dark:border-white/10">
        <Link href="/">
          <Logo />
        </Link>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-nsi-teal">{title}</p>
      </div>
      <nav className="nsi-scroll flex-1 space-y-0.5 overflow-y-auto p-3">
        {items.map((it) => {
          const active = path === it.href || (it.href !== "/admin" && it.href !== "/teacher" && path.startsWith(it.href));
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium",
                active
                  ? "bg-nsi-navy text-white dark:bg-sky-600"
                  : "text-slate-600 hover:bg-nsi-ice dark:text-slate-300 dark:hover:bg-white/5"
              )}
            >
              <it.icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-nsi-mist p-3 dark:border-white/10">
        <div className="mb-2 flex items-center gap-2 px-1">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-nsi-navy text-xs font-bold text-white">
            {initials(user?.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user?.name}</p>
            <p className="truncate text-[11px] text-slate-500">{user?.role}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={toggle} className="grid h-9 flex-1 place-items-center rounded-lg hover:bg-nsi-ice dark:hover:bg-white/10">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button onClick={logout} className="grid h-9 flex-1 place-items-center rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

export function PortalTop({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState<{ id: string; title: string; isRead: boolean }[]>([]);
  useEffect(() => {
    fetch("/api/notifications")
      .then((r) => r.json())
      .then((d) => setNotes(d.notifications || []))
      .catch(() => {});
  }, []);
  const unread = notes.filter((n) => !n.isRead).length;
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-nsi-mist bg-white/90 px-4 backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
      <div className="flex items-center gap-2">
        <Link href="/" className="md:hidden">
          <Logo compact />
        </Link>
        <h1 className="hidden font-display text-lg font-semibold md:block">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => setOpen((v) => !v)} className="relative grid h-9 w-9 place-items-center rounded-xl hover:bg-nsi-ice dark:hover:bg-white/10">
          <Bell className="h-4 w-4" />
          {unread ? <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" /> : null}
        </button>
        <button onClick={logout} className="hidden rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-nsi-ice sm:block dark:hover:bg-white/10">
          Logout
        </button>
      </div>
      {open ? (
        <div className="absolute right-4 top-14 w-80 rounded-2xl border border-nsi-mist bg-white p-3 shadow-lift dark:border-white/10 dark:bg-slate-900">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Notifications</p>
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {notes.slice(0, 8).map((n) => (
              <div key={n.id} className="rounded-xl bg-nsi-cream/60 px-3 py-2 text-sm dark:bg-white/5">
                {n.title}
              </div>
            ))}
            {!notes.length ? <p className="text-sm text-slate-500">You are all caught up.</p> : null}
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function StudentShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading && (!user || user.role !== "STUDENT")) router.replace("/login?next=/student/dashboard");
  }, [user, loading, router]);
  const items: Item[] = [
    { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/student/learning", label: "Learning", icon: Library },
    { href: "/student/timetable", label: "Timetable", icon: CalendarDays },
    { href: "/student/attendance", label: "Attendance", icon: ClipboardCheck },
    { href: "/student/assignments", label: "Assignments", icon: NotebookPen },
    { href: "/student/exams", label: "Exams", icon: BookOpen },
    { href: "/student/results", label: "Results", icon: Award },
    { href: "/student/fees", label: "Fees", icon: IndianRupee },
    { href: "/student/certificates", label: "Certificates", icon: FileBadge2 },
    { href: "/student/notices", label: "Notices", icon: Megaphone },
    { href: "/student/messages", label: "Messages", icon: MessageSquare },
    { href: "/student/id-card", label: "ID Card", icon: IdCard },
    { href: "/student/profile", label: "Profile", icon: UserRound },
  ];
  if (loading || !user) {
    return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Opening your portal…</div>;
  }
  return (
    <div className="flex min-h-screen bg-nsi-cream/40 dark:bg-[#07111c]">
      <Side items={items} title="Student portal" />
      <div className="flex min-w-0 flex-1 flex-col">
        <PortalTop title="Student portal" />
        <main className="flex-1 px-4 py-5 pb-24 md:px-6 md:pb-8">{children}</main>
        <StudentBottomNav />
      </div>
    </div>
  );
}

export function TeacherShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading && (!user || user.role !== "TEACHER")) router.replace("/login?next=/teacher");
  }, [user, loading, router]);
  const items: Item[] = [
    { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
    { href: "/teacher/students", label: "Students", icon: Users },
    { href: "/teacher/attendance", label: "Attendance", icon: ClipboardCheck },
    { href: "/teacher/materials", label: "Materials", icon: Library },
    { href: "/teacher/assignments", label: "Assignments", icon: NotebookPen },
    { href: "/teacher/exams", label: "Exams", icon: BookOpen },
    { href: "/teacher/marks", label: "Marks", icon: Award },
    { href: "/teacher/timetable", label: "Timetable", icon: CalendarDays },
    { href: "/teacher/notices", label: "Notices", icon: Megaphone },
    { href: "/teacher/messages", label: "Messages", icon: MessageSquare },
  ];
  if (loading || !user) return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Opening faculty desk…</div>;
  return (
    <div className="flex min-h-screen bg-nsi-cream/40 dark:bg-[#07111c]">
      <Side items={items} title="Faculty desk" />
      <div className="flex min-w-0 flex-1 flex-col">
        <PortalTop title="Faculty desk" />
        <main className="flex-1 px-4 py-5 md:px-6">{children}</main>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading && (!user || !["ADMIN", "STAFF", "COUNSELLOR"].includes(user.role))) {
      router.replace("/login?next=/admin");
    }
  }, [user, loading, router]);
  const items: Item[] = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/students", label: "Students", icon: Users },
    { href: "/admin/teachers", label: "Teachers", icon: GraduationCap },
    { href: "/admin/admissions", label: "Admissions", icon: ClipboardCheck },
    { href: "/admin/courses", label: "Courses", icon: BookOpen },
    { href: "/admin/fees", label: "Fees", icon: IndianRupee },
    { href: "/admin/exams", label: "Exams", icon: Award },
    { href: "/admin/certificates", label: "Certificates", icon: FileBadge2 },
    { href: "/admin/notices", label: "Notices", icon: Megaphone },
    { href: "/admin/reports", label: "Reports", icon: BarChart3 },
    { href: "/admin/staff", label: "Staff", icon: Users },
    { href: "/admin/content", label: "Content", icon: Library },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];
  if (loading || !user) return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Opening admin console…</div>;
  return (
    <div className="flex min-h-screen bg-nsi-cream/40 dark:bg-[#07111c]">
      <Side items={items} title="Admin console" />
      <div className="flex min-w-0 flex-1 flex-col">
        <PortalTop title="Admin console" />
        <main className="flex-1 px-4 py-5 md:px-6">{children}</main>
      </div>
    </div>
  );
}
