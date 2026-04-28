import { useCallback, useMemo, useState } from "react";
import type { Language } from "@/types";

interface SpeechSynthesisState {
  isSpeaking: boolean;
  isSupported: boolean;
  speak: (text: string, language?: Language) => void;
  stop: () => void;
}

const languageVoiceHints: Record<Language, string[]> = {
  en: ["English", "en-IN", "en-US"],
  hi: ["Hindi", "hi-IN"],
  ta: ["Tamil", "ta-IN"],
  te: ["Telugu", "te-IN"],
  bn: ["Bengali", "bn-IN"],
  mr: ["Marathi", "mr-IN"],
};

export function useSpeechSynthesis(): SpeechSynthesisState {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isSupported = useMemo(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    []
  );

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text: string, language: Language = "en") => {
      if (!isSupported || !text.trim()) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const hints = languageVoiceHints[language];

      const selectedVoice =
        voices.find((voice) => hints.some((hint) => voice.name.includes(hint) || voice.lang.includes(hint))) ??
        voices.find((voice) => voice.lang.startsWith(language)) ??
        voices[0];

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      } else {
        utterance.lang = hints[0];
      }

      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [isSupported]
  );

  return {
    isSpeaking,
    isSupported,
    speak,
    stop,
  };
}
