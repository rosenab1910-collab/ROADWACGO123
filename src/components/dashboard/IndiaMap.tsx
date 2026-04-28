'use client';

export function IndiaMap() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Regional map</h2>
      <div className="mt-4 flex h-64 items-center justify-center rounded-2xl border border-dashed border-dark-600 bg-dark-700">
        <div className="text-center">
          <div className="mx-auto h-24 w-24 rounded-full bg-primary-500/20" />
          <p className="mt-4 text-sm text-slate-400">Map visualization placeholder</p>
        </div>
      </div>
    </section>
  );
}