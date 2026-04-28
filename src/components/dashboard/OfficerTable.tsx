'use client';

interface OfficerRow {
  name: string;
  unit: string;
  status: string;
}

const officers: OfficerRow[] = [
  { name: 'A. Sharma', unit: 'Traffic', status: 'On duty' },
  { name: 'R. Khan', unit: 'Control Room', status: 'Available' },
  { name: 'P. Verma', unit: 'Field Ops', status: 'Patrolling' },
];

export function OfficerTable() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Officer roster</h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-dark-600">
        <table className="min-w-full divide-y divide-dark-600 text-left">
          <thead className="bg-dark-700">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-400">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-400">Unit</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-600 bg-dark-800">
            {officers.map((officer) => (
              <tr key={officer.name}>
                <td className="px-4 py-3 text-sm text-white">{officer.name}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{officer.unit}</td>
                <td className="px-4 py-3 text-sm text-slate-300">{officer.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}