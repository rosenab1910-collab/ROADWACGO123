"use client";

import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import type { Language } from "@/types";

const resources = {
  en: { translation: {} },
  hi: { translation: {} },
  ta: { translation: {} },
  te: { translation: {} },
  bn: { translation: {} },
  mr: { translation: {} },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
}

type LanguageProviderProps = {
  children: ReactNode;
};

function syncDocumentLanguage(language: Language) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = language;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const language = useAppStore((state) => state.language);

  useEffect(() => {
    i18n.changeLanguage(language).catch(() => undefined);
    syncDocumentLanguage(language);
  }, [language]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
