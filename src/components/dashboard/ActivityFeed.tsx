'use client';

const activities = [
  { time: '09:15', message: 'Patrol team dispatched to Sector 8', tone: 'text-primary-300' },
  { time: '10:40', message: 'New complaint escalated by citizen app', tone: 'text-accent-300' },
  { time: '11:20', message: 'Road closure updated for parade route', tone: 'text-secondary-300' },
];

export function ActivityFeed() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Activity feed</h2>
      <div className="mt-4 space-y-4">
        {activities.map((activity) => (
          <div key={`${activity.time}-${activity.message}`} className="flex gap-4">
            <div className="w-14 shrink-0 text-sm text-slate-400">{activity.time}</div>
            <p className={`text-sm ${activity.tone}`}>{activity.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}