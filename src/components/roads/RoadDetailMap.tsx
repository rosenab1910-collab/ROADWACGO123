type RoadDetailMapProps = {
  road: {
    name: string;
    location?: string;
    latitude?: number;
    longitude?: number;
  };
};

export default function RoadDetailMap({ road }: RoadDetailMapProps) {
  const hasCoords = typeof road.latitude === "number" && typeof road.longitude === "number";
  const mapUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${road.longitude! - 0.01},${road.latitude! - 0.01},${road.longitude! + 0.01},${road.latitude! + 0.01}&layer=mapnik&marker=${road.latitude!},${road.longitude!}`
    : null;

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Location map</p>
          <h2 className="mt-1 text-xl font-semibold text-white">Road context</h2>
        </div>
        <p className="text-sm text-slate-400">{road.location ?? 'Location unavailable'}</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60">
        {mapUrl ? (
          <iframe title={`${road.name} map`} src={mapUrl} className="h-80 w-full" loading="lazy" />
        ) : (
          <div className="flex h-80 items-center justify-center px-6 text-center text-sm text-slate-400">
            Map preview unavailable for this road segment.
          </div>
        )}
      </div>
    </section>
  );
}
