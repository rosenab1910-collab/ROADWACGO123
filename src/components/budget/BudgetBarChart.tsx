"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface BudgetBarChartDatum {
  name: string;
  value: number;
}

export interface BudgetBarChartProps {
  data: BudgetBarChartDatum[];
  color?: string;
}

export function BudgetBarChart({ data, color = "#22d3ee" }: BudgetBarChartProps) {
  return (
    <div className="h-[340px] rounded-2xl border border-white/10 bg-slate-950/70 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "#020617",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 16,
              color: "#fff",
            }}
          />
          <Bar dataKey="value" fill={color} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}