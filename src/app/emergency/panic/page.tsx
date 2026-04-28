import Link from "next/link";
import { ArrowLeft, BellRing, MapPin, Phone } from "lucide-react";

const panicActions = [
  "Press and hold the SOS button",
  "Send your location to trusted contacts",
  "Call a family member or guardian",
  "Stay in a visible and safe place",
];

export default function PanicEmergencyPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(168,85,247,0.16)_0%,_#030712_55%)] px-4 py-6 text-white md:px-6">
      <section className="mx-auto w-full max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-purple-500/20 bg-white/5 p-6 backdrop-blur-xl md:p-8">
          <Link href="/emergency" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Emergency
          </Link>

          <div className="mt-5 flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/20 text-3xl">🆘</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-200">Panic Alert</p>
              <h1 className="mt-2 text-3xl font-black md:text-5xl">Alert trusted contacts instantly</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-lg">
                Use this when you feel unsafe. The goal is to notify the people you trust with your live location and a clear distress signal.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <a href="tel:112" className="rounded-[1.75rem] border border-purple-500/30 bg-purple-500/10 p-5 font-bold text-white transition hover:bg-purple-500/20">
            <Phone className="mb-3 h-6 w-6" />
            Call 112 Now
          </a>
          <Link href="/emergency/contacts" className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 font-bold text-white transition hover:bg-white/10">
            <BellRing className="mb-3 h-6 w-6" />
            Manage Emergency Contacts
          </Link>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-emerald-200">
            <MapPin className="h-5 w-5" />
            <span className="font-semibold">Recommended actions</span>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {panicActions.map((action) => (
              <li key={action} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                {action}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
