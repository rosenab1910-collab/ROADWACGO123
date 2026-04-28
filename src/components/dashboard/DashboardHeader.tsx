'use client';

import { Bell, Search } from 'lucide-react';

export interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
  userName?: string;
}

export function DashboardHeader({
  title = 'Dashboard',
  subtitle = 'Operational overview and live activity',
  userName = 'Officer',
}: DashboardHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-dark-600 bg-dark-800/80 p-5 shadow-lg shadow-black/10 backdrop-blur">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Welcome back</p>
          <h1 className="text-2xl font-semibold text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-dark-600 bg-dark-700 px-4 py-2 text-sm text-slate-400">
            <Search className="h-4 w-4" />
            <span>Search incidents</span>
          </div>
          <button className="rounded-full border border-dark-600 bg-dark-700 p-2 text-slate-300 transition hover:border-primary-500 hover:text-white">
            <Bell className="h-4 w-4" />
          </button>
          <div className="rounded-full bg-primary-600 px-4 py-2 text-sm font-medium text-white">
            {userName}
          </div>
        </div>
      </div>
    </div>
  );
}