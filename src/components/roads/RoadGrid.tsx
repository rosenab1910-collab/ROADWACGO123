import type { Road } from "@/types";
import { RoadCard } from "./RoadCard";
import { RoadCardSkeleton } from "./RoadCardSkeleton";
import { RoadListItem } from "./RoadListItem";

type Props = { roads: Road[]; view: "grid" | "list" | "map"; loading?: boolean };

export function RoadGrid({ roads, view, loading }: Props) {
  if (loading) return <div className={view === "list" ? "space-y-3" : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"}>{Array.from({ length: 6 }).map((_, i) => <RoadCardSkeleton key={i} />)}</div>;
  if (view === "list") return <div className="space-y-3">{roads.map((road) => <RoadListItem key={road.id} road={road} />)}</div>;
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{roads.map((road) => <RoadCard key={road.id} road={road} />)}</div>;
}