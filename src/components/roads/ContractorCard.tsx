type ContractorRecord = {
  id?: string | number;
  road_id?: string | number;
  name?: string;
  company?: string;
  contractor_name?: string;
  status?: string;
  role?: string;
  phone?: string;
  email?: string;
};

type ContractorCardProps = {
  contractors: ContractorRecord[];
  roadName: string;
};

export default function ContractorCard({ contractors, roadName }: ContractorCardProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl" id="contractors">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Contractors</p>
        <h2 className="mt-1 text-xl font-semibold text-white">Assigned to {roadName}</h2>
      </div>

      <div className="space-y-3">
        {contractors.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-slate-400">No contractor records are linked to this road.</p>
        ) : (
          contractors.map((contractor, index) => (
            <div key={String(contractor.id ?? index)} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="font-medium text-white">{contractor.name ?? contractor.company ?? contractor.contractor_name ?? 'Unknown contractor'}</p>
              <p className="mt-1 text-sm text-slate-400">{contractor.role ?? contractor.status ?? 'Assigned vendor'}</p>
              <div className="mt-3 space-y-1 text-sm text-slate-300">
                {contractor.phone ? <p>Phone: {contractor.phone}</p> : null}
                {contractor.email ? <p>Email: {contractor.email}</p> : null}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}