"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Loader2, MessageCircle, Mic, Send, X } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useChatStore } from "@/store/useChatStore";
import type { ChatMessage, Language } from "@/types";
import { cn } from "@/lib/utils";
import { ChatBotHeader } from "@/components/shared/chatbot/ChatBotHeader";
import { ChatBotMessageList } from "@/components/shared/chatbot/ChatBotMessageList";
import { ChatBotComposer } from "@/components/shared/chatbot/ChatBotComposer";

type ChatApiResponse = {
  message?: string;
  error?: string;
};

const welcomeMessage = (language: Language, name?: string) => {
  const userName = name?.trim() ? ` ${name.trim()}` : "";
  const messages: Record<Language, string> = {
    en: `Hi${userName}! I’m RoadBot. Ask me about roads, complaints, budgets, or emergency help.`,
    hi: `नमस्ते${userName}! मैं RoadBot हूँ। आप मुझसे सड़क, शिकायत, बजट या आपातकालीन मदद के बारे में पूछ सकते हैं।`,
    ta: `வணக்கம்${userName}! நான் RoadBot. சாலைகள், புகார்கள், பட்ஜெட் அல்லது அவசர உதவி பற்றி கேளுங்கள்.`,
    te: `నమస్తే${userName}! నేను RoadBot. రోడ్లు, ఫిర్యాదులు, బడ్జెట్ లేదా అత్యవసర సహాయం గురించి అడగండి.`,
    bn: `নমস্কার${userName}! আমি RoadBot। রাস্তা, অভিযোগ, বাজেট বা জরুরি সাহায্য সম্পর্কে জিজ্ঞেস করুন।`,
    mr: `नमस्कार${userName}! मी RoadBot आहे. रस्ते, तक्रारी, बजेट किंवा आपत्कालीन मदतीबद्दल विचारा.`,
  };

  return messages[language] ?? messages.en;
};

const getSuggestions = (language: Language) => {
  const suggestions: Record<Language, string[]> = {
    en: ["Search a road", "File a complaint", "Check budget", "Emergency help"],
    hi: ["सड़क खोजें", "शिकायत दर्ज करें", "बजट जांचें", "आपातकालीन मदद"],
    ta: ["சாலை தேடுங்கள்", "புகார் பதிவு", "பட்ஜெட் பார்க்க", "அவசர உதவி"],
    te: ["రోడ్‌ను వెతకండి", "ఫిర్యాదు చేయండి", "బడ్జెట్ చూడండి", "అత్యవసర సహాయం"],
    bn: ["রাস্তা খুঁজুন", "অভিযোগ করুন", "বাজেট দেখুন", "জরুরি সাহায্য"],
    mr: ["रस्ता शोधा", "तक्रार करा", "बजेट तपासा", "आणीबाणी मदत"],
  };

  return suggestions[language] ?? suggestions.en;
};

function detectAction(message: string) {
  const text = message.toLowerCase();

  const actionTagMatch = text.match(/\[(search_road|complaint|emergency|budget|call|rti):([^\]]+)\]/i);
  if (actionTagMatch) {
    const actionType = actionTagMatch[1].toLowerCase();

    if (actionType === "emergency") {
      return { label: "Open emergency help", href: "/emergency" };
    }

    if (actionType === "complaint") {
      return { label: "Open complaints", href: "/complaints" };
    }

    if (actionType === "budget") {
      return { label: "Open budget dashboard", href: "/budget" };
    }

    if (actionType === "search_road") {
      return { label: "Browse roads", href: "/roads" };
    }
  }

  if (text.includes("ambulance") || text.includes("108")) {
    return { label: "Open emergency help", href: "/emergency" };
  }

  if (text.includes("pothole") || text.includes("file a complaint") || text.includes("track a complaint")) {
    return { label: "Open complaints", href: "/complaints" };
  }

  if (text.includes("budget dashboard") || text.includes("sanctioned") || text.includes("spent amount")) {
    return { label: "Open budget dashboard", href: "/budget" };
  }

  if (text.includes("browse roads") || text.includes("road details") || text.includes("search road")) {
    return { label: "Browse roads", href: "/roads" };
  }

  return null;
}

