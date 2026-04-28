'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, MapPinned, ShieldCheck } from 'lucide-react';

import { GradientButton } from '@/components/ui/GradientButton';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

type HeroSectionProps = {
  className?: string;
};

const heroHighlights = [
  {
    icon: AlertTriangle,
    title: 'Issue first',
    text: 'Surface urgent defects before they become hazards.',
  },
  {
    icon: MapPinned,
    title: 'Route aware',
    text: 'Focus on roads, corridors, and local problem zones.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted workflow',
    text: 'A clean path from report to review to resolution.',
  },
] as const;

export function HeroSection({ className }: HeroSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className={cn(
        'relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.18),_transparent_42%),linear-gradient(180deg,rgba(3,7,18,0.96),rgba(2,6,23,1))] py-20 sm:py-24',
        className,
      )}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative z-10 flex flex-col justify-center"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 backdrop-blur">
            <ShieldCheck className="h-4 w-4" />
            RoadWatch active monitoring
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Safer roads start with{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
              faster visibility
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Track complaints, spot high-risk road conditions, and prioritize the routes
            that need attention most — all in one command center built for RoadWatch.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <GradientButton href="/complaints" className="shadow-lg shadow-emerald-500/20">
              Explore live complaints
              <ArrowRight className="ml-2 h-4 w-4" />
            </GradientButton>

            <Link
              href="#stats"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
            >
              View road health metrics
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <Icon className="h-5 w-5 text-emerald-300" />
                  <h2 className="mt-3 text-sm font-semibold text-white">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{item.text}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 via-cyan-400/10 to-sky-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">RoadWatch</p>
                <h2 className="mt-1 text-lg font-semibold text-white">Live operational view</h2>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                Active
              </span>
            </div>

            <div className="mt-5 grid gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-300">Open complaints</p>
                <div className="mt-2 flex items-end justify-between">
                  <span className="text-3xl font-semibold text-white">128</span>
                  <span className="text-sm text-emerald-300">+12 today</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">Critical roads</p>
                  <p className="mt-2 text-2xl font-semibold text-white">24</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">Avg response</p>
                  <p className="mt-2 text-2xl font-semibold text-white">3.4h</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-300">Priority update</p>
                <p className="mt-2 text-sm leading-6 text-white">
                  Ward 12 resurfacing issue escalated to the top queue after a fresh citizen
                  report and field inspection.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
