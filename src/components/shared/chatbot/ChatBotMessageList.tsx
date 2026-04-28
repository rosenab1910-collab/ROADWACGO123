"use client";

import type { RefObject } from "react";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

type ChatBotMessageListProps = {
  messages: ChatMessage[];
  isLoading: boolean;
  detectAction: (message: string) => { label: string; href: string } | null;
  messagesEndRef: RefObject<HTMLDivElement>;
};

export function ChatBotMessageList({
  messages,
  isLoading,
  detectAction,
  messagesEndRef,
}: ChatBotMessageListProps) {
  return (
    <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
      {messages.map((message) => {
        const isUser = message.role === "user";
        const action = !isUser ? detectAction(message.content) : null;

        return (
          <div key={message.id} className={cn("flex", isUser ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                isUser
                  ? "rounded-br-sm bg-[var(--primary)] text-white"
                  : "rounded-bl-sm border border-white/10 bg-black/20 text-slate-200",
              )}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              {!isUser && action ? (
                <a
                  href={action.href}
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 px-3 py-1.5 text-xs font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/10"
                >
                  {action.label}
                </a>
              ) : null}
            </div>
          </div>
        );
      })}

      {isLoading ? (
        <div className="flex justify-start">
          <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-400 border-t-transparent" />
              RoadBot is thinking
            </span>
          </div>
        </div>
      ) : null}

      <div ref={messagesEndRef} />
    </div>
  );
}
