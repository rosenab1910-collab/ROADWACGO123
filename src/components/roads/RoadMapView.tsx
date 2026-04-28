import { MapPin } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Road } from "@/types";
import { getRoadMapCoordinates } from "@/lib/roads";

type Props = { roads: Road[] };

export function RoadMapView({ roads }: Props) {
  const withCoords = roads.filter((road) => getRoadMapCoordinates(road));
  return (
    <GlassCard>
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Map-ready roads</h3>
          <p className="text-sm text-white/55">A lightweight map summary is shown here until dedicated mapping is loaded.</p>
        </div>
        {withCoords.length ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {withCoords.map((road) => {
              const coords = getRoadMapCoordinates(road);
              return (
                <div key={road.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                    <MapPin className="h-4 w-4 text-cyan-300" />
                    {road.name}
                  </div>
                  <p className="text-xs text-white/55">{road.district}, {road.state}</p>
                  <p className="mt-2 text-xs text-white/45">{coords?.[0]}, {coords?.[1]}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-sm text-white/55">No coordinates available for the current selection.</div>
        )}
      </div>
    </GlassCard>
  );
}