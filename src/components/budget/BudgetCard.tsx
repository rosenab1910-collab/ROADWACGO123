"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

export interface BudgetCardProps {
  title: string;
  value: ReactNode;
  description?: string;
  icon?: ReactNode;
  trend?: string;
  accentClassName?: string;
  className?: string;
}

export function BudgetCard({
  title,
  value,
  description,
  icon,
  trend,
  accentClassName = "from-cyan-500/20 to-cyan-500/5 ring-cyan-500/20",
  className = "",
}: BudgetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`rounded-2xl border border-white/10 bg-slate-950/70 p-5 shadow-lg shadow-black/20 backdrop-blur ${accentClassName} ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <div className="mt-2 flex items-end gap-3">
            <h3 className="text-2xl font-semibold tracking-tight text-white">{value}</h3>
            {trend ? <span className="text-xs font-medium text-emerald-400">{trend}</span> : null}
          </div>
          {description ? <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p> : null}
        </div>
        {icon ? (
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-200">{icon}</div>
        ) : null}
      </div>
    </motion.div>
  );
}