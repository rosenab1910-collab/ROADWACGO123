"use client";

export interface StateComparisonDatum {
  state: string;
  budget: number;
  spend: number;
}

export interface StateComparisonProps {
  data: StateComparisonDatum[];
}

export function StateComparison({ data }: StateComparisonProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
      <h3 className="text-base font-semibold text-white">State comparison</h3>
      <div className="mt-4 space-y-3">
        {data.map((item) => {
          const pct = item.budget > 0 ? Math.min(100, (item.spend / item.budget) * 100) : 0;
          return (
            <div key={item.state}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{item.state}</span>
                <span className="text-slate-400">{pct.toFixed(0)}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-cyan-400" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}