import type { RoadType } from "@/types";
import { getRouteAuthority } from "@/lib/utils";

export function buildApiUrl(path: string) {
  return `/api${path.startsWith("/") ? path : `/${path}`}`;
}

export function getAuthorityForRoad(roadType: RoadType, state: string) {
  return getRouteAuthority(roadType, state);
}

export async function parseJsonResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
