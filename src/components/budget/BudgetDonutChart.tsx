"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export interface BudgetDonutChartDatum {
  name: string;
  value: number;
  color?: string;
}

export interface BudgetDonutChartProps {
  data: BudgetDonutChartDatum[];
}

export function BudgetDonutChart({ data }: BudgetDonutChartProps) {
  return (
    <div className="h-[340px] rounded-2xl border border-white/10 bg-slate-950/70 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            contentStyle={{
              background: "#020617",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 16,
              color: "#fff",
            }}
          />
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={72} outerRadius={110} paddingAngle={3}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color ?? "#22d3ee"} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}