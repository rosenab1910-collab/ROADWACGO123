'use client';

import { useEffect, useMemo, useState } from 'react';
import { Mic, MicOff, Search, Sparkles, X } from 'lucide-react';

import { SectionHeader } from '@/components/shared/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import roads from '@/data/roads.json';

type RoadRecord = {
  name?: string;
  roadName?: string;
  city?: string;
  county?: string;
  state?: string;
  status?: string;
  severity?: string;
  incidentCount?: number;
  updatedAt?: string;
  description?: string;
  tags?: string[];
};

type SpeechRecognitionResultLike = {
  transcript?: string;
};

type SpeechRecognitionAlternativeLike = {
  transcript: string;
};

type SpeechRecognitionResultListLike = {
  [index: number]: SpeechRecognitionAlternativeLike;
};

type SpeechRecognitionEventLike = {
  results: ArrayLike<SpeechRecognitionResultListLike>;
};

type SpeechRecognitionInstanceLike = {
  lang: string;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
};

type SpeechRecognitionConstructorLike = new () => SpeechRecognitionInstanceLike;

type SpeechRecognitionWindow = Window &
  typeof globalThis & {
    webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
    SpeechRecognition?: SpeechRecognitionConstructorLike;
  };

const typedRoads = roads as RoadRecord[];

function getRoadLabel(road: RoadRecord): string {
  return road.name ?? road.roadName ?? 'Unnamed road';
}

function getRoadMeta(road: RoadRecord): string {
  return [road.city, road.county, road.state].filter(Boolean).join(', ');
}

export function LiveSearchDemo() {
  const { ref, isVisible } = useScrollAnimation();
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    setSpeechSupported(
      typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window),
    );
  }, []);

  const filteredRoads = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return typedRoads.slice(0, 5);
    }

    return typedRoads
      .filter((road) => {
        const haystack = [
          getRoadLabel(road),
          getRoadMeta(road),
          road.status,
          road.severity,
          road.description,
          road.tags?.join(' '),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        return haystack.includes(normalized);
      })
      .slice(0, 6);
  }, [query]);

  const resultsCount = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return typedRoads.length;

    return typedRoads.filter((road) => {
      const haystack = [getRoadLabel(road), getRoadMeta(road), road.status, road.severity, road.description]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    }).length;
  }, [query]);

  const startSpeechRecognition = () => {
    const speechWindow = window as SpeechRecognitionWindow;
    const SpeechRecognitionAPI = speechWindow.webkitSpeechRecognition ?? speechWindow.SpeechRecognition;

    if (!SpeechRecognitionAPI) return;

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? '';
      setQuery(transcript);
    };
    setIsListening(true);
    recognition.start();
  };

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={isVisible ? 'animate-fade-up' : 'opacity-0 translate-y-6'}>
          <SectionHeader
            label="Live Search"
            title="Search roads as conditions change"
            subtitle="Try a city, street name, or condition keyword to explore matching road reports in real time."
          />
        </div>

        <div
          className={`mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] transition-opacity duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-cyan-950/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by road, city, status, or incident..."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-12 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                />
                {query.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>

              <button
                type="button"
                onClick={startSpeechRecognition}
                disabled={!speechSupported}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-4 text-sm font-medium text-cyan-100 transition hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {isListening ? 'Listening...' : 'Voice search'}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
              <span>{resultsCount} matching roads</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                Live demo
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {filteredRoads.map((road, index) => (
                <article
                  key={`${getRoadLabel(road)}-${index}`}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-400/30 hover:bg-white/10"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{getRoadLabel(road)}</h3>
                      <p className="text-sm text-slate-400">{getRoadMeta(road) || 'Location unavailable'}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {road.status ? (
                        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-200">{road.status}</span>
                      ) : null}
                      {road.severity ? (
                        <span className="rounded-full bg-rose-400/10 px-3 py-1 text-rose-200">{road.severity}</span>
                      ) : null}
                    </div>
                  </div>
                  {road.description ? <p className="mt-3 text-sm leading-6 text-slate-300">{road.description}</p> : null}
                </article>
              ))}

              {filteredRoads.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-slate-400">
                  No roads matched your search. Try a different city, road name, or condition keyword.
                </div>
              ) : null}
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 p-6">
            <h3 className="text-xl font-semibold text-white">Search tips</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>• Search by road name, city, county, or state.</li>
              <li>• Try condition words like open, closure, hazard, or incident.</li>
              <li>• Use the microphone if your browser supports the Web Speech API.</li>
            </ul>

            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-400">Current query</p>
              <p className="mt-1 text-lg font-medium text-white">{query || 'Search anything above'}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
