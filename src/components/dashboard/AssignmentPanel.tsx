'use client';

const tasks = [
  { label: 'Morning patrol allocation', progress: 82 },
  { label: 'Traffic camera maintenance', progress: 63 },
  { label: 'Incident follow-ups', progress: 45 },
];

export function AssignmentPanel() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Assignment panel</h2>
      <div className="mt-4 space-y-4">
        {tasks.map((task) => (
          <div key={task.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">{task.label}</span>
              <span className="text-slate-400">{task.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-dark-700">
              <div className="h-2 rounded-full bg-primary-500" style={{ width: `${task.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}