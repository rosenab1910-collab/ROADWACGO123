import { useCallback, useEffect, useMemo, useState } from "react";
import type { Language } from "@/types";

interface VoiceInputState {
  isListening: boolean;
  transcript: string;
  isSupported: boolean;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>>;
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

declare global {
  interface Window {
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
    SpeechRecognition?: SpeechRecognitionConstructor;
  }
}

const languageToSpeechCode: Record<Language, string> = {
  en: "en-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  te: "te-IN",
  bn: "bn-IN",
  mr: "mr-IN",
};

export function useVoiceInput(language: Language = "en"): VoiceInputState {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [recognition, setRecognition] = useState<SpeechRecognitionInstance | null>(null);

  const isSupported = useMemo(
    () => typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    []
  );

  const stopListening = useCallback(() => {
    recognition?.stop();
    setIsListening(false);
  }, [recognition]);

  const startListening = useCallback(() => {
    if (!isSupported || !recognition) return;

    setTranscript("");
    recognition.lang = languageToSpeechCode[language];
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.start();
    setIsListening(true);
  }, [isSupported, recognition, language]);

  const resetTranscript = useCallback(() => {
    setTranscript("");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognitionImpl = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!SpeechRecognitionImpl) return;

    const instance = new SpeechRecognitionImpl();

    instance.onresult = (event) => {
      const nextTranscript = Array.from(event.results)
        .map((result) => Array.from(result).map((item) => item.transcript).join(""))
        .join("");

      setTranscript(nextTranscript.trim());
    };

    instance.onerror = () => {
      setIsListening(false);
    };

    instance.onend = () => {
      setIsListening(false);
    };

    setRecognition(instance);
  }, []);

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}
