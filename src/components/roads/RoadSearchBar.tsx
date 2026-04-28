"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { value: string; onChange: (v: string) => void; onClear?: () => void; className?: string };

export function RoadSearchBar({ value, onChange, onClear, className }: Props) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search roads, district, state, contractor, tag..."
        className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-11 text-sm text-white placeholder:text-white/35 outline-none focus:border-cyan-400/50"
      />
      {value ? (
        <button type="button" onClick={onClear} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-white/45">
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}