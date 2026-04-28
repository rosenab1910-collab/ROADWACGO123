import { cn, getConditionColor, getConditionLabel } from "@/lib/utils";

type ConditionBadgeProps = {
  score: number;
  showLabel?: boolean;
  className?: string;
};

export function ConditionBadge({ score, showLabel = true, className }: ConditionBadgeProps) {
  const label = getConditionLabel(score);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur",
        getConditionColor(score),
        className,
      )}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {showLabel ? `${label} • ${score}` : `${score}`}
    </span>
  );
}
