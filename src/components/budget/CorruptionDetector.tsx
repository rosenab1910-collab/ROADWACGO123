"use client";

import { AlertTriangle, SearchCheck } from "lucide-react";

export interface CorruptionDetectorProps {
  score: number;
  signals: string[];
}

export function CorruptionDetector({ score, signals }: CorruptionDetectorProps) {
  const tone =
    score > 75 ? "text-red-300 border-red-500/20 bg-red-500/10" : score > 40 ? "text-amber-200 border-amber-500/20 bg-amber-500/10" : "text-emerald-200 border-emerald-500/20 bg-emerald-500/10";

  return (
    <div className={`rounded-2xl border p-5 ${tone}`}>
      <div className="flex items-center gap-2">
        {score > 40 ? <AlertTriangle className="h-5 w-5" /> : <SearchCheck className="h-5 w-5" />}
        <h3 className="text-base font-semibold text-white">Corruption detector</h3>
      </div>
      <p className="mt-3 text-sm text-current/80">Risk score: {score}/100</p>
      <ul className="mt-4 space-y-2">
        {signals.map((signal) => (
          <li key={signal} className="text-sm text-slate-300">
            • {signal}
          </li>
        ))}
      </ul>
    </div>
  );
}