import { useState, useCallback } from "react";
import { LanguageCode } from "../types";
import { translationService } from "../services/translationService";

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeText, setActiveText] = useState<string | null>(null);

  const speak = useCallback(async (text: string, targetLang: LanguageCode) => {
    if (!text || !text.trim()) return;

    try {
      setIsSpeaking(true);
      setActiveText(text);
      await translationService.textToSpeech(text, targetLang);
    } catch (err) {
      console.warn("TTS error:", err);
    } finally {
      setIsSpeaking(false);
      setActiveText(null);
    }
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveText(null);
  }, []);

  return {
    isSpeaking,
    activeText,
    speak,
    stop
  };
}
