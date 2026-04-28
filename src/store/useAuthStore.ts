import { create } from "zustand";
import type { User, Language } from "@/types";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  preferredLanguage: Language;
  setUser: (user: User | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setPreferredLanguage: (language: Language) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  preferredLanguage: "en",
  setUser: (user) =>
    set({
      user,
      isAuthenticated: Boolean(user),
    }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setPreferredLanguage: (preferredLanguage) => set({ preferredLanguage }),
  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    }),
}));
