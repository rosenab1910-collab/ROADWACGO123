import type { Road } from "@/types";

export type RoadViewMode = "grid" | "list" | "map";
export type RoadQuickFilter = "all" | "critical" | "poor" | "good" | "arterial" | "residential";

export const roadQuickFilters: Array<{ value: RoadQuickFilter; label: string }> = [
  { value: "all", label: "All roads" },
  { value: "critical", label: "Critical" },
  { value: "poor", label: "Poor condition" },
  { value: "good", label: "Good condition" },
  { value: "arterial", label: "Arterials" },
  { value: "residential", label: "Residential" },
];

const normalize = (value: string): string => value.toLowerCase().replace(/\s+/g, " ").trim();

export const getRoadSearchText = (road: Road): string => {
  const values = [
    road.id,
    road.name,
    road.type,
    road.state,
    road.district,
    road.condition_label,
    road.last_repair_date,
    road.next_scheduled_repair,
    road.contractor?.name,
    road.contractor?.state,
    ...(road.tags ?? []),
  ].filter(Boolean) as string[];
  return normalize(values.join(" "));
};

export const matchesRoadQuickFilter = (road: Road, filter: RoadQuickFilter): boolean => {
  const score = road.condition_score;
  if (filter === "all") return true;
  if (filter === "critical") return score < 50;
  if (filter === "poor") return score < 65;
  if (filter === "good") return score >= 65;
  if (filter === "arterial") return road.type === "NH" || road.type === "SH";
  if (filter === "residential") return road.type === "Village";
  return true;
};

export const filterRoads = (roads: Road[], query: string, filter: RoadQuickFilter): Road[] => {
  const q = normalize(query);
  return roads.filter((road) => (!q || getRoadSearchText(road).includes(q)) && matchesRoadQuickFilter(road, filter));
};

export const sortRoadsForList = (roads: Road[]): Road[] =>
  [...roads].sort((a, b) => a.condition_score - b.condition_score || a.name.localeCompare(b.name));

export const getRoadConditionScore = (road: Road): number => road.condition_score;

export const getRoadMapCoordinates = (road: Road): [number, number] | null => {
  const { lat, lng } = road.coordinates ?? {};
  return typeof lat === "number" && typeof lng === "number" ? [lat, lng] : null;
};

export const roadTypeLabel = (type: string): string =>
  ({ NH: "National Highway", SH: "State Highway", MDR: "Major District Road", Village: "Village Road" }[type] ?? type);