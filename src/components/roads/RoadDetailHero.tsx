import Link from "next/link";

import { ConditionBadge } from "@/components/ui/ConditionBadge";
import { RoadTypeBadge } from "@/components/ui/RoadTypeBadge";
import { SeverityBadge } from "@/components/ui/SeverityBadge";

type RoadDetailHeroProps = {
  road: {
    id: string;
    name: string;
    road_type?: string;
    condition?: string;
    severity?: string;
    location?: string;
    description?: string;
    length_km?: number;
    last_inspected?: string;
  };
};

export default function RoadDetailHero({ road }: RoadDetailHeroProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <RoadTypeBadge type={(road.road_type ?? "Village") as "NH" | "SH" | "MDR" | "Village"} />
            <ConditionBadge score={road.condition === "Excellent" ? 92 : road.condition === "Good" ? 78 : road.condition === "Fair" ? 58 : road.condition === "Poor" ? 34 : road.condition === "Critical" ? 16 : 50} />
            <SeverityBadge severity={(road.severity ?? "Low") as "Low" | "Medium" | "High" | "Critical"} />
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Road detail</p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">{road.name}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{road.description}</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <span>Location: {road.location ?? 'Unknown'}</span>
            <span>ID: {road.id}</span>
            {typeof road.length_km === 'number' ? <span>Length: {road.length_km.toFixed(1)} km</span> : null}
            {road.last_inspected ? <span>Last inspected: {road.last_inspected}</span> : null}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300 lg:min-w-72">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Quick actions</p>
          <div className="mt-3 grid gap-3">
            <Link href="#issues" className="rounded-xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
              Review open issues
            </Link>
            <Link href="#budget" className="rounded-xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
              View budget allocation
            </Link>
            <Link href="#contractors" className="rounded-xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
              See contractors
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
