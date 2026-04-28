"use client";

import { useMemo, useState } from "react";
import { Filter, Grid3X3, List, Map } from "lucide-react";
import roadsData from "@/data/roads.json";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { RoadSearchBar } from "@/components/roads/RoadSearchBar";
import { RoadFilters } from "@/components/roads/RoadFilters";
import { RoadGrid } from "@/components/roads/RoadGrid";
import { RoadMapView } from "@/components/roads/RoadMapView";
import { filterRoads, sortRoadsForList, type RoadQuickFilter, type RoadViewMode } from "@/lib/roads";
import type { Road } from "@/types";
import { cn } from "@/lib/utils";

const roads = roadsData as Road[];

export default function RoadsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<RoadQuickFilter>("all");
  const [view, setView] = useState<RoadViewMode>("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredRoads = useMemo(() => sortRoadsForList(filterRoads(roads, search, filter)), [search, filter]);
  const empty = filteredRoads.length === 0;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <SectionHeader label="Road network" title="Roads list" subtitle="Search, filter, and inspect roads across the network." />

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="space-y-4">
          <div className="lg:hidden">
            <GradientButton onClick={() => setFiltersOpen((v) => !v)} className="w-full justify-center">
              <Filter className="h-4 w-4" />
              {filtersOpen ? "Hide filters" : "Show filters"}
            </GradientButton>
          </div>
          <RoadFilters activeFilter={filter} onFilterChange={(v) => { setFilter(v); setFiltersOpen(false); }} isOpen={filtersOpen} onClose={() => setFiltersOpen(false)} />
          <GlassCard className="space-y-3">
            <p className="text-sm font-semibold text-white">View mode</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "grid", label: "Grid", icon: Grid3X3 },
                { value: "list", label: "List", icon: List },
                { value: "map", label: "Map", icon: Map },
              ].map((option) => {
                const Icon = option.icon;
                const active = view === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setView(option.value as RoadViewMode)}
                    className={cn("inline-flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition", active ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-100" : "border-white/10 bg-white/5 text-white/70")}
                  >
                    <Icon className="h-4 w-4" />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-4">
          <RoadSearchBar value={search} onChange={setSearch} onClear={() => setSearch("")} />
          <GlassCard className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">{filteredRoads.length} roads found</p>
              <p className="text-xs text-white/50">Showing condition-ranked results.</p>
            </div>
            <button type="button" onClick={() => { setSearch(""); setFilter("all"); setView("grid"); }} className="text-sm text-cyan-200">
              Reset all
            </button>
          </GlassCard>

          {empty ? (
            <GlassCard className="py-16 text-center">
              <h3 className="text-xl font-semibold text-white">No roads match your filters</h3>
              <p className="mt-2 text-sm text-white/55">Try a broader search or clear the current filter.</p>
              <div className="mt-6">
                <GradientButton onClick={() => { setSearch(""); setFilter("all"); }}>Clear filters</GradientButton>
              </div>
            </GlassCard>
          ) : view === "map" ? (
            <RoadMapView roads={filteredRoads} />
          ) : (
            <RoadGrid roads={filteredRoads} view={view} />
          )}
        </div>
      </div>
    </main>
  );
}