export function ChatBot() {
  const language = useAppStore((state) => state.language);
  const chatMessages = useChatStore((state) => state.messages);
  const addMessage = useChatStore((state) => state.addMessage);
  const setMessages = useChatStore((state) => state.setMessages);
  const setIsTyping = useChatStore((state) => state.setIsTyping);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasWelcomeShown, setHasWelcomeShown] = useState(false);
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const initialMessage = useMemo(
    () => welcomeMessage(language, undefined),
    [language],
  );

  useEffect(() => {
    if (chatMessages.length) {
      setLocalMessages(chatMessages);
      setHasWelcomeShown(true);
      return;
    }

    if (!hasWelcomeShown) {
      const welcome: ChatMessage = {
        id: "welcome",
        role: "assistant",
        content: initialMessage,
        timestamp: new Date(),
        language,
      };
      setLocalMessages([welcome]);
      setMessages([welcome]);
      setHasWelcomeShown(true);
    }
  }, [chatMessages, hasWelcomeShown, initialMessage, language, setMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [localMessages]);

  const sendMessage = async (messageText: string) => {
    const content = messageText.trim();
    if (!content || isLoading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date(),
      language,
    };

    const nextMessages = [...localMessages, userMessage];
    setLocalMessages(nextMessages);
    addMessage(userMessage);
    setInput("");
    setIsLoading(true);
    setIsTyping(true);

    const loadingMessageId = crypto.randomUUID();
    setLocalMessages((prev) => [
      ...prev,
      {
        id: loadingMessageId,
        role: "assistant",
        content: "Thinking...",
        timestamp: new Date(),
        language,
      },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages.map((message) => ({
            role: message.role,
            content: message.content,
          })),
          context: {
            currentPage: typeof window !== "undefined" ? window.location.pathname : "/",
            language,
          },
        }),
      });

      const data = (await response.json()) as ChatApiResponse;

      const assistantMessage: ChatMessage = {
        id: loadingMessageId,
        role: "assistant",
        content: data.message || data.error || "No response received.",
        timestamp: new Date(),
        language,
      };

      setLocalMessages((prev) =>
        prev.map((message) =>
          message.id === loadingMessageId ? assistantMessage : message,
        ),
      );
      setMessages([...nextMessages, assistantMessage]);
    } catch {
      const fallbackMessage: ChatMessage = {
        id: loadingMessageId,
        role: "assistant",
        content: "RoadBot is temporarily unavailable. Please try again.",
        timestamp: new Date(),
        language,
      };

      setLocalMessages((prev) =>
        prev.map((message) =>
          message.id === loadingMessageId ? fallbackMessage : message,
        ),
      );
      setMessages([...nextMessages, fallbackMessage]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className="fixed bottom-24 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-lg transition-transform hover:scale-105 lg:bottom-6"
        aria-label="Open RoadBot"
      >
        {isOpen ? <span aria-hidden="true">×</span> : <span aria-hidden="true">💬</span>}
      </button>

      {isOpen ? (
        <div className="fixed bottom-40 right-4 z-50 flex h-[70vh] w-[min(92vw,380px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[var(--card)] shadow-2xl lg:bottom-24">
          <ChatBotHeader onClose={() => setIsOpen(false)} />

          <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-3">
            {getSuggestions(language).map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
                className="rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/10 px-3 py-1 text-xs text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/20"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <ChatBotMessageList
            messages={localMessages}
            isLoading={isLoading}
            detectAction={detectAction}
            messagesEndRef={messagesEndRef}
          />

          <ChatBotComposer
            input={input}
            setInput={setInput}
            onSubmit={() => {
              void sendMessage(input);
            }}
            isLoading={isLoading}
          />
        </div>
      ) : null}
    </>
  );
}
