"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell, UserCircle2, MoonStar, SunMedium, X } from "lucide-react";
import { useState } from "react";
import { GradientButton } from "@/components/ui/GradientButton";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/community", label: "Community" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/complaints", label: "Complaints" },
  { href: "/emergency", label: "Emergency" },
  { href: "/auth", label: "Login" },
];

export function Navbar() {
  const pathname = usePathname();
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const unreadCount = useAppStore((state) => state.unreadCount);
  const isSearchOpen = useAppStore((state) => state.isSearchOpen);
  const isNotificationsOpen = useAppStore((state) => state.isNotificationsOpen);
  const openSearch = useAppStore((state) => state.openSearch);
  const closeSearch = useAppStore((state) => state.closeSearch);
  const toggleNotifications = useAppStore((state) => state.toggleNotifications);
  const closeNotifications = useAppStore((state) => state.closeNotifications);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)]/70 bg-[var(--bg)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)] lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[var(--text-primary)]">
            <span className="rounded-full bg-[var(--primary)]/15 px-2 py-1 text-[var(--primary)]">RW</span>
            <span>RoadWatch</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-[var(--card-hover)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:bg-[var(--card)] hover:text-[var(--text-primary)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="hidden h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 text-sm text-[var(--text-secondary)] sm:flex"
          >
            <Search className="h-4 w-4" />
            Search
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleNotifications}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)]"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                {unreadCount}
              </span>
            ) : null}
          </button>

          <GradientButton href="/auth" size="sm" className="hidden sm:inline-flex">
            Sign in
          </GradientButton>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)] sm:hidden"
            aria-label="Profile"
          >
            <UserCircle2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isSearchOpen ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--text-primary)]">Search</span>
            <button type="button" onClick={closeSearch} className="rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--card)]">
              <X className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={closeSearch}
            className="mb-3 flex w-full items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--text-primary)]"
          >
            <Search className="h-4 w-4" />
            Open full search panel
          </button>
        </div>
      ) : null}

      {isNotificationsOpen ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--text-primary)]">Notifications</span>
            <button type="button" onClick={closeNotifications} className="rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--card)]">
              <X className="h-4 w-4" />
            </button>
          </div>
            <p className="rounded-2xl border border-dashed border-[var(--border)] px-4 py-3 text-sm text-[var(--text-secondary)]">
            Open the notifications drawer in the next step.
          </p>
        </div>
      ) : null}

      {isMobileMenuOpen ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
