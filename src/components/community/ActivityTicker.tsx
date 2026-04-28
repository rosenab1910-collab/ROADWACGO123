"use client";

import { motion } from "framer-motion";

const activities = [
  "🟢 Pothole on NH48 RESOLVED — Vellore, TN",
  "🔴 New: Waterlogging reported — Pune, MH",
  "⬆️ 47 people upvoted: Road collapse NH44",
  "✅ Budget anomaly flagged — ₹15L recovered",
  "🆕 Emergency SOS used: NH48 accident helped",
  "💬 Officer responded to complaint RW-2024-00847",
  "🏆 Ravi Kumar earned 'Road Guardian' badge",
  "🔴 Critical: Missing barrier NH7 — 23 upvotes",
  "🟡 SH52 repair started — Nashik district",
  "📢 RTI filed for NH44 budget — Chennai",
];

export function ActivityTicker() {
  return (
    <div className="relative mb-8 overflow-hidden border-b border-dark-600 bg-dark-800 py-2">
      <div className="flex items-center gap-3">
        <div className="flex flex-shrink-0 items-center gap-2 border-r border-dark-600 px-4">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
          </span>
          <span className="whitespace-nowrap text-xs font-bold text-white">LIVE</span>
        </div>

        <div className="flex-1 overflow-hidden">
          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap"
          >
            {[...activities, ...activities].map((activity, index) => (
              <span key={`${activity}-${index}`} className="text-xs text-slate-400">
                {activity}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
