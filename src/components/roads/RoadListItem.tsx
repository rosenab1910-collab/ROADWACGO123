import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { ConditionBadge } from "@/components/ui/ConditionBadge";
import { RoadTypeBadge } from "@/components/ui/RoadTypeBadge";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { cn } from "@/lib/utils";
import type { Road } from "@/types";

type Props = { road: Road; className?: string };

export function RoadListItem({ road, className }: Props) {
  return (
    <Link href={`/roads/${road.id}`} className={cn("group flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/8", className)}>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-base font-semibold text-white">{road.name}</h3>
          <ConditionBadge score={road.condition_score} />
          <SeverityBadge severity={road.condition_score < 50 ? "Critical" : road.condition_score < 65 ? "High" : "Medium"} />
          <RoadTypeBadge type={road.type} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/55">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-cyan-300" />{road.district}, {road.state}</span>
          <span>{road.length_km} km</span>
          <span>{road.last_repair_date}</span>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-white/35" />
    </Link>
  );
}
