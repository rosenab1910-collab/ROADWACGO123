type RoadTimelineProps = {
  road: {
    last_inspected?: string;
    updated_at?: string;
    status?: string;
  };
  complaints: Array<{
    created_at?: string;
    title?: string;
    complaint?: string;
    status?: string;
  }>;
};

function formatDate(value?: string): string {
  if (!value) return 'Unknown date';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString();
}

export default function RoadTimeline({ road, complaints }: RoadTimelineProps) {
  const events = [
    { label: 'Last inspected', date: road.last_inspected },
    { label: 'Latest complaint', date: complaints[0]?.created_at, detail: complaints[0]?.title ?? complaints[0]?.complaint },
    { label: 'Record updated', date: road.updated_at, detail: road.status },
  ].filter((event) => event.date || event.detail);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Timeline</p>
        <h2 className="mt-1 text-xl font-semibold text-white">Recent activity</h2>
      </div>

      <div className="space-y-4">
        {events.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-slate-400">No timeline data is available.</p>
        ) : (
          events.map((event, index) => (
            <div key={`${event.label}-${index}`} className="flex gap-4">
              <div className="mt-1 flex h-3 w-3 shrink-0 rounded-full bg-sky-400" />
              <div>
                <p className="font-medium text-white">{event.label}</p>
                <p className="text-sm text-slate-300">{formatDate(event.date)}</p>
                {event.detail ? <p className="mt-1 text-sm text-slate-500">{event.detail}</p> : null}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}