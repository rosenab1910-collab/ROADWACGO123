import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatMessage, Language } from "@/types";

interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  timestamp: string;
}

interface ChatStore {
  messages: ChatMessage[];
  conversations: ChatConversation[];
  activeLanguage: Language;
  isTyping: boolean;
  isOpen: boolean;
  isVoiceMode: boolean;
  voiceEnabled: boolean;
  autoSpeak: boolean;
  setMessages: (messages: ChatMessage[]) => void;
  addMessage: (message: ChatMessage) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  clearMessages: () => void;
  setActiveLanguage: (language: Language) => void;
  setIsTyping: (isTyping: boolean) => void;
  setIsOpen: (isOpen: boolean) => void;
  setIsVoiceMode: (isVoiceMode: boolean) => void;
  toggleVoice: () => void;
  toggleAutoSpeak: () => void;
  saveConversation: () => void;
  loadConversation: (id: string) => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      messages: [],
      conversations: [],
      activeLanguage: "en",
      isTyping: false,
      isOpen: false,
      isVoiceMode: false,
      voiceEnabled: false,
      autoSpeak: false,
      setMessages: (messages) => set({ messages }),
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      updateMessage: (id, updates) =>
        set((state) => ({
          messages: state.messages.map((message) =>
            message.id === id ? { ...message, ...updates } : message,
          ),
        })),
      clearMessages: () => set({ messages: [] }),
      setActiveLanguage: (activeLanguage) => set({ activeLanguage }),
      setIsTyping: (isTyping) => set({ isTyping }),
      setIsOpen: (isOpen) => set({ isOpen }),
      setIsVoiceMode: (isVoiceMode) => set({ isVoiceMode }),
      toggleVoice: () =>
        set((state) => ({
          voiceEnabled: !state.voiceEnabled,
        })),
      toggleAutoSpeak: () =>
        set((state) => ({
          autoSpeak: !state.autoSpeak,
        })),
      saveConversation: () => {
        const { messages } = get();
        if (!messages.length) return;

        const conversation: ChatConversation = {
          id: Date.now().toString(),
          messages,
          title: messages.find((message) => message.role === "user")?.content.slice(0, 50) || "Conversation",
          timestamp: new Date().toISOString(),
        };

        set((state) => ({
          conversations: [conversation, ...state.conversations].slice(0, 10),
        }));
      },
      loadConversation: (id) => {
        const conversation = get().conversations.find((item) => item.id === id);
        if (conversation) {
          set({ messages: conversation.messages });
        }
      },
    }),
    {
      name: "roadwatch-chat-store",
    },
  ),
);
