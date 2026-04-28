type BudgetRecord = {
  id?: string | number;
  road_id?: string | number;
  category?: string;
  amount?: number;
  spent?: number;
  approved?: number;
  allocated?: number;
  status?: string;
  updated_at?: string;
};

type BudgetBreakdownProps = {
  budgets: BudgetRecord[];
  roadName: string;
};

export default function BudgetBreakdown({ budgets, roadName }: BudgetBreakdownProps) {
  const total = budgets.reduce((sum, item) => sum + (item.amount ?? item.approved ?? item.allocated ?? 0), 0);
  const spent = budgets.reduce((sum, item) => sum + (item.spent ?? 0), 0);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl" id="budget">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Budget</p>
        <h2 className="mt-1 text-xl font-semibold text-white">Funding for {roadName}</h2>
      </div>

      <div className="grid gap-3">
        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
          <div className="flex items-center justify-between text-sm text-slate-300">
            <span>Total allocated</span>
            <span className="font-semibold text-white">${total.toLocaleString()}</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/10">
            <div className="h-2 rounded-full bg-sky-400" style={{ width: `${total > 0 ? Math.min(100, (spent / total) * 100) : 0}%` }} />
          </div>
          <p className="mt-2 text-xs text-slate-400">${spent.toLocaleString()} spent to date</p>
        </div>

        {budgets.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-slate-400">No budget entries were found for this road.</p>
        ) : (
          budgets.map((item, index) => (
            <div key={String(item.id ?? index)} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-white">{item.category ?? 'Uncategorized'}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.status ?? 'Status unavailable'}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-300">${(item.amount ?? item.approved ?? item.allocated ?? 0).toLocaleString()}</p>
                  {typeof item.spent === 'number' ? <p className="text-xs text-slate-500">Spent: ${item.spent.toLocaleString()}</p> : null}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}