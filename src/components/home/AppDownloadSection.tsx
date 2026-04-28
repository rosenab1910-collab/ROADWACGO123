'use client';

import { AppWindow, BadgeCheck, Download } from 'lucide-react';

import { SectionHeader } from '@/components/shared/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { appBadges } from './homeData';

export function AppDownloadSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-8 shadow-2xl shadow-cyan-950/20 md:p-12 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <SectionHeader
                label="Download the app"
                title="Take Road Watch with you on every trip"
                subtitle="Stay connected to live road updates, submit reports on the go, and check conditions before you leave."
              />
              <div className="mt-8 flex flex-wrap gap-4">
                {appBadges.map((badge) => (
                  <a
                    key={badge.name}
                    href={badge.href}
                    className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-400/40 hover:bg-white/10"
                  >
                    <Download className="h-4 w-4 text-cyan-300" />
                    <span>{badge.label}</span>
                  </a>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-emerald-300" />
                  Free to use
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-emerald-300" />
                  Live alerts
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-emerald-300" />
                  Fast reporting
                </span>
              </div>
            </div>

            <div className="relative mx-auto flex h-72 w-56 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 p-4">
              <div className="absolute inset-4 rounded-[1.5rem] bg-gradient-to-b from-cyan-400/20 to-blue-600/10" />
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-between rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-5 text-center">
                <AppWindow className="mt-4 h-10 w-10 text-cyan-300" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Road Watch</p>
                  <p className="mt-2 text-lg font-semibold text-white">Alerts in your pocket</p>
                </div>
                <div className="mb-4 rounded-2xl bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                  Ready for your next route
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
