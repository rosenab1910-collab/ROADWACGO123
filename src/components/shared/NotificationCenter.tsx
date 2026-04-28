"use client";

import { Bell } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export function NotificationCenter() {
  const notificationsEnabled = useAppStore((state) => state.notifications);
  const unreadCount = useAppStore((state) => state.unreadCount);

  return (
    <div className="fixed right-4 top-20 z-[70] w-[320px] rounded-3xl border border-white/10 bg-[var(--card)] p-4 shadow-2xl">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[var(--primary)]" />
          <h2 className="text-sm font-semibold text-white">Notifications</h2>
        </div>
        <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300">{unreadCount}</span>
      </div>

      <div className="space-y-2">
        {notificationsEnabled ? (
          <p className="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-slate-400">
            You have {unreadCount} unread notifications.
          </p>
        ) : (
          <p className="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-slate-400">
            Notifications are turned off.
          </p>
        )}
      </div>
    </div>
  );
}
