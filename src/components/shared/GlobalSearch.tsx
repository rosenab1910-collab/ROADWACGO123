"use client";

import { useMemo, useState } from "react";
import { Search, X, MapPin, Wallet, AlertCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const roadResults = [
  { id: "nh-48", label: "NH 48", meta: "National Highway • Delhi", href: "/dashboard" },
  { id: "mumbai-pune", label: "Mumbai Pune Highway", meta: "State Highway • Maharashtra", href: "/dashboard" },
];

export function GlobalSearch() {
  const [isOpen] = useState(false);
  const [query] = useState("");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return roadResults;
    return roadResults.filter((item) => item.label.toLowerCase().includes(normalized));
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-black/70 p-4 backdrop-blur-sm">
      <div className="mx-auto mt-24 w-full max-w-2xl rounded-3xl border border-white/10 bg-[var(--card)] p-4 shadow-2xl">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            value={query}
            readOnly
            placeholder="Search roads, budgets, complaints..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-500"
          />
          <button type="button" className="rounded-full p-1 text-slate-400">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {results.map((result) => (
            <Link
              key={result.id}
              href={result.href}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              <div>
                <p className="font-medium text-white">{result.label}</p>
                <p className="text-xs text-slate-400">{result.meta}</p>
              </div>
              <MapPin className="h-4 w-4 text-[var(--primary)]" />
            </Link>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-300">
            <Wallet className="mb-2 h-4 w-4 text-[var(--primary)]" />
            Budgets
          </button>
          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-300">
            <AlertCircle className="mb-2 h-4 w-4 text-[var(--danger)]" />
            Complaints
          </button>
          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-300">
            <Search className="mb-2 h-4 w-4 text-[var(--secondary)]" />
            Pages
          </button>
        </div>
      </div>
    </div>
  );
}
