"use client";

import { Mic, Send } from "lucide-react";

type ChatBotComposerProps = {
  input: string;
  setInput: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
};

export function ChatBotComposer({
  input,
  setInput,
  onSubmit,
  isLoading,
}: ChatBotComposerProps) {
  return (
    <form
      className="border-t border-white/10 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="flex items-end gap-2">
        <button
          type="button"
          className="mb-0.5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:text-white"
          aria-label="Voice mode"
        >
          <Mic className="h-4 w-4" />
        </button>

        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask RoadBot anything..."
          rows={1}
          className="min-h-[44px] flex-1 resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[var(--primary)]"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="mb-0.5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)] text-white transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
