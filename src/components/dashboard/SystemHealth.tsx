'use client';

const checks = [
  { name: 'API uptime', value: '99.98%', color: 'bg-secondary-500' },
  { name: 'Camera network', value: 'Healthy', color: 'bg-primary-500' },
  { name: 'Storage', value: '68% used', color: 'bg-accent-500' },
];

export function SystemHealth() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">System health</h2>
      <div className="mt-4 space-y-4">
        {checks.map((check) => (
          <div key={check.name} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 rounded-full ${check.color}`} />
              <span className="text-sm text-slate-300">{check.name}</span>
            </div>
            <span className="text-sm text-white">{check.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}