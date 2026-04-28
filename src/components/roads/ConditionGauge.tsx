import { cn } from "@/lib/utils";

type Props = { value: number; className?: string; label?: string };

export function ConditionGauge({ value, className, label = "Condition score" }: Props) {
  const clamped = Math.max(0, Math.min(100, value));
  const tone = clamped >= 75 ? "bg-emerald-400" : clamped >= 50 ? "bg-amber-400" : "bg-rose-400";
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-xs text-white/60">
        <span>{label}</span>
        <span className="font-semibold text-white">{clamped}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className={cn("h-full rounded-full", tone)} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}