'use client';

import type { LucideIcon } from 'lucide-react';

export interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  tone?: 'primary' | 'secondary' | 'accent' | 'danger';
}

const toneClasses: Record<NonNullable<MetricCardProps['tone']>, string> = {
  primary: 'border-primary-500/30 bg-primary-500/10 text-primary-300',
  secondary: 'border-secondary-500/30 bg-secondary-500/10 text-secondary-300',
  accent: 'border-accent-500/30 bg-accent-500/10 text-accent-300',
  danger: 'border-danger-500/30 bg-danger-500/10 text-danger-300',
};

export function MetricCard({ title, value, change, icon: Icon, tone = 'primary' }: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-dark-600 bg-dark-800 p-5 shadow-lg shadow-black/10">
      <div className={`mb-4 inline-flex rounded-xl border p-3 ${toneClasses[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-1 text-3xl font-semibold text-white">{value}</p>
        </div>
        <p className="rounded-full bg-dark-700 px-3 py-1 text-xs font-medium text-slate-300">
          {change}
        </p>
      </div>
    </div>
  );
}