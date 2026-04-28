"use client";

import { AlertTriangle, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export interface AnomalyAlertProps {
  title?: string;
  message: string;
  severity?: "low" | "medium" | "high";
}

export function AnomalyAlert({
  title = "Anomaly detected",
  message,
  severity = "medium",
}: AnomalyAlertProps) {
  const tone =
    severity === "high"
      ? "border-red-500/20 bg-red-500/10 text-red-200"
      : severity === "low"
        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
        : "border-amber-500/20 bg-amber-500/10 text-amber-200";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl border p-4 ${tone}`}
    >
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-white/5 p-2">
          {severity === "high" ? (
            <ShieldAlert className="h-5 w-5" />
          ) : (
            <AlertTriangle className="h-5 w-5" />
          )}
        </div>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-1 text-sm leading-6 text-current/80">{message}</p>
        </div>
      </div>
    </motion.div>
  );
}