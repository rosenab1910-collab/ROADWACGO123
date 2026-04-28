'use client';

import { type JSX } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Bell,
  CalendarDays,
  Camera,
  ChevronRight,
  CircleUserRound,
  Globe2,
  Lock,
  Mail,
  MapPin,
  Shield,
  Star,
  UserCog,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import type { Language } from '@/types';

type ProfileStat = {
  label: string;
  value: string;
  hint: string;
};

type ProfileAction = {
  title: string;
  description: string;
  icon: typeof Shield;
};

type ProfileBadge = {
  id: string;
  name: string;
  icon: string;
};

type ProfileSummary = {
  name: string;
  email: string;
  role: string;
  location: string;
  joinedAt: string;
  reputation: string;
  avatarUrl: string;
  badges: ProfileBadge[];
};

const supportedLanguages: Language[] = ['en', 'hi', 'mr'];

const fallbackProfile: ProfileSummary = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@roadwatch.in',
  role: 'Community Moderator',
  location: 'Pune, Maharashtra',
  joinedAt: 'March 2024',
  reputation: '4.8/5',
  avatarUrl: '',
  badges: [
    { id: 'verified-reporter', name: 'Verified Reporter', icon: '✅' },
    { id: 'safety-advocate', name: 'Safety Advocate', icon: '🛡️' },
    { id: 'fast-responder', name: 'Fast Responder', icon: '⚡' },
  ],
};

export default function ProfilePage(): JSX.Element {
  const { user, preferredLanguage } = useAuthStore();

  const profile: ProfileSummary = {
    name: user?.name ?? fallbackProfile.name,
    email: user?.email ?? fallbackProfile.email,
    role: user?.role ?? fallbackProfile.role,
    location:
      user?.district && user?.state ? `${user.district}, ${user.state}` : fallbackProfile.location,
    joinedAt: user?.joinedAt
      ? new Date(user.joinedAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
      : fallbackProfile.joinedAt,
    reputation: fallbackProfile.reputation,
    avatarUrl: user?.avatar ?? fallbackProfile.avatarUrl,
    badges:
      user?.badges?.map((badge) => ({
        id: badge.id,
        name: badge.name,
        icon: badge.icon,
      })) ?? fallbackProfile.badges,
  };

  const stats: ProfileStat[] = [
    { label: 'Reports Submitted', value: '128', hint: '+14 this month' },
    { label: 'Community Rank', value: 'Top 8%', hint: 'Among active users' },
    { label: 'Safety Score', value: profile.reputation, hint: 'Based on accuracy and follow-through' },
  ];

  const actions: ProfileAction[] = [
    { title: 'Edit profile', description: 'Update display name, bio, and location.', icon: Shield },
    { title: 'Privacy settings', description: 'Control who can view your activity.', icon: Lock },
    {
      title: 'Notification preferences',
      description: 'Choose alerts for assignments and updates.',
      icon: Bell,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-dark-800 via-dark-700 to-dark-900 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <section className="overflow-hidden rounded-3xl border border-dark-600 bg-dark-700/80 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="relative px-6 py-8 sm:px-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.18),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.15),_transparent_35%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-2 rounded-full border border-dark-600 bg-dark-800/80 px-3 py-1">
                    <Shield className="h-4 w-4 text-cyan-400" />
                    Secure profile
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-dark-600 bg-dark-800/80 px-3 py-1">
                    <Globe2 className="h-4 w-4 text-violet-400" />
                    Language: {supportedLanguages.includes(preferredLanguage) ? preferredLanguage.toUpperCase() : 'EN'}
                  </span>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-dark-600 bg-dark-800">
                    {profile.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={profile.avatarUrl} alt={profile.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/30 to-violet-500/30">
                        <CircleUserRound className="h-12 w-12 text-slate-200" />
                      </div>
                    )}
                    <button
                      type="button"
                      className="absolute bottom-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-dark-600 bg-dark-900 text-slate-200 transition hover:bg-dark-800"
                      aria-label="Change profile photo"
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Profile</p>
                    <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{profile.name}</h1>
                    <p className="max-w-2xl text-sm leading-6 text-slate-400">
                      Manage your Road Watch identity, preferences, and reputation from one place.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-dark-600 bg-dark-800/70 p-4">
                      <div className="text-sm text-slate-400">{stat.label}</div>
                      <div className="mt-2 text-2xl font-semibold text-white">{stat.value}</div>
                      <div className="mt-1 text-xs text-slate-500">{stat.hint}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-dark-600 bg-dark-800/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Account overview</p>
                    <h2 className="mt-1 text-lg font-semibold text-white">Identity details</h2>
                  </div>
                  <BadgeCheck className="h-6 w-6 text-emerald-400" />
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3 rounded-xl border border-dark-600 bg-dark-900/40 p-3">
                    <Mail className="mt-0.5 h-4 w-4 text-cyan-400" />
                    <div>
                      <dt className="text-slate-400">Email</dt>
                      <dd className="text-slate-100">{profile.email}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-dark-600 bg-dark-900/40 p-3">
                    <UserCog className="mt-0.5 h-4 w-4 text-violet-400" />
                    <div>
                      <dt className="text-slate-400">Role</dt>
                      <dd className="text-slate-100">{profile.role}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-dark-600 bg-dark-900/40 p-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-amber-400" />
                    <div>
                      <dt className="text-slate-400">Location</dt>
                      <dd className="text-slate-100">{profile.location}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-dark-600 bg-dark-900/40 p-3">
                    <CalendarDays className="mt-0.5 h-4 w-4 text-rose-400" />
                    <div>
                      <dt className="text-slate-400">Joined</dt>
                      <dd className="text-slate-100">{profile.joinedAt}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl border border-dark-600 bg-dark-700/80 p-6 shadow-lg shadow-black/15"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Badges & achievements</h2>
                <p className="mt-1 text-sm text-slate-400">Recognition earned through community participation.</p>
              </div>
              <Star className="h-6 w-6 text-yellow-400" />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {profile.badges.map((badge) => (
                <span
                  key={badge.id}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200"
                >
                  <span>{badge.icon}</span>
                  {badge.name}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-dark-600 bg-dark-800/70 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-500/10 p-2 text-emerald-400">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Reputation status</p>
                  <p className="text-sm text-slate-400">Your contributions are trusted by moderators and residents.</p>
                </div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-dark-900">
                <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400" />
              </div>
              <p className="mt-2 text-right text-xs text-slate-500">84% profile completion</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-dark-600 bg-dark-700/80 p-6 shadow-lg shadow-black/15"
          >
            <h2 className="text-xl font-semibold text-white">Quick settings</h2>
            <p className="mt-1 text-sm text-slate-400">Common account controls and preferences.</p>

            <div className="mt-5 space-y-3">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.title}
                    type="button"
                    className="group flex w-full items-center justify-between rounded-2xl border border-dark-600 bg-dark-800/70 p-4 text-left transition hover:border-cyan-500/30 hover:bg-dark-800"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-dark-900/70 p-2 text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-white">{action.title}</div>
                        <div className="mt-1 text-sm text-slate-400">{action.description}</div>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-500 transition group-hover:text-slate-300" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
