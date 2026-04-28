"use client";

import Link from "next/link";
import { AlertTriangle, ChevronRight, MapPin, Phone, ShieldAlert, Siren } from "lucide-react";
import { NATIONAL_NUMBERS, getLocalizedEmergencyText } from "@/components/emergency/emergency-data";
import { useAppStore } from "@/store/useAppStore";

const sosCards = [
  {
    href: "/emergency/accident",
    icon: "🚗",
    title: "Road Accident SOS",
    subtitle: "Find nearby hospitals, ambulance and police fast.",
    accent: "from-red-500/20 to-rose-500/10",
    border: "border-red-500/30",
  },
  {
    href: "/emergency/panic",
    icon: "🆘",
    title: "Panic Alert",
    subtitle: "Alert your saved contacts with live location.",
    accent: "from-purple-500/20 to-fuchsia-500/10",
    border: "border-purple-500/30",
  },
  {
    href: "/emergency/hazard",
    icon: "⚠️",
    title: "Road Hazard Warning",
    subtitle: "Warn nearby drivers about a danger ahead.",
    accent: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/30",
  },
  {
    href: "/emergency/community",
    icon: "👥",
    title: "Community Help",
    subtitle: "Ask nearby RoadWatch users for support.",
    accent: "from-emerald-500/20 to-cyan-500/10",
    border: "border-emerald-500/30",
  },
  {
    href: "/emergency/contacts",
    icon: "📇",
    title: "Emergency Contacts",
    subtitle: "Manage contacts used by Panic SOS.",
    accent: "from-slate-500/20 to-slate-700/10",
    border: "border-white/10",
  },
];

export default function EmergencyPage() {
  const language = useAppStore((state) => state.language);
  const offline = useAppStore((state) => state.offline);

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(239,68,68,0.14)_0%,_#030712_55%)] px-4 py-6 text-white md:px-6">
      {offline ? (
        <div className="mx-auto mb-4 max-w-5xl rounded-2xl border border-amber-500/30 bg-amber-500/15 px-4 py-3 text-center text-sm font-semibold text-amber-200">
          Offline mode is active — national numbers and local SOS pages still work.
        </div>
      ) : null}

      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="rounded-[2rem] border border-red-500/20 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-red-200">
                <AlertTriangle className="h-3.5 w-3.5" />
                Emergency SOS Center
              </div>
              <h1 className="text-3xl font-black leading-tight md:text-5xl">One place for every roadside emergency</h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-lg">
                Choose the right SOS flow for accidents, panic alerts, hazards or community help. Built for mobile, offline use and quick calling.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:min-w-[260px]">
              <a href="tel:108" className="flex items-center gap-3 rounded-2xl bg-red-500 px-4 py-4 font-bold text-white">
                <Phone className="h-5 w-5" />
                Call 108
              </a>
              <a href="tel:112" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 font-bold text-white">
                <ShieldAlert className="h-5 w-5" />
                Call 112
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {sosCards.map((card) => (
            <Link key={card.href} href={card.href} className={`group rounded-[1.75rem] border ${card.border} bg-gradient-to-br ${card.accent} p-5 transition hover:-translate-y-1 hover:border-white/20`}>
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black/20 text-3xl">
                  {card.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold text-white">{card.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{card.subtitle}</p>
                </div>
                <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2 text-red-200">
              <Siren className="h-5 w-5" />
              <span className="font-semibold">National numbers</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {NATIONAL_NUMBERS.slice(0, 4).map((number) => (
                <a key={number.number} href={`tel:${number.number}`} className="rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-red-400/40">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${number.iconBg}`}>{number.icon}</div>
                    <div>
                      <p className="font-mono text-xl font-black text-white">{number.number}</p>
                      <p className="text-sm text-slate-300">{number.name}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-400">{number.subtext}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-emerald-200">
              <MapPin className="h-5 w-5" />
              <span className="font-semibold">Quick emergency notes</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-7 text-slate-300">
              Use Accident SOS for nearby services, Panic Alert for contacts, Hazard Warning for drivers, and Community Help for nearby RoadWatch users.
            </div>
            <Link href="/emergency/contacts" className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-200">
              Manage emergency contacts
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Back to home
          </Link>
          <Link href="/dashboard" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Open road dashboard
          </Link>
        </div>

        <p className="text-xs text-slate-500">
          Language: {getLocalizedEmergencyText(language, "holdForHelp")}
        </p>
      </section>
    </main>
  );
}
