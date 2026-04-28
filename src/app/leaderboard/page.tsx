"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { leaderboardData } from "@/data/community";
import { useAuthStore } from "@/store/useAuthStore";

const badgeEmoji: Record<string, string> = {
  road_guardian: "🛡️",
  rti_warrior: "⚖️",
  community_star: "⭐",
  first_report: "🌟",
  road_explorer: "🔍",
};

export default function LeaderboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <main className="min-h-screen pb-24">
      <section className="bg-gradient-to-b from-amber-500/10 to-transparent px-4 py-10 text-center">
        <Trophy className="mx-auto mb-4 h-16 w-16 text-amber-400" />
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-black text-white">
          Road Warriors Leaderboard
        </h1>
        <p className="mt-2 text-slate-400">Citizens making the biggest difference</p>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex items-end justify-center gap-4">
          {leaderboardData.slice(0, 3).map((entry, index) => {
            const heights = ["h-20", "h-28", "h-14"];
            const gradients = [
              "from-slate-500 to-slate-400",
              "from-amber-600 to-amber-400",
              "from-amber-800 to-amber-700",
            ];

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className="flex-1 max-w-[140px]"
              >
                <div className="mb-2 text-center">
                  <div className="relative inline-block">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(entry.name)}&background=random&color=fff&size=${index === 1 ? 64 : 56}`}
                      alt={entry.name}
                      className={`rounded-full border-4 ${index === 1 ? "h-16 w-16 border-amber-400" : "h-14 w-14 border-slate-400"}`}
                    />
                    {index === 1 ? <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl">👑</div> : null}
                  </div>
                  <p className="mt-2 truncate text-sm font-bold text-white">{entry.name}</p>
                  <p className="text-xs text-slate-400">{entry.points} pts</p>
                </div>
                <div className={`flex ${heights[index]} items-center justify-center rounded-t-2xl bg-gradient-to-t ${gradients[index]}`}>
                  <span className="text-2xl font-black text-white">{index + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid gap-3">
          {leaderboardData.slice(3).map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-4 rounded-2xl border border-dark-600 bg-dark-700 p-4"
            >
              <span className="w-8 flex-shrink-0 text-center text-xl font-black text-slate-500">{entry.rank}</span>
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(entry.name)}&background=random&color=fff&size=40`}
                alt={entry.name}
                className="h-10 w-10 flex-shrink-0 rounded-full border-2 border-dark-500"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-white">{entry.name}</p>
                <p className="text-xs text-slate-500">
                  {entry.location} • {entry.reportsCount} reports
                </p>
              </div>
              <div className="flex flex-shrink-0 gap-1">
                {entry.badges.slice(0, 2).map((badge) => (
                  <span key={badge} title={badge} className="text-base">
                    {badgeEmoji[badge] || "🏅"}
                  </span>
                ))}
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="font-bold text-amber-400">{entry.points}</p>
                <p className="text-xs text-slate-600">points</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mx-4 mt-6 rounded-2xl border border-secondary/30 bg-secondary/10 p-4">
          <p className="mb-1 text-sm font-semibold text-secondary">Your Rank</p>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-black text-white">#247</span>
            <div>
              <p className="font-medium text-white">{user?.name || "Your profile"}</p>
              <p className="text-xs text-slate-400">127 points • 23 reports</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-sm text-secondary">+48 pts to reach #200</p>
              <p className="text-xs text-slate-500">File 3 more complaints</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
