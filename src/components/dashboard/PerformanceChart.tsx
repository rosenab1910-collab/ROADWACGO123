'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { name: 'Mon', value: 35 },
  { name: 'Tue', value: 48 },
  { name: 'Wed', value: 42 },
  { name: 'Thu', value: 58 },
  { name: 'Fri', value: 62 },
  { name: 'Sat', value: 71 },
  { name: 'Sun', value: 64 },
];

export function PerformanceChart() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Performance trend</h2>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="performanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ background: '#111827', border: '1px solid #334155', borderRadius: 12 }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="url(#performanceFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}