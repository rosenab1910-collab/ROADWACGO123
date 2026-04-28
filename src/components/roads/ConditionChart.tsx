type ConditionChartProps = {
  road: {
    condition?: string;
    severity?: string;
  };
};

const conditionMap: Record<string, number> = {
  excellent: 92,
  good: 78,
  fair: 58,
  poor: 34,
  critical: 16,
};

export default function ConditionChart({ road }: ConditionChartProps) {
  const conditionKey = (road.condition ?? 'fair').toLowerCase();
  const score = conditionMap[conditionKey] ?? 50;

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl" id="condition">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Condition analysis</p>
        <h2 className="mt-1 text-xl font-semibold text-white">Current health score</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center">
        <div className="flex items-center justify-center">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-8 border-white/10 bg-slate-950/70">
            <div className="text-center">
              <div className="text-4xl font-semibold text-white">{score}</div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Score</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
              <span>Condition</span>
              <span>{road.condition ?? 'Unknown'}</span>
            </div>
            <div className="h-3 rounded-full bg-white/10">
              <div className="h-3 rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500" style={{ width: `${score}%` }} />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300">
            <p className="font-medium text-white">Severity level: {road.severity ?? 'Unknown'}</p>
            <p className="mt-1 text-slate-400">Health score is based on the latest reported condition and severity level.</p>
          </div>
        </div>
      </div>
    </section>
  );
}