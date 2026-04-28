import { cn, getSeverityColor } from "@/lib/utils";
import type { Severity } from "@/types";

type SeverityBadgeProps = {
  severity: Severity;
  className?: string;
};

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur",
        getSeverityColor(severity),
        className,
      )}
    >
      {severity}
    </span>
  );
}
