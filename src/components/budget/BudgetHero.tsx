"use client";

import { ArrowUpRight, Landmark, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export interface BudgetHeroProps {
  title?: string;
  subtitle?: string;
  summary?: string;
}

export function BudgetHero({
  title = "Budget Oversight",
  subtitle = "Track releases, anomalies, and state-level spending performance.",
  summary = "A centralized dashboard for budget visibility, accountability, and variance detection.",
}: BudgetHeroProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 shadow-2xl shadow-black/30"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
            <Landmark className="h-3.5 w-3.5" />
            Budget Intelligence
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">{subtitle}</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{summary}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:w-[360px] lg:flex-none">
          {[
            { label: "Risk scan", value: "Active", icon: ShieldAlert },
            { label: "Exports", value: "CSV / PDF", icon: ArrowUpRight },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-400">{item.label}</p>
                <item.icon className="h-4 w-4 text-cyan-300" />
              </div>
              <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}