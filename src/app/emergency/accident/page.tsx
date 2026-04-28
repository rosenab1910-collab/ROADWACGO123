import Link from "next/link";
import { ArrowLeft, Phone, MapPinned, Siren } from "lucide-react";

const nearbySteps = [
  "Call 108 for ambulance support",
  "Call 100 or 112 for police assistance",
  "Share your live location with family",
  "Move to a safe shoulder if possible",
];

export default function AccidentEmergencyPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(239,68,68,0.14)_0%,_#030712_55%)] px-4 py-6 text-white md:px-6">
      <section className="mx-auto w-full max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-red-500/20 bg-white/5 p-6 backdrop-blur-xl md:p-8">
          <Link href="/emergency" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Emergency
          </Link>

          <div className="mt-5 flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/20 text-3xl">🚗</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-200">Road Accident SOS</p>
              <h1 className="mt-2 text-3xl font-black md:text-5xl">Get help fast after a crash</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-lg">
                This page is optimized for the first minute after an accident. Call emergency services, share your location and keep the scene safe.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <a href="tel:108" className="rounded-[1.75rem] border border-red-500/30 bg-red-500/10 p-5 font-bold text-white transition hover:bg-red-500/20">
            <Phone className="mb-3 h-6 w-6" />
            Call Ambulance 108
          </a>
          <a href="tel:112" className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 font-bold text-white transition hover:bg-white/10">
            <Siren className="mb-3 h-6 w-6" />
            Call Unified Emergency 112
          </a>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-emerald-200">
            <MapPinned className="h-5 w-5" />
            <span className="font-semibold">Immediate steps</span>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {nearbySteps.map((step) => (
              <li key={step} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                {step}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
