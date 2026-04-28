"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPinned, MessageSquarePlus, TrendingUp } from "lucide-react";
import { ActivityTicker } from "@/components/community/ActivityTicker";
import { CommunityFeed } from "@/components/community/CommunityFeed";
import { CommunityFilters } from "@/components/community/CommunityFilters";
import { CommunityMap } from "@/components/community/CommunityMap";
import { CommunityStats } from "@/components/community/CommunityStats";
import { IssueCreateModal } from "@/components/community/IssueCreateModal";
import { TrendingIssues } from "@/components/community/TrendingIssues";
import { useAuthStore } from "@/store/useAuthStore";
import type { CommunityView } from "@/components/community/community-types";

export default function CommunityPage() {
  const user = useAuthStore((state) => state.user);
  const language = useAuthStore((state) => state.preferredLanguage);
  const [view, setView] = useState<CommunityView>("feed");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const heroStats = useMemo(
    () => [
      { value: "2,847", label: "Reports Today", color: "text-[var(--primary)]", pulse: true },
      { value: "127", label: "Resolved Today", color: "text-[var(--secondary)]" },
      { value: "50,247", label: "Active Citizens", color: "text-[var(--accent)]" },
      { value: "847", label: "In Progress", color: "text-amber-400" },
    ],
    [],
  );

  return (
    <main className="min-h-screen pb-24">
      <div className="relative overflow-hidden px-4 py-12 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 to-transparent pointer-events-none" />

        <ActivityTicker />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mt-4 inline-block rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
            👥 Citizens Making a Difference
          </span>
          <h1 className="mt-4 text-4xl font-black text-white">Community Road Watch</h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-400">
            Join thousands of citizens reporting, upvoting, and resolving road issues across India together.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {heroStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center gap-1">
                {stat.pulse && (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" />
                  </span>
                )}
                <p className={`font-black ${stat.color} text-2xl`}>{stat.value}</p>
              </div>
              <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <CommunityFilters language={language} onViewChange={setView} />

      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-4">
          <motion.button
            onClick={() => setIsCreateOpen(true)}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center gap-3 rounded-2xl border border-dark-600 bg-dark-700 p-4 text-left text-slate-400 transition hover:border-secondary/30 hover:text-white"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20 text-secondary">
              <MessageSquarePlus className="h-5 w-5" />
            </div>
            <span className="flex-1">{user ? `${user.name}, share a road issue or update` : "Share a road issue or update"}</span>
            <div className="flex gap-2 text-slate-500">
              <MapPinned className="h-4 w-4" />
              <TrendingUp className="h-4 w-4" />
            </div>
          </motion.button>

          {view === "feed" && <CommunityFeed language={language} />}
          {view === "map" && <CommunityMap />}
          {view === "trending" && <TrendingIssues language={language} />}
        </div>

        <div className="space-y-6">
          <CommunityStats />
          <TrendingIssues language={language} compact />
        </div>
      </div>

      <IssueCreateModal open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </main>
  );
}
