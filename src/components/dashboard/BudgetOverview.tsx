'use client';

export function BudgetOverview() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Budget overview</h2>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-dark-700 p-4">
          <p className="text-sm text-slate-400">Allocated</p>
          <p className="mt-1 text-2xl font-semibold text-white">₹24.8 Cr</p>
        </div>
        <div className="rounded-xl bg-dark-700 p-4">
          <p className="text-sm text-slate-400">Utilized</p>
          <p className="mt-1 text-2xl font-semibold text-white">₹18.2 Cr</p>
        </div>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-dark-700">
        <div className="h-full w-[73%] rounded-full bg-accent-500" />
      </div>
      <p className="mt-3 text-sm text-slate-400">73% of annual budget utilized.</p>
    </section>
  );
}