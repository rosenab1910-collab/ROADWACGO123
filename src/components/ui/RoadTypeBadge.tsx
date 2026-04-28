import { cn } from "@/lib/utils";
import type { RoadType } from "@/types";

type RoadTypeBadgeProps = {
  type: RoadType;
  className?: string;
};

const roadTypeClasses: Record<RoadType, string> = {
  NH: "bg-[rgba(0,200,150,0.12)] text-[var(--primary)] border-[rgba(0,200,150,0.24)]",
  SH: "bg-[rgba(99,102,241,0.12)] text-[var(--secondary)] border-[rgba(99,102,241,0.24)]",
  MDR: "bg-[rgba(245,158,11,0.12)] text-[var(--accent)] border-[rgba(245,158,11,0.24)]",
  Village: "bg-[rgba(236,72,153,0.12)] text-[var(--pink)] border-[rgba(236,72,153,0.24)]",
};

export function RoadTypeBadge({ type, className }: RoadTypeBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur",
        roadTypeClasses[type],
        className,
      )}
    >
      {type}
    </span>
  );
}
