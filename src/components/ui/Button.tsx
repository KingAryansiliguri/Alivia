import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "gold" | "danger" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
  href?: string;
  children: ReactNode;
};

const styles = {
  primary:
    "bg-nsi-navy text-white hover:bg-nsi-deep shadow-card dark:bg-sky-600 dark:hover:bg-sky-500",
  secondary:
    "bg-nsi-teal text-white hover:bg-teal-700 shadow-card",
  gold: "bg-nsi-gold text-nsi-ink hover:bg-yellow-500 shadow-gold",
  ghost:
    "bg-transparent text-nsi-navy hover:bg-nsi-ice dark:text-slate-100 dark:hover:bg-white/10",
  outline:
    "border border-nsi-navy/15 bg-white text-nsi-navy hover:border-nsi-navy/30 dark:border-white/15 dark:bg-transparent dark:text-white",
  danger: "bg-rose-600 text-white hover:bg-rose-700",
};

const sizes = {
  sm: "h-9 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-sm",
  icon: "h-10 w-10 p-0",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  children,
  ...props
}: Props) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
    styles[variant],
    sizes[size],
    className
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
