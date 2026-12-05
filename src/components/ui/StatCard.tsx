import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "navy",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: "navy" | "teal" | "gold" | "rose" | "sky";
}) {
  const tones = {
    navy: "from-nsi-navy to-nsi-deep text-white",
    teal: "from-teal-700 to-teal-600 text-white",
    gold: "from-amber-500 to-yellow-500 text-nsi-ink",
    rose: "from-rose-600 to-rose-500 text-white",
    sky: "from-sky-600 to-blue-600 text-white",
  };
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-gradient-to-br p-4 shadow-card", tones[tone])}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">{label}</p>
          <p className="mt-1 font-display text-2xl font-semibold">{value}</p>
          {hint ? <p className="mt-1 text-xs opacity-80">{hint}</p> : null}
        </div>
        {Icon ? (
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function SoftStat({
  label,
  value,
  icon: Icon,
  className,
}: {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cn("nsi-card p-4", className)}>
      <div className="flex items-center gap-3">
        {Icon ? (
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-nsi-ice text-nsi-blue dark:bg-white/10 dark:text-sky-200">
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="font-display text-xl font-semibold text-nsi-navy dark:text-white">{value}</p>
        </div>
      </div>
    </div>
  );
}
