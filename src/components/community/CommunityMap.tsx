"use client";

import { MapPinned } from "lucide-react";
import { indianStates } from "@/data/community";

export function CommunityMap() {
  const hotspots = [
    { state: "Tamil Nadu", issues: 847, color: "bg-danger" },
    { state: "Maharashtra", issues: 623, color: "bg-amber-400" },
    { state: "Delhi", issues: 512, color: "bg-secondary" },
    { state: "Karnataka", issues: 441, color: "bg-primary" },
  ];

  return (
    <div className="rounded-3xl border border-dark-600 bg-dark-700 p-5">
      <div className="mb-4 flex items-center gap-2">
        <MapPinned className="h-5 w-5 text-secondary" />
        <h3 className="font-semibold text-white">India Road Condition Map</h3>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {indianStates.slice(0, 12).map((state) => {
          const hotspot = hotspots.find((item) => item.state === state);
          return (
            <div
              key={state}
              className="rounded-2xl border border-dark-600 bg-dark-800 p-3 text-center"
            >
              <div
                className={`mx-auto mb-2 h-3 w-3 rounded-full ${hotspot?.color || "bg-slate-500"}`}
              />
              <p className="text-xs font-medium text-white">{state}</p>
              <p className="mt-1 text-[11px] text-slate-500">
                {hotspot ? `${hotspot.issues} issues` : "No data"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
