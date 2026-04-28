"use client";

import { useMemo } from "react";
import { ArrowLeft, AlertTriangle, BarChart3, CheckCircle2, TrendingUp, Wallet } from "lucide-react";
import Link from "next/link";

import { BudgetTreemap, type BudgetTreemapDatum } from "@/components/budget/BudgetTreemap";
import budgetsData from "@/data/budgets.json";
import { cn } from "@/lib/utils";

type BudgetRecord = {
  id: string;
  road_id: string;
  road_name: string;
  state: string;
  district: string;
  sanctioned_amount: number;
  spent_amount: number;
  financial_year: string;
  project_status: string;
  anomaly_flag?: boolean;
  anomaly_reason?: string;
};

const budgets = budgetsData as BudgetRecord[];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function buildTreemapData(records: BudgetRecord[]): BudgetTreemapDatum[] {
  return records.slice(0, 12).map((record) => ({
    name: record.road_name,
    value: record.sanctioned_amount,
    fill: record.anomaly_flag ? "#ef4444" : "#22d3ee",
  }));
}

export default function BudgetPage() {
  const totalSanctioned = useMemo(
    () => budgets.reduce((sum, record) => sum + record.sanctioned_amount, 0),
    [],
  );
  const totalSpent = useMemo(
    () => budgets.reduce((sum, record) => sum + record.spent_amount, 0),
    [],
  );
  const anomalyCount = useMemo(() => budgets.filter((record) => record.anomaly_flag).length, []);

  const treemapData = useMemo(() => buildTreemapData(budgets), []);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg-secondary)_100%)] px-4 py-6 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-cyan-200 hover:text-cyan-100">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
          <Link href="/roads" className="text-sm text-slate-300 hover:text-white">
            Browse roads
          </Link>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                <Wallet className="h-3.5 w-3.5" />
                Budget transparency
              </div>
              <h1 className="text-3xl font-bold sm:text-5xl">Track road spending by project</h1>
              <p className="text-sm leading-7 text-slate-300 sm:text-base">
                Review sanctioned versus spent amounts, identify anomalies, and inspect which road projects need attention.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Sanctioned</p>
                <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(totalSanctioned)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Spent</p>
                <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(totalSpent)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Anomalies</p>
                <p className="mt-2 text-2xl font-semibold text-white">{anomalyCount}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-cyan-300" />
              <h2 className="text-xl font-semibold">Funding heatmap</h2>
            </div>
            <BudgetTreemap data={treemapData} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-300" />
              <h2 className="text-xl font-semibold">Budget insights</h2>
            </div>

            <div className="space-y-3">
              {budgets.slice(0, 6).map((record) => {
                const spentRatio = Math.min(100, Math.round((record.spent_amount / record.sanctioned_amount) * 100));

                return (
                  <div key={record.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-white">{record.road_name}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          {record.state} • {record.financial_year} • {record.project_status}
                        </p>
                      </div>
                      {record.anomaly_flag ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-1 text-xs font-medium text-red-200">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Flagged
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-xs font-medium text-emerald-200">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Normal
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Spent</span>
                        <span>{spentRatio}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={cn("h-full rounded-full", record.anomaly_flag ? "bg-red-400" : "bg-cyan-400")}
                          style={{ width: `${spentRatio}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                        <p className="text-slate-400">Sanctioned</p>
                        <p className="mt-1 font-medium text-white">{formatCurrency(record.sanctioned_amount)}</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                        <p className="text-slate-400">Spent</p>
                        <p className="mt-1 font-medium text-white">{formatCurrency(record.spent_amount)}</p>
                      </div>
                    </div>

                    {record.anomaly_flag && record.anomaly_reason ? (
                      <p className="mt-3 text-xs leading-5 text-red-200">{record.anomaly_reason}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
