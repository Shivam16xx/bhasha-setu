import { useState, useEffect, useRef, useCallback } from "react";
import { LanguageCode, SUPPORTED_LANGUAGES } from "../types";

// Polyfill type for browser SpeechRecognition
interface IWindow extends Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}

export function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const win = typeof window !== "undefined" ? (window as unknown as IWindow) : null;
    const SpeechRecognition = win?.SpeechRecognition || win?.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: any) => {
        let finalStr = "";
        let interimStr = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const result = event.results[i];
          if (result.isFinal) {
            finalStr += result[0].transcript;
          } else {
            interimStr += result[0].transcript;
          }
        }

        if (finalStr) {
          setTranscript(finalStr);
          setInterimTranscript("");
        } else {
          setInterimTranscript(interimStr);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error event:", event.error);
        if (event.error !== "no-speech") {
          setError(event.error);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const startListening = useCallback((langCode: LanguageCode = "hi") => {
    setError(null);
    setTranscript("");
    setInterimTranscript("");

    if (!recognitionRef.current) {
      setError("Speech recognition is not natively supported in this browser. You can type or use fallback STT.");
      setIsListening(false);
      return;
    }

    try {
      const langConfig = SUPPORTED_LANGUAGES[langCode];
      recognitionRef.current.lang = langConfig?.voiceLangCode || "hi-IN";
      recognitionRef.current.start();
      setIsListening(true);
    } catch (e: any) {
      console.warn("Start recognition error:", e);
      setIsListening(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
    }
  }, [isListening]);

  const resetTranscript = useCallback(() => {
    setTranscript("");
    setInterimTranscript("");
    setError(null);
  }, []);

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript,
    isSupported: typeof window !== "undefined" && Boolean((window as unknown as IWindow).SpeechRecognition || (window as unknown as IWindow).webkitSpeechRecognition)
  };
}
