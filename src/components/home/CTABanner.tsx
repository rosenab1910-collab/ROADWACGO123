'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BellRing } from 'lucide-react';

import { GradientButton } from '@/components/ui/GradientButton';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

type CTABannerProps = {
  className?: string;
};

export function CTABanner({ className }: CTABannerProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className={cn(
        'border-t border-white/10 bg-[linear-gradient(135deg,rgba(6,78,59,0.9),rgba(8,47,73,0.95))] py-16',
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.55 }}
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/10 bg-slate-950/35 px-6 py-8 shadow-2xl shadow-black/20 backdrop-blur md:flex-row md:items-center md:px-8"
      >
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-200">
            <BellRing className="h-3.5 w-3.5" />
            RoadWatch alerts
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Stay ahead of road issues before they spread.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
            Build a faster response loop for complaints, inspections, and repair priorities
            with a dashboard made for road operations teams.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <GradientButton href="/complaints">
            Get started
            <ArrowRight className="ml-2 h-4 w-4" />
          </GradientButton>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
          >
            See live stats
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
