import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  navy: "bg-nsi-navy/10 text-nsi-navy dark:bg-sky-400/10 dark:text-sky-200",
  teal: "bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200",
  gold: "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200",
  green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200",
  red: "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200",
  slate: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300",
  blue: "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200",
};

export function Badge({
  children,
  tone = "navy",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones | string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        tones[tone] || tones.navy,
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { tone: string; label: string }> = {
    PENDING: { tone: "gold", label: "Pending" },
    UNDER_REVIEW: { tone: "blue", label: "Under review" },
    APPROVED: { tone: "green", label: "Approved" },
    REJECTED: { tone: "red", label: "Rejected" },
    FEE_PENDING: { tone: "gold", label: "Fee pending" },
    ENROLLED: { tone: "teal", label: "Enrolled" },
    ACTIVE: { tone: "green", label: "Active" },
    PAID: { tone: "green", label: "Paid" },
    PARTIAL: { tone: "gold", label: "Partial" },
    DUE: { tone: "red", label: "Due" },
    OVERDUE: { tone: "red", label: "Overdue" },
    PRESENT: { tone: "green", label: "Present" },
    ABSENT: { tone: "red", label: "Absent" },
    LATE: { tone: "gold", label: "Late" },
    SUCCESS: { tone: "green", label: "Success" },
    SUBMITTED: { tone: "blue", label: "Submitted" },
    GRADED: { tone: "teal", label: "Graded" },
    IN_PROGRESS: { tone: "gold", label: "In progress" },
    NEW: { tone: "blue", label: "New" },
    CONTACTED: { tone: "teal", label: "Contacted" },
    ONLINE: { tone: "blue", label: "Online" },
    OFFLINE: { tone: "navy", label: "Offline" },
    HYBRID: { tone: "teal", label: "Hybrid" },
    HIGH: { tone: "red", label: "High" },
    URGENT: { tone: "red", label: "Urgent" },
    NORMAL: { tone: "slate", label: "Normal" },
  };
  const item = map[status] || { tone: "slate", label: status.replace(/_/g, " ") };
  return <Badge tone={item.tone}>{item.label}</Badge>;
}
