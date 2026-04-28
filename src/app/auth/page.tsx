"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, UserCircle2 } from "lucide-react";
import { useState } from "react";
import { GradientButton } from "@/components/ui/GradientButton";

export default function AuthPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg-secondary)_100%)] px-6 py-16 text-[var(--text-primary)]">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[var(--text-secondary)] backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-[var(--primary)]" />
            Secure access to RoadWatch
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Sign in to manage roads, complaints, and alerts.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              This page now includes real input fields so users can enter their login information.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <GradientButton href="/" size="lg" arrow>
              Back to home
            </GradientButton>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-[var(--text-primary)] transition hover:bg-white/10"
            >
              Continue as guest
            </Link>
          </div>
        </div>

        <div className="glass w-full max-w-md rounded-3xl border border-white/10 p-8 shadow-[var(--shadow-card)]">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-[var(--primary)]/15 p-3 text-[var(--primary)]">
              <UserCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold">Login</h2>
              <p className="text-sm text-[var(--text-secondary)]">Enter your credentials below</p>
            </div>
          </div>

          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              router.push("/dashboard");
            }}
          >
            <label className="block rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="text-sm text-[var(--text-secondary)]">Username / Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                className="mt-2 w-full bg-transparent text-lg font-medium outline-none placeholder:text-slate-500"
              />
            </label>

            <label className="block rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="text-sm text-[var(--text-secondary)]">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="mt-2 w-full bg-transparent text-lg font-medium outline-none placeholder:text-slate-500"
              />
            </label>

            <button
              type="submit"
              disabled={!email || !password}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Sign in
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
