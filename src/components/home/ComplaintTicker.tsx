'use client';

import { motion } from 'framer-motion';
import { TriangleAlert } from 'lucide-react';

import roads from '@/data/roads.json';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

type ComplaintTickerProps = {
  className?: string;
};

type RoadItem = {
  id?: string | number;
  name?: string;
  location?: string;
  complaint?: string;
  issue?: string;
  status?: string;
};

const roadItems = roads as RoadItem[];

export function ComplaintTicker({ className }: ComplaintTickerProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  const tickerItems = roadItems.slice(0, 6).map((road, index) => ({
    title: road.name ?? road.location ?? `Road ${index + 1}`,
    detail: road.complaint ?? road.issue ?? road.status ?? 'New issue reported',
  }));

  return (
    <section
      id="complaints"
      ref={ref}
      className={cn('border-b border-white/10 bg-slate-950 py-8', className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-2 text-rose-300">
          <TriangleAlert className="h-5 w-5" />
          <p className="text-sm font-medium uppercase tracking-[0.22em]">Complaint ticker</p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
        >
          <div className="flex min-w-max gap-3 p-4">
            {tickerItems.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="flex shrink-0 items-center gap-3 rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-sm text-rose-100"
              >
                <span className="font-medium">{item.title}</span>
                <span className="text-rose-200/80">•</span>
                <span className="text-rose-100/90">{item.detail}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}