'use client';

import { AlertTriangle, MapPinned, Route, ShieldCheck, Smartphone, Users } from 'lucide-react';

import { SectionHeader } from '@/components/shared/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { features } from './homeData';

const iconMap = {
  AlertTriangle,
  Users,
  Route,
  ShieldCheck,
  Smartphone,
  MapPinned,
} as const;

export function FeaturesGrid() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={isVisible ? 'opacity-100 transition-opacity duration-500' : 'opacity-0'}>
          <SectionHeader
            label="Why Road Watch"
            title="Everything you need to spot road issues faster"
            subtitle="A simple, reliable toolkit for checking road conditions, sharing updates, and making better travel decisions."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] ?? Route;
            return (
              <article
                key={feature.title}
                className={`rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}