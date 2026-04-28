'use client';

interface ComplaintItem {
  id: string;
  title: string;
  location: string;
  priority: 'High' | 'Medium' | 'Low';
  status: string;
}

const complaints: ComplaintItem[] = [
  { id: 'C-2041', title: 'Pothole cluster on Ring Road', location: 'Zone 3', priority: 'High', status: 'Pending review' },
  { id: 'C-2042', title: 'Signal outage at MG Junction', location: 'Zone 1', priority: 'Medium', status: 'Assigned' },
  { id: 'C-2043', title: 'Illegal parking complaint', location: 'Zone 7', priority: 'Low', status: 'Escalated' },
];

const priorityClasses: Record<ComplaintItem['priority'], string> = {
  High: 'bg-danger-500/15 text-danger-300',
  Medium: 'bg-accent-500/15 text-accent-300',
  Low: 'bg-secondary-500/15 text-secondary-300',
};

export function ComplaintQueue() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Complaint queue</h2>
      <div className="mt-4 space-y-3">
        {complaints.map((item) => (
          <article key={item.id} className="rounded-xl border border-dark-600 bg-dark-700 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-white">{item.title}</p>
                <p className="text-sm text-slate-400">
                  {item.id} · {item.location}
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${priorityClasses[item.priority]}`}>
                {item.priority}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400">{item.status}</p>
          </article>
        ))}
      </div>
    </section>
  );
}