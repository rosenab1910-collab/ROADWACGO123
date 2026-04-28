"use client";

import { CalendarClock, CircleDollarSign } from "lucide-react";

export interface FundReleaseTimelineItem {
  label: string;
  amount: string;
  date: string;
  status?: string;
}

export interface FundReleaseTimelineProps {
  items: FundReleaseTimelineItem[];
}

export function FundReleaseTimeline({ items }: FundReleaseTimelineProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
      <div className="mb-4 flex items-center gap-2">
        <CalendarClock className="h-5 w-5 text-cyan-300" />
        <h3 className="text-base font-semibold text-white">Fund release timeline</h3>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={`${item.label}-${item.date}`} className="flex gap-3">
            <div className="mt-1 rounded-full bg-cyan-400/15 p-2 text-cyan-300">
              <CircleDollarSign className="h-4 w-4" />
            </div>
            <div className="flex-1 border-b border-white/10 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-white">{item.label}</p>
                <p className="text-sm text-slate-400">{item.date}</p>
              </div>
              <p className="mt-1 text-sm text-slate-300">{item.amount}</p>
              {item.status ? <p className="mt-1 text-xs uppercase tracking-wide text-cyan-300">{item.status}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}