import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ConditionBadge } from "@/components/ui/ConditionBadge";
import { RoadTypeBadge } from "@/components/ui/RoadTypeBadge";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { cn } from "@/lib/utils";
import type { Road } from "@/types";
import { getRoadConditionScore, roadTypeLabel } from "@/lib/roads";
import { ConditionGauge } from "./ConditionGauge";

type Props = { road: Road; className?: string };

export function RoadCard({ road, className }: Props) {
  return (
    <GlassCard className={cn("group", className)}>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <ConditionBadge score={road.condition_score} />
              <SeverityBadge severity={road.condition_score < 50 ? "Critical" : road.condition_score < 65 ? "High" : "Medium"} />
            </div>
            <h3 className="text-lg font-semibold text-white">{road.name}</h3>
            <p className="text-sm text-white/55">{road.id}</p>
          </div>
          <RoadTypeBadge type={road.type} />
        </div>

        <div className="grid gap-3 text-sm text-white/65 sm:grid-cols-2">
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan-300" />{road.district}, {road.state}</div>
          <div>{road.length_km} km · {road.total_lanes} lanes</div>
        </div>

        <ConditionGauge value={getRoadConditionScore(road)} />

        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/45">
          <span>Repair: {road.last_repair_date}</span>
          <Link href={`/roads/${road.id}`} className="inline-flex items-center gap-2 text-cyan-200">
            View details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
