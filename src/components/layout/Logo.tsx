import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
  light = false,
}: {
  className?: string;
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <img
        src="/brand/nsi-logo.png"
        alt="Northern Skill Institute Siliguri"
        className={cn("rounded-full bg-white shadow-sm", compact ? "h-9 w-9" : "h-11 w-11")}
      />
      {!compact ? (
        <div className="min-w-0 leading-tight">
          <p className={cn("truncate text-[13px] font-bold tracking-tight", light ? "text-white" : "text-nsi-navy dark:text-white")}>
            Northern Skill Institute
          </p>
          <p className={cn("text-[10px] font-semibold uppercase tracking-[0.16em]", light ? "text-nsi-sand" : "text-nsi-teal")}>
            Siliguri
          </p>
        </div>
      ) : null}
    </div>
  );
}
