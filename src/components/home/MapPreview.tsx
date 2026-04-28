'use client';

import { useMemo } from 'react';
import roadsData from '@/data/roads.json';

type RoadCondition = 'excellent' | 'good' | 'fair' | 'poor' | 'critical';

type RoadRecord = {
  id?: string | number;
  name?: string;
  road_name?: string;
  condition?: string;
  status?: string;
  district?: string;
  updatedAt?: string;
};

type MapPreviewProps = {
  className?: string;
};

const CONDITION_STYLES: Record<
  RoadCondition,
  { label: string; color: string; ring: string }
> = {
  excellent: { label: 'Excellent', color: '#22c55e', ring: 'rgba(34,197,94,0.18)' },
  good: { label: 'Good', color: '#84cc16', ring: 'rgba(132,204,22,0.18)' },
  fair: { label: 'Fair', color: '#f59e0b', ring: 'rgba(245,158,11,0.18)' },
  poor: { label: 'Poor', color: '#f97316', ring: 'rgba(249,115,22,0.18)' },
  critical: { label: 'Critical', color: '#ef4444', ring: 'rgba(239,68,68,0.18)' },
};

function normalizeCondition(condition?: string, status?: string): RoadCondition {
  const value = (condition ?? status ?? 'fair').toLowerCase();
  if (value.includes('excellent')) return 'excellent';
  if (value.includes('good')) return 'good';
  if (value.includes('poor')) return 'poor';
  if (value.includes('critical') || value.includes('severe')) return 'critical';
  return 'fair';
}

function getRoadName(road: RoadRecord): string {
  return road.name ?? road.road_name ?? `Road ${road.id ?? ''}`.trim();
}

export default function MapPreview({ className }: MapPreviewProps) {
  const roads = useMemo(() => roadsData as unknown as RoadRecord[], []);
  const previewRoads = roads.slice(0, 5);

  return (
    <section className={className ?? 'grid gap-6 lg:grid-cols-[1.2fr_0.8fr]'}>
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
        <div className="border-b border-white/10 px-6 py-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
            Live road conditions
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Map preview with condition markers</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Explore road segments from the mock dataset. Color-coded markers surface road condition
            at a glance, with detailed status cards for quick inspection.
          </p>
        </div>

        <div className="grid gap-4 p-4 lg:grid-cols-[1fr_220px]">
          <div className="min-h-[360px] rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.15),transparent_35%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,0.98))] p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Road network snapshot</p>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                Static preview
              </span>
            </div>

            <div className="grid gap-3">
              {previewRoads.map((road, index) => {
                const condition = normalizeCondition(road.condition, road.status);
                const styles = CONDITION_STYLES[condition];
                const roadName = getRoadName(road);

                return (
                  <div
                    key={road.id ?? `${roadName}-${index}`}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{roadName}</p>
                      <p className="text-xs text-slate-400">{road.district ?? 'Unknown district'}</p>
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold"
                      style={{ color: styles.color, backgroundColor: styles.ring }}
                    >
                      {styles.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">Condition legend</p>
            <div className="mt-4 space-y-3">
              {(Object.keys(CONDITION_STYLES) as RoadCondition[]).map((condition) => {
                const styles = CONDITION_STYLES[condition];
                return (
                  <div key={condition} className="flex items-center gap-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: styles.color, boxShadow: `0 0 0 6px ${styles.ring}` }}
                    />
                    <div>
                      <p className="text-sm font-medium text-white">{styles.label}</p>
                      <p className="text-xs text-slate-400">{condition} road segments</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-slate-950/80 p-3">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-300/70">Network view</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                The same road dataset can power a lightweight 3D network preview once the renderer is
                reintroduced.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
          Route health summary
        </p>
        <div className="mt-4 grid gap-3">
          {previewRoads.map((road, index) => {
            const condition = normalizeCondition(road.condition, road.status);
            const styles = CONDITION_STYLES[condition];
            const roadName = getRoadName(road);

            return (
              <div key={`${roadName}-${index}-summary`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-medium text-white">{roadName}</p>
                <p className="mt-1 text-sm text-slate-300">{styles.label} condition</p>
                {road.updatedAt ? (
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">
                    Updated {road.updatedAt}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
