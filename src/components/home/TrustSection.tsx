'use client';

import { ShieldCheck, TrendingUp, Users } from 'lucide-react';

import { SectionHeader } from '@/components/shared/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { trustMetrics } from './homeData';

const icons = [ShieldCheck, Users, TrendingUp];

export function TrustSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={isVisible ? 'animate-fade-up' : 'opacity-0 translate-y-6'}>
          <SectionHeader
            label="Trust & reliability"
            title="Built for confidence, clarity, and community"
            subtitle="We focus on signal quality, fast updates, and a simple design that makes the right information easy to trust."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {trustMetrics.map((metric, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                key={metric.label}
                className={`rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-lg transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-3xl font-bold text-white">{metric.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-400">{metric.label}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
