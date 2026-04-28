"use client";

const stats = [
  { value: "50,247", label: "Active Citizens", color: "text-[var(--accent)]" },
  { value: "2,847", label: "Reports Today", color: "text-[var(--primary)]" },
  { value: "127", label: "Resolved Today", color: "text-[var(--secondary)]" },
  { value: "847", label: "In Progress", color: "text-amber-400" },
];

export function CommunityStats() {
  return (
    <div className="rounded-3xl border border-dark-600 bg-dark-700 p-5">
      <h3 className="mb-4 font-semibold text-white">Community Stats</h3>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-dark-600 bg-dark-800 p-4 text-center">
            <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
            <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
