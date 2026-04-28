import { GlassCard } from "@/components/ui/GlassCard";

export function RoadCardSkeleton() {
  return (
    <GlassCard>
      <div className="animate-pulse space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="h-5 w-24 rounded-full bg-white/10" />
            <div className="h-6 w-52 rounded-lg bg-white/10" />
            <div className="h-4 w-32 rounded-lg bg-white/10" />
          </div>
          <div className="h-7 w-20 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-10 rounded-2xl bg-white/10" />
          <div className="h-10 rounded-2xl bg-white/10" />
        </div>
        <div className="h-2 rounded-full bg-white/10" />
        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <div className="h-4 w-36 rounded bg-white/10" />
          <div className="h-4 w-24 rounded bg-white/10" />
        </div>
      </div>
    </GlassCard>
  );
}