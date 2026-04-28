"use client";

import type { Language } from "@/types";
import { TrendingUp } from "lucide-react";

interface TrendingIssuesProps {
  language: Language;
  compact?: boolean;
}

const trendingIssues = [
  {
    rank: 1,
    title: "NH48 massive pothole — 3 accidents",
    upvotes: 847,
    location: "Vellore, TN",
    trend: "+234 today",
  },
  {
    rank: 2,
    title: "NH44 bridge collapse risk — urgent",
    upvotes: 623,
    location: "Delhi",
    trend: "+189 today",
  },
  {
    rank: 3,
    title: "SH52 completely flooded since 3 days",
    upvotes: 441,
    location: "Pune, MH",
    trend: "+97 today",
  },
];

export function TrendingIssues({ compact = false }: TrendingIssuesProps) {
  return (
    <div className={`rounded-2xl border border-dark-600 bg-dark-800 p-4 ${compact ? "" : "mb-6"}`}>
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-danger" />
        <h3 className="font-bold text-white">{compact ? "Trending" : "Trending This Week"}</h3>
        <span className="ml-auto rounded-full border border-danger/30 bg-danger/20 px-2 py-0.5 text-xs text-danger">
          🔥 Hot
        </span>
      </div>

      <div className="space-y-3">
        {trendingIssues.map((issue) => (
          <div
            key={issue.rank}
            className="flex cursor-pointer items-center gap-3 rounded-xl p-2 transition-colors hover:bg-dark-700"
          >
            <span
              className={`w-8 flex-shrink-0 text-center text-2xl font-black ${
                issue.rank === 1 ? "text-amber-400" : issue.rank === 2 ? "text-slate-300" : "text-amber-700"
              }`}
            >
              {issue.rank}
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{issue.title}</p>
              <p className="text-xs text-slate-500">{issue.location}</p>
            </div>

            <div className="flex-shrink-0 text-right">
              <p className="text-sm font-bold text-white">⬆️ {issue.upvotes}</p>
              <p className="text-xs text-primary">{issue.trend}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
