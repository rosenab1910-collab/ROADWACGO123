'use client';

import { SectionHeader } from '@/components/shared/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { howItWorks } from './homeData';

export function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={isVisible ? 'animate-fade-up' : 'opacity-0 translate-y-6'}>
          <SectionHeader
            label="How it works"
            title="A simple flow from search to safer travel"
            subtitle="Road Watch keeps the experience lightweight: search, review, and act without digging through clutter."
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {howItWorks.map((step, index) => (
            <article
              key={step.step}
              className={`rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg transition-all duration-500 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-lg font-bold text-slate-950">
                {step.step}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
