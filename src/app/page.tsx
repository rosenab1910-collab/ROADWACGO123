import { PageTransition } from "@/components/shared/PageTransition";
import { AppDownloadSection } from "@/components/home/AppDownloadSection";
import { ComplaintTicker } from "@/components/home/ComplaintTicker";
import { CTABanner } from "@/components/home/CTABanner";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { LiveSearchDemo } from "@/components/home/LiveSearchDemo";
import MapPreview from "@/components/home/MapPreview";
import { StatsBar } from "@/components/home/StatsBar";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TrustSection } from "@/components/home/TrustSection";

function PwaDeployDemoSection() {
  const items = [
    "Installable PWA with manifest + service worker",
    "SEO-ready sitemap and robots configuration",
    "Offline-first core shell caching",
    "Demo-ready home, dashboard, community, and leaderboard routes",
    "Production-safe icon and metadata setup",
    "Direct deploy readiness for Vercel or similar hosts",
  ];

  return (
    <section className="border-t border-white/10 bg-[rgba(7,10,20,0.75)] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#00C896]">
            PWA + Deploy + Demo Prep
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Ready for installation, deployment, and live demos
          </h2>
          <p className="mt-4 text-base leading-7 text-white/70">
            RoadWatch now includes the production pieces you need to ship and present it cleanly:
            app install support, SEO coverage, offline caching, and the main showcase pages that
            make the demo feel complete.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] px-5 py-4 text-sm font-medium text-white/85"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="/manifest.json"
            className="inline-flex items-center justify-center rounded-full bg-[#00C896] px-5 py-3 text-sm font-semibold text-[#04111b] transition hover:bg-[#21d7aa]"
          >
            View manifest
          </a>
          <a
            href="/sitemap.xml"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Check sitemap
          </a>
          <a
            href="/robots.txt"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Check robots
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <PageTransition>
      <main id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
        <HeroSection />
        <StatsBar />
        <FeaturesGrid />
        <LiveSearchDemo />
        <HowItWorks />
        <MapPreview />
        <ComplaintTicker />
        <TestimonialsSection />
        <AppDownloadSection />
        <PwaDeployDemoSection />
        <TrustSection />
        <CTABanner />
      </main>
    </PageTransition>
  );
}
