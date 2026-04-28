import type { Language } from "@/types";

const speechLanguageMap: Record<Language, string> = {
  en: "en-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  te: "te-IN",
  bn: "bn-IN",
  mr: "mr-IN",
};

export function getSpeechLanguageCode(language: Language) {
  return speechLanguageMap[language];
}

export function isSpeechRecognitionSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported() {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window;
}

export function getPreferredVoiceHints(language: Language) {
  return [speechLanguageMap[language], language];
}
