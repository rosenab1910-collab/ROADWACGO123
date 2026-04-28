"use client";

import { useMemo, useState } from "react";
import { List, Map, TrendingUp } from "lucide-react";
import { indianStates } from "@/data/community";
import type { CommunityFiltersState, CommunityView } from "./community-types";
import type { Language } from "@/types";

interface CommunityFiltersProps {
  language: Language;
  onViewChange: (view: CommunityView) => void;
  onFilterChange?: (filters: Partial<CommunityFiltersState>) => void;
}

const primaryFilters = [
  { id: "trending", label: "🔥 Trending", desc: "Most upvoted this week" },
  { id: "latest", label: "🆕 Latest", desc: "Most recently reported" },
  { id: "critical", label: "🚨 Critical", desc: "Urgent safety issues" },
  { id: "resolved", label: "✅ Resolved", desc: "Successfully fixed" },
  { id: "nearby", label: "📍 Near Me", desc: "Issues in your area" },
  { id: "following", label: "👥 Following", desc: "From people you follow" },
];

export function CommunityFilters({ language, onViewChange, onFilterChange }: CommunityFiltersProps) {
  const [activeFilter, setActiveFilter] = useState("trending");
  const [activeType, setActiveType] = useState("all");
  const [activeSeverity, setActiveSeverity] = useState("all");
  const [activeState, setActiveState] = useState("all");
  const [view, setView] = useState<CommunityView>("feed");

  const localizedPlaceholder = useMemo(() => {
    if (language === "hi") return "सभी प्रकार";
    if (language === "ta") return "அனைத்து வகைகள்";
    if (language === "te") return "అన్ని రకాలు";
    if (language === "bn") return "সব ধরনের";
    if (language === "mr") return "सर्व प्रकार";
    return "All Types";
  }, [language]);

  const setAndEmit = (nextView: CommunityView) => {
    setView(nextView);
    onViewChange(nextView);
  };

  return (
    <div className="sticky top-[70px] z-40 border-b border-dark-600 bg-dark-900/95 pb-3 backdrop-blur">
      <div className="flex gap-2 overflow-x-auto px-4 pt-3 scrollbar-hide">
        {primaryFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => {
              setActiveFilter(filter.id);
              onFilterChange?.({ filter: filter.id });
            }}
            className={`flex-shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${
              activeFilter === filter.id
                ? "border-secondary/50 bg-secondary/20 text-secondary"
                : "border-dark-600 bg-dark-700 text-slate-400 hover:text-white"
            }`}
            title={filter.desc}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-2 flex items-center gap-3 overflow-x-auto px-4 scrollbar-hide">
        <select
          value={activeType}
          onChange={(e) => {
            setActiveType(e.target.value);
            onFilterChange?.({ type: e.target.value });
          }}
          className="flex-shrink-0 rounded-xl border border-dark-600 bg-dark-700 px-3 py-1.5 text-xs text-slate-300 appearance-none focus:border-secondary"
          aria-label={localizedPlaceholder}
        >
          <option value="all">{localizedPlaceholder}</option>
          <option value="Pothole">🕳️ Pothole</option>
          <option value="Waterlogging">💧 Waterlogging</option>
          <option value="No Lighting">🌑 No Lighting</option>
          <option value="Missing Signs">🚧 Missing Signs</option>
          <option value="Bad Construction">🏗️ Construction</option>
          <option value="Safety Hazard">⚠️ Safety Hazard</option>
        </select>

        <select
          value={activeSeverity}
          onChange={(e) => {
            setActiveSeverity(e.target.value);
            onFilterChange?.({ severity: e.target.value });
          }}
          className="rounded-xl border border-dark-600 bg-dark-700 px-3 py-1.5 text-xs text-slate-300 appearance-none focus:border-secondary"
          aria-label="Filter by severity"
        >
          <option value="all">All Severity</option>
          <option value="Critical">🔴 Critical</option>
          <option value="High">🟠 High</option>
          <option value="Medium">🟡 Medium</option>
          <option value="Low">🟢 Low</option>
        </select>

        <select
          value={activeState}
          onChange={(e) => {
            setActiveState(e.target.value);
            onFilterChange?.({ state: e.target.value });
          }}
          className="rounded-xl border border-dark-600 bg-dark-700 px-3 py-1.5 text-xs text-slate-300 appearance-none focus:border-secondary"
          aria-label="Filter by state"
        >
          <option value="all">All States</option>
          {indianStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        <div className="ml-auto flex flex-shrink-0 gap-1 rounded-xl border border-dark-600 bg-dark-700 p-1">
          {[
            { id: "feed" as CommunityView, icon: List },
            { id: "map" as CommunityView, icon: Map },
            { id: "trending" as CommunityView, icon: TrendingUp },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setAndEmit(item.id)}
              className={`rounded-lg p-1.5 transition-all ${
                view === item.id ? "bg-secondary text-white" : "text-slate-400 hover:text-white"
              }`}
              aria-label={`Switch to ${item.id} view`}
            >
              <item.icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
