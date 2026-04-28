'use client';

export function ReportGenerator() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Report generator</h2>
      <p className="mt-3 text-sm text-slate-400">
        Compile daily incidents, response times, and allocation summaries into a downloadable brief.
      </p>
      <button className="mt-4 rounded-xl bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-500">
        Generate report
      </button>
    </section>
  );
}