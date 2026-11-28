import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useLesson } from "../contexts/LessonContext";
import { useAuth } from "../contexts/AuthContext";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "../hooks/useSpeechSynthesis";
import { translationService } from "../services/translationService";
import { apiService } from "../services/apiService";
import { TranslationResult, SessionExchange } from "../types";
import { MicButton } from "../components/translation/MicButton";
import { LanguageSelector } from "../components/translation/LanguageSelector";
import { TranslationPanel } from "../components/translation/TranslationPanel";
import { SessionHistoryDrawer } from "../components/translation/SessionHistoryDrawer";
import { EndSessionModal } from "../components/translation/EndSessionModal";
import { Button } from "../components/common/Button";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";

export const LiveTranslatePage: React.FC = () => {
  const { sourceLang, targetLang, setSourceLang, setTargetLang, swapLanguages } = useLanguage();
  const { user } = useAuth();
  const {
    activeExchanges,
    addExchange,
    clearExchanges,
    sessionStartTime,
    toggleSaveLesson,
    isLessonSaved
  } = useLesson();

  const [sourceText, setSourceText] = useState("");
  const [currentResult, setCurrentResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isEndModalOpen, setIsEndModalOpen] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);

  const {
    isListening,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
    error: speechError
  } = useSpeechRecognition();

  const { isSpeaking, speak } = useSpeechSynthesis();

  // Timer counter for active session duration
  useEffect(() => {
    const timer = setInterval(() => {
      if (sessionStartTime) {
        setSessionSeconds(Math.floor((Date.now() - sessionStartTime) / 1000));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [sessionStartTime]);

  // When speech recognition produces a final transcript, automatically translate and speak!
  useEffect(() => {
    if (transcript) {
      setSourceText(transcript);
      handleTranslateText(transcript);
      resetTranscript();
    }
  }, [transcript]);

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening(sourceLang);
    }
  };

  const handleTranslateText = async (textToTranslate?: string) => {
    const text = (textToTranslate || sourceText).trim();
    if (!text) return;

    try {
      setIsTranslating(true);
      const res = await translationService.translateText(text, sourceLang, targetLang);
      setCurrentResult(res);

      // Create session exchange log item
      const exchange: SessionExchange = {
        id: `ex-${Date.now()}`,
        sourceText: text,
        translatedText: res.translatedText,
        phonetic: res.phonetic,
        sourceLang,
        targetLang,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        simplified: res.simplified
      };

      addExchange(exchange);

      // Speak aloud in student target language automatically
      speak(res.translatedText, targetLang);
    } catch (err) {
      console.error("Translation execution error:", err);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleConfirmSaveSession = async () => {
    try {
      await apiService.saveSession({
        teacherId: user?.id || "tch-101",
        teacherName: user?.name || "Teacher",
        durationSeconds: sessionSeconds,
        sourceLang,
        targetLang,
        exchanges: activeExchanges
      });
      setIsEndModalOpen(false);
      clearExchanges();
    } catch (err) {
      console.error("Failed to save session:", err);
      setIsEndModalOpen(false);
    }
  };

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? "0" : ""}${remainder}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Active Session Top Bar */}
      <div className="bg-white rounded-2xl border border-warmborder shadow-sm p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <h1 className="text-lg font-bold text-indigo-950 flex items-center gap-2">
              <span>Live Classroom Session</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                Active
              </span>
            </h1>
            <p className="text-xs text-indigo-600 font-medium flex items-center gap-1.5 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-saffron-600" />
              <span>Session Duration: {formatDuration(sessionSeconds)}</span>
              <span>•</span>
              <span>{activeExchanges.length} exchanges logged</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEndModalOpen(true)}
            disabled={activeExchanges.length === 0}
          >
            End & Save Session
          </Button>
        </div>
      </div>

      {/* Language Selector with instantaneous swap */}
      <LanguageSelector
        sourceLang={sourceLang}
        targetLang={targetLang}
        onSourceChange={setSourceLang}
        onTargetChange={setTargetLang}
        onSwap={swapLanguages}
      />

      {/* Live Interim Transcript Bubble while teacher is speaking */}
      {isListening && interimTranscript && (
        <div className="bg-saffron-50 border-2 border-saffron-300 p-4 rounded-2xl text-center animate-fade-in">
          <span className="text-xs font-bold text-saffron-800 uppercase tracking-wider block mb-1">
            Listening in Real Time...
          </span>
          <p className="text-xl font-bold text-indigo-950 italic">
            "{interimTranscript}"
          </p>
        </div>
      )}

      {speechError && (
        <div className="bg-amber-50 border border-amber-300 p-3 rounded-xl text-xs text-amber-800 text-center font-medium">
          {speechError === "not-allowed"
            ? "Microphone access was denied. Please allow microphone permissions in your browser or type instructions directly below."
            : `Speech audio notice: ${speechError}. You can type instructions directly below.`}
        </div>
      )}

      {/* THE DOMINANT 80px MICROPHONE BUTTON */}
      <div className="py-2">
        <MicButton isListening={isListening} onClick={handleToggleMic} />
      </div>

      {/* DUAL-COLUMN TRANSLATION WORKBENCH */}
      <TranslationPanel
        sourceLang={sourceLang}
        targetLang={targetLang}
        sourceText={sourceText}
        onSourceTextChange={setSourceText}
        onTranslate={() => handleTranslateText()}
        result={currentResult}
        isTranslating={isTranslating}
        onPlayAudio={(text, lang) => speak(text, lang)}
        isSpeaking={isSpeaking}
        onBookmarkCurrent={() => {
          if (currentResult?.sourceText) {
            toggleSaveLesson(currentResult.sourceText);
          }
        }}
        isBookmarked={currentResult ? isLessonSaved(currentResult.sourceText) : false}
      />

      {/* SCROLLABLE SESSION LOG */}
      <SessionHistoryDrawer
        exchanges={activeExchanges}
        onReplayAudio={(text, lang) => speak(text, lang)}
      />

      {/* END SESSION SUMMARY MODAL */}
      <EndSessionModal
        isOpen={isEndModalOpen}
        onClose={() => setIsEndModalOpen(false)}
        onConfirmSave={handleConfirmSaveSession}
        durationSeconds={sessionSeconds}
        exchanges={activeExchanges}
        sourceLang={sourceLang}
        targetLang={targetLang}
      />
    </div>
  );
};
