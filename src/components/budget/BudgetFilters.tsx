"use client";

export interface BudgetFiltersProps {
  year?: string;
  state?: string;
  category?: string;
  onYearChange?: (value: string) => void;
  onStateChange?: (value: string) => void;
  onCategoryChange?: (value: string) => void;
}

export function BudgetFilters({
  year = "",
  state = "",
  category = "",
  onYearChange,
  onStateChange,
  onCategoryChange,
}: BudgetFiltersProps) {
  const base =
    "rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-200 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40";

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <input className={base} value={year} onChange={(e) => onYearChange?.(e.target.value)} placeholder="Year" />
      <input className={base} value={state} onChange={(e) => onStateChange?.(e.target.value)} placeholder="State" />
      <input className={base} value={category} onChange={(e) => onCategoryChange?.(e.target.value)} placeholder="Category" />
    </div>
  );
}