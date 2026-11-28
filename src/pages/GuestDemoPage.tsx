import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "../hooks/useSpeechSynthesis";
import { translationService } from "../services/translationService";
import { LanguageCode, SUPPORTED_LANGUAGES, TranslationResult } from "../types";
import { MicButton } from "../components/translation/MicButton";
import { Button } from "../components/common/Button";
import { Modal } from "../components/common/Modal";
import { Sparkles, Send, Volume2, ArrowRight, ArrowLeftRight, CheckCircle2 } from "lucide-react";

export const GuestDemoPage: React.FC = () => {
  const [translationCount, setTranslationCount] = useState(0);
  const [sourceLang, setSourceLang] = useState<LanguageCode>("hi");
  const [targetLang, setTargetLang] = useState<LanguageCode>("kn");
  const [sourceText, setSourceText] = useState("");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const MAX_GUEST_TRIALS = 5;

  const { isListening, transcript, interimTranscript, startListening, stopListening, resetTranscript } =
    useSpeechRecognition();
  const { isSpeaking, speak } = useSpeechSynthesis();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (transcript) {
      setSourceText(transcript);
      handleTranslate(transcript);
      resetTranscript();
    }
  }, [transcript]);

  const handleTranslate = async (textInput?: string) => {
    const text = (textInput || sourceText).trim();
    if (!text) return;

    if (translationCount >= MAX_GUEST_TRIALS) {
      setShowUpgradeModal(true);
      return;
    }

    try {
      setIsTranslating(true);
      const res = await translationService.translateText(text, sourceLang, targetLang);
      setResult(res);
      setTranslationCount((prev) => prev + 1);
      speak(res.translatedText, targetLang);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwap = () => {
    const prev = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(prev);
  };

  const demoPresets = [
    { label: "Sit down", text: "कृपया बैठ जाइए" },
    { label: "Open book", text: "अपनी किताब खोलिए" },
    { label: "Listen", text: "ध्यान से सुनिए" },
    { label: "Drink water", text: "पानी पी लीजिए" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header with trial counter badge */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron-100 border border-saffron-300 text-saffron-800 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-saffron-600" />
          <span>No-Login Classroom Trial: {translationCount} of {MAX_GUEST_TRIALS} used</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-indigo-950">
          Try Live Classroom Translation
        </h1>
        <p className="text-sm text-indigo-700/80 max-w-xl mx-auto">
          Test speaking or typing in your primary language and hear the instant child-friendly translation in Kannada, Hindi, or English.
        </p>
      </div>

      {/* Language Direction Bar */}
      <div className="bg-white rounded-2xl border border-warmborder p-3 flex items-center justify-between shadow-sm">
        <div className="flex-1">
          <select
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value as LanguageCode)}
            className="w-full bg-cream-100 font-bold text-indigo-950 p-2.5 rounded-xl border border-warmborder text-sm"
          >
            <option value="hi">Hindi (हिन्दी)</option>
            <option value="kn">Kannada (ಕನ್ನಡ)</option>
            <option value="en">English</option>
          </select>
        </div>

        <button
          onClick={handleSwap}
          className="mx-3 p-2.5 rounded-xl bg-cream-200 border border-warmborder hover:bg-saffron-100 touch-target"
          title="Swap direction"
        >
          <ArrowLeftRight className="w-4 h-4 text-indigo-800" />
        </button>

        <div className="flex-1">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value as LanguageCode)}
            className="w-full bg-saffron-50 font-bold text-indigo-950 p-2.5 rounded-xl border border-saffron-200 text-sm"
          >
            <option value="kn">Kannada (ಕನ್ನಡ)</option>
            <option value="hi">Hindi (हिन्दी)</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      {/* Presets */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-bold text-indigo-700 uppercase">Try Sample:</span>
        {demoPresets.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSourceText(preset.text);
              handleTranslate(preset.text);
            }}
            className="px-3 py-1.5 rounded-xl bg-white border border-warmborder hover:border-saffron-400 hover:bg-saffron-50 text-xs font-semibold text-indigo-900 shadow-sm whitespace-nowrap"
          >
            {preset.label} ("{preset.text}")
          </button>
        ))}
      </div>

      {/* Microphone Record Button */}
      <div className="py-2">
        <MicButton
          isListening={isListening}
          onClick={() => (isListening ? stopListening() : startListening(sourceLang))}
        />
      </div>

      {/* Typed Input & Translation Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Source Box */}
        <div className="bg-white p-5 rounded-2xl border-2 border-warmborder shadow-warm flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase block mb-2">
              Teacher Input ({SUPPORTED_LANGUAGES[sourceLang]?.name})
            </span>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Speak above or type classroom phrase here..."
              rows={3}
              className="w-full text-base font-semibold text-indigo-950 placeholder:text-gray-400 focus:outline-none resize-none bg-transparent"
            />
          </div>

          <div className="pt-3 border-t border-warmborder flex justify-end">
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleTranslate()}
              isLoading={isTranslating}
              disabled={!sourceText.trim()}
              rightIcon={<Send className="w-4 h-4" />}
            >
              Translate
            </Button>
          </div>
        </div>

        {/* Output Box */}
        <div className="bg-saffron-50/80 p-5 rounded-2xl border-2 border-saffron-200 shadow-warm flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="text-xs font-bold text-saffron-800 uppercase block mb-2">
              Student Output ({SUPPORTED_LANGUAGES[targetLang]?.name})
            </span>
            {result ? (
              <div className="space-y-2">
                <p className="text-2xl font-extrabold text-indigo-950">{result.translatedText}</p>
                {result.phonetic && (
                  <p className="text-xs text-saffron-800 font-semibold bg-saffron-100 px-2.5 py-1 rounded-lg inline-block">
                    🗣 {result.phonetic}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-indigo-600/70 italic py-6">
                Translated words and audio will appear here...
              </p>
            )}
          </div>

          {result && (
            <div className="pt-3 border-t border-saffron-200 flex justify-end">
              <Button
                variant="primary"
                size="sm"
                onClick={() => speak(result.translatedText, targetLang)}
                isLoading={isSpeaking}
                leftIcon={<Volume2 className="w-4 h-4" />}
              >
                Listen Again
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Trial Limit Notice or Upgrade Modal */}
      {showUpgradeModal && (
        <Modal
          isOpen={true}
          onClose={() => setShowUpgradeModal(false)}
          title="Free Trial Complete"
        >
          <div className="text-center space-y-4 py-2">
            <div className="w-16 h-16 rounded-full bg-saffron-100 text-saffron-600 flex items-center justify-center mx-auto">
              <Sparkles className="w-9 h-9" />
            </div>
            <h3 className="text-xl font-bold text-indigo-950">
              You've tested 5 guest translations!
            </h3>
            <p className="text-sm text-indigo-700/80">
              Create a free individual teacher account to unlock unlimited live speech translations, 24+ classroom vocabulary cards, and offline PWA capability.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link to="/signup" className="flex-1">
                <Button variant="primary" size="md" className="w-full">
                  Create Free Account
                </Button>
              </Link>
              <Link to="/login" className="flex-1">
                <Button variant="outline" size="md" className="w-full">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
