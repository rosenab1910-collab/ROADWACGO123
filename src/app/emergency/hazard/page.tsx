import Link from "next/link";
import { ArrowLeft, TriangleAlert, CarFront, Megaphone } from "lucide-react";

const hazardWarnings = [
  "Turn on hazard lights",
  "Slow down and move to the shoulder if safe",
  "Warn approaching drivers",
  "Report the hazard to road authorities",
];

export default function HazardEmergencyPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.16)_0%,_#030712_55%)] px-4 py-6 text-white md:px-6">
      <section className="mx-auto w-full max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-amber-500/20 bg-white/5 p-6 backdrop-blur-xl md:p-8">
          <Link href="/emergency" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Emergency
          </Link>

          <div className="mt-5 flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/20 text-3xl">⚠️</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200">Road Hazard Warning</p>
              <h1 className="mt-2 text-3xl font-black md:text-5xl">Warn others before danger spreads</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-lg">
                Use this for potholes, debris, flooding, broken signs or any danger that could affect other drivers immediately.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/complaints" className="rounded-[1.75rem] border border-amber-500/30 bg-amber-500/10 p-5 font-bold text-white transition hover:bg-amber-500/20">
            <TriangleAlert className="mb-3 h-6 w-6" />
            Report Hazard in Complaints
          </Link>
          <Link href="/roads" className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 font-bold text-white transition hover:bg-white/10">
            <CarFront className="mb-3 h-6 w-6" />
            Check Affected Roads
          </Link>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-emerald-200">
            <Megaphone className="h-5 w-5" />
            <span className="font-semibold">What to do now</span>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {hazardWarnings.map((warning) => (
              <li key={warning} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                {warning}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
