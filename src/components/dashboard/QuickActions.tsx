'use client';

import { Plus, Printer, Send } from 'lucide-react';

const actions = [
  { label: 'New assignment', icon: Plus },
  { label: 'Generate report', icon: Printer },
  { label: 'Send update', icon: Send },
];

export function QuickActions() {
  return (
    <section className="rounded-2xl border border-dark-600 bg-dark-800 p-5">
      <h2 className="text-lg font-semibold text-white">Quick actions</h2>
      <div className="mt-4 grid gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              className="flex items-center gap-3 rounded-xl border border-dark-600 bg-dark-700 px-4 py-3 text-left text-sm text-slate-300 transition hover:border-primary-500 hover:text-white"
            >
              <Icon className="h-4 w-4 text-primary-300" />
              {action.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}