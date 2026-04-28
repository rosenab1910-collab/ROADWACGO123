"use client";

import { Bot, X } from "lucide-react";

type ChatBotHeaderProps = {
  onClose: () => void;
};

export function ChatBotHeader({ onClose }: ChatBotHeaderProps) {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]/15 text-[var(--primary)]">
        <Bot className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-sm font-semibold text-white">RoadBot</h2>
        <p className="text-xs text-slate-400">Road transparency assistant</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
        aria-label="Close chat"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
