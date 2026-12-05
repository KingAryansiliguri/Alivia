"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dictionary, t as translate, type DictKey } from "@/lib/i18n";

type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  photo?: string | null;
  phone?: string | null;
  locale?: string;
  theme?: string;
  student?: {
    id: string;
    studentId: string;
    courseId?: string | null;
    course?: { name: string; slug: string } | null;
    batch?: string | null;
    status: string;
    referralCode: string;
  } | null;
  teacher?: {
    id: string;
    employeeId: string;
    department?: string | null;
    specialization?: string | null;
  } | null;
  staff?: { id: string; employeeId: string; designation?: string | null } | null;
};

type AuthCtx = {
  user: AuthUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx>({
  user: null,
  loading: true,
  refresh: async () => {},
  logout: async () => {},
});

const ThemeContext = createContext<{
  theme: "light" | "dark";
  toggle: () => void;
}>({ theme: "light", toggle: () => {} });

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: DictKey) => string;
}>({ locale: "en", setLocale: () => {}, t: (k) => dictionary.en[k] });

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [locale, setLocaleState] = useState<Locale>("en");

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedTheme = (localStorage.getItem("nsi-theme") as "light" | "dark") || "light";
    const savedLocale = (localStorage.getItem("nsi-locale") as Locale) || "en";
    setTheme(savedTheme);
    setLocaleState(savedLocale);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
    refresh();
  }, [refresh]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/login";
  };

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("nsi-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("nsi-locale", l);
  };

  const t = useCallback((key: DictKey) => translate(locale, key), [locale]);

  const authValue = useMemo(() => ({ user, loading, refresh, logout }), [user, loading, refresh]);

  return (
    <AuthContext.Provider value={authValue}>
      <ThemeContext.Provider value={{ theme, toggle }}>
        <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
export function useTheme() {
  return useContext(ThemeContext);
}
export function useI18n() {
  return useContext(LocaleContext);
}
