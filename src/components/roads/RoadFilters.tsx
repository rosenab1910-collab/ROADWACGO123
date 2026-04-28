"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { roadQuickFilters, type RoadQuickFilter } from "@/lib/roads";

type Props = { activeFilter: RoadQuickFilter; onFilterChange: (f: RoadQuickFilter) => void; isOpen?: boolean; onClose?: () => void };

export function RoadFilters({ activeFilter, onFilterChange, isOpen = true, onClose }: Props) {
  return (
    <aside className={cn("rounded-3xl border border-white/10 bg-slate-950/80 p-4 backdrop-blur-xl", isOpen ? "block" : "hidden lg:block")}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Quick filters</p>
          <p className="text-xs text-white/50">Filter roads by condition or type.</p>
        </div>
        {onClose ? (
          <button type="button" onClick={onClose} className="lg:hidden">
            <X className="h-4 w-4 text-white/50" />
          </button>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {roadQuickFilters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => onFilterChange(f.value)}
            className={cn(
              "rounded-2xl border px-3 py-3 text-left text-sm font-medium transition",
              activeFilter === f.value ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-100" : "border-white/10 bg-white/5 text-white/70"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
    </aside>
  );
}