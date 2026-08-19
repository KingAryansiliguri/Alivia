"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X, Moon, Sun, Languages } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "../ui/Button";
import { useAuth, useI18n, useTheme } from "@/context/AppProviders";
import { LOCALES } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", key: "home" as const },
  { href: "/courses", key: "courses" as const },
  { href: "/admission", key: "admissions" as const },
  { href: "/events", key: "events" as const },
  { href: "/career", key: "career" as const },
  { href: "/contact", key: "contact" as const },
];

export function PublicHeader() {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const portal =
    user?.role === "ADMIN" || user?.role === "STAFF"
      ? "/admin"
      : user?.role === "TEACHER"
        ? "/teacher"
        : user?.role === "STUDENT"
          ? "/student/dashboard"
          : user
            ? "/admin"
            : null;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-nsi-navy/95 text-white backdrop-blur-md">
      <div className="nsi-container flex h-16 items-center gap-3">
        <Link href="/" className="shrink-0">
          <Logo light />
        </Link>
        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white",
                path === l.href && "bg-white/10 text-white"
              )}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <form
          className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-xl bg-white/10 px-3 py-1.5 md:flex"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/courses?q=${encodeURIComponent(q)}`);
          }}
        >
          <Search className="h-4 w-4 text-white/60" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search")}
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
          />
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <button
            onClick={toggle}
            className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <div className="relative hidden sm:block">
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as typeof locale)}
              className="h-9 appearance-none rounded-lg bg-white/10 pl-8 pr-3 text-xs font-semibold outline-none"
              aria-label="Language"
            >
              {LOCALES.map((l) => (
                <option key={l.id} value={l.id} className="text-nsi-navy">
                  {l.native}
                </option>
              ))}
            </select>
            <Languages className="pointer-events-none absolute left-2 top-2.5 h-3.5 w-3.5" />
          </div>
          {user ? (
            <Button href={portal || "/"} size="sm" variant="gold" className="hidden sm:inline-flex">
              {t("dashboard")}
            </Button>
          ) : (
            <>
              <Button href="/login" size="sm" variant="ghost" className="hidden text-white hover:bg-white/10 sm:inline-flex">
                {t("login")}
              </Button>
              <Button href="/admission/apply" size="sm" variant="gold">
                {t("applyNow")}
              </Button>
            </>
          )}
          <button className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10 lg:hidden" onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-nsi-ink/70 lg:hidden" onClick={() => setOpen(false)}>
          <aside
            className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-nsi-navy p-5 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <Logo light />
              <button onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            <div className="space-y-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-sm font-medium hover:bg-white/10"
                >
                  {t(l.key)}
                </Link>
              ))}
              <Link href="/faq" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm hover:bg-white/10">
                FAQ
              </Link>
              <Link href="/gallery" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm hover:bg-white/10">
                {t("gallery")}
              </Link>
              <Link href="/verify" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm hover:bg-white/10">
                {t("verifyCert")}
              </Link>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
