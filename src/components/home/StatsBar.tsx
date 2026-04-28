'use client';

import { motion } from 'framer-motion';
import { AlertCircle, Map, Route, ShieldCheck } from 'lucide-react';

import roads from '@/data/roads.json';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

type StatsBarProps = {
  className?: string;
};

type RoadItem = {
  id?: string | number;
  name?: string;
  status?: string;
  severity?: string;
};

const roadItems = roads as RoadItem[];

export function StatsBar({ className }: StatsBarProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  const totalRoads = roadItems.length;
  const flaggedRoads = roadItems.filter((road) => {
    const value = `${road.status ?? ''} ${road.severity ?? ''}`.toLowerCase();
    return value.includes('high') || value.includes('critical') || value.includes('flag');
  }).length;

  const monitoredRoads = Math.max(totalRoads - flaggedRoads, 0);

  const stats = [
    { label: 'Road segments', value: totalRoads.toString(), icon: Route },
    { label: 'Flagged issues', value: flaggedRoads.toString(), icon: AlertCircle },
    { label: 'Monitored routes', value: monitoredRoads.toString(), icon: Map },
    { label: 'Response readiness', value: '99%', icon: ShieldCheck },
  ];

  return (
    <section
      id="stats"
      ref={ref}
      className={cn('border-b border-white/10 bg-slate-950/95 py-10', className)}
    >
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{stat.label}</p>
              <stat.icon className="h-4 w-4 text-emerald-300" />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}