"use client";

import CountUp from "react-countup";
import { AlertTriangle, CheckCircle2, CircleDollarSign, TrendingUp } from "lucide-react";
import { BudgetCard } from "./BudgetCard";

export interface BudgetSummaryCardsProps {
  totalBudget: number;
  releasedBudget: number;
  spentBudget: number;
  anomalyCount: number;
  currency?: string;
}

const formatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

export function BudgetSummaryCards({
  totalBudget,
  releasedBudget,
  spentBudget,
  anomalyCount,
  currency = "₦",
}: BudgetSummaryCardsProps) {
  const utilization = totalBudget > 0 ? (spentBudget / totalBudget) * 100 : 0;
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <BudgetCard
        title="Total budget"
        value={`${currency}${formatter.format(totalBudget)}`}
        description="Allocated across all regions and projects."
        icon={<CircleDollarSign className="h-5 w-5 text-cyan-300" />}
      />
      <BudgetCard
        title="Released funds"
        value={`${currency}${formatter.format(releasedBudget)}`}
        description="Funds moved into active release pipeline."
        icon={<TrendingUp className="h-5 w-5 text-emerald-300" />}
        accentClassName="from-emerald-500/20 to-emerald-500/5 ring-emerald-500/20"
      />
      <BudgetCard
        title="Budget spent"
        value={`${currency}${formatter.format(spentBudget)}`}
        description={`Utilization ${utilization.toFixed(1)}% of total.`}
        icon={<CheckCircle2 className="h-5 w-5 text-violet-300" />}
        accentClassName="from-violet-500/20 to-violet-500/5 ring-violet-500/20"
      />
      <BudgetCard
        title="Anomalies"
        value={<CountUp end={anomalyCount} duration={1.2} />}
        description="Potential irregularities detected."
        icon={<AlertTriangle className="h-5 w-5 text-amber-300" />}
        accentClassName="from-amber-500/20 to-amber-500/5 ring-amber-500/20"
      />
    </div>
  );
}