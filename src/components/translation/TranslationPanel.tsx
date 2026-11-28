import React, { useState } from "react";
import { Volume2, Send, Sparkles, Check, Bookmark, ArrowRight, CornerDownLeft } from "lucide-react";
import { LanguageCode, SUPPORTED_LANGUAGES, TranslationResult } from "../../types";
import { Button } from "../common/Button";

interface Props {
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  sourceText: string;
  onSourceTextChange: (text: string) => void;
  onTranslate: () => void;
  result: TranslationResult | null;
  isTranslating: boolean;
  onPlayAudio: (text: string, lang: LanguageCode) => void;
  isSpeaking: boolean;
  onBookmarkCurrent?: () => void;
  isBookmarked?: boolean;
}

export const TranslationPanel: React.FC<Props> = ({
  sourceLang,
  targetLang,
  sourceText,
  onSourceTextChange,
  onTranslate,
  result,
  isTranslating,
  onPlayAudio,
  isSpeaking,
  onBookmarkCurrent,
  isBookmarked
}) => {
  const sourceInfo = SUPPORTED_LANGUAGES[sourceLang];
  const targetInfo = SUPPORTED_LANGUAGES[targetLang];

  // Quick Classroom Action Chips for instant 1-tap translation in government primary schools
  const quickChips = [
    { en: "Please sit down", hi: "कृपया बैठ जाइए", kn: "ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ" },
    { en: "Open your book", hi: "अपनी किताब खोलिए", kn: "ನಿಮ್ಮ ಪುಸ್ತಕವನ್ನು ತೆರೆಯಿರಿ" },
    { en: "Listen carefully", hi: "ध्यान से सुनिए", kn: "ಗಮನವಿಟ್ಟು ಕೇಳಿ" },
    { en: "Drink water", hi: "पानी पी लीजिए", kn: "ನೀರು ಕುಡಿಯಿರಿ" },
    { en: "Well done!", hi: "शाबाश! बहुत अच्छा!", kn: "ಶಹಬ್ಬಾಸ್! ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!" }
  ];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onTranslate();
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick Classroom Helper Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-indigo-700/80 whitespace-nowrap uppercase tracking-wider">
          Quick Phrases:
        </span>
        {quickChips.map((chip, idx) => {
          const phraseText = chip[sourceLang];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onSourceTextChange(phraseText);
              }}
              className="px-3 py-1.5 rounded-xl bg-white border border-warmborder hover:border-saffron-400 hover:bg-saffron-50 text-xs font-semibold text-indigo-900 whitespace-nowrap shadow-sm transition-all"
            >
              {phraseText}
            </button>
          );
        })}
      </div>

      {/* Two-Column Desktop / Stacked Mobile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 relative">
        {/* Mobile directional arrow indicator */}
        <div className="lg:hidden flex items-center justify-center -my-2">
          <div className="w-8 h-8 rounded-full bg-saffron-100 border border-saffron-300 flex items-center justify-center text-saffron-700 rotate-90">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* LEFT COLUMN: Source Input Panel */}
        <div className="bg-white rounded-2xl border-2 border-warmborder shadow-warm p-5 flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-indigo-800 uppercase tracking-wider bg-cream-200 px-3 py-1 rounded-lg">
                <span>Teacher: {sourceInfo?.name}</span>
                <span className="font-normal opacity-70">({sourceInfo?.nativeName})</span>
              </span>
              <span className="text-xs text-indigo-500 font-medium">Type or Speak</span>
            </div>

            <textarea
              value={sourceText}
              onChange={(e) => onSourceTextChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Enter classroom phrase in ${sourceInfo?.name} (e.g. ${quickChips[0][sourceLang]})...`}
              rows={4}
              className="w-full text-lg sm:text-xl font-medium text-indigo-950 placeholder:text-gray-400 focus:outline-none resize-none bg-transparent"
            />
          </div>

          <div className="pt-4 border-t border-warmborder/80 flex items-center justify-between gap-3">
            <div className="text-xs text-indigo-600/70 hidden sm:block">
              Press <kbd className="px-1.5 py-0.5 rounded bg-cream-200 border border-warmborder font-mono text-[11px]">Enter ↵</kbd> to translate
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {sourceText && (
                <button
                  type="button"
                  onClick={() => onSourceTextChange("")}
                  className="px-3 py-1.5 text-xs text-gray-500 hover:text-indigo-900 rounded-lg hover:bg-cream-200"
                >
                  Clear
                </button>
              )}
              <Button
                variant="primary"
                size="md"
                onClick={onTranslate}
                isLoading={isTranslating}
                disabled={!sourceText.trim()}
                rightIcon={<Send className="w-4 h-4" />}
              >
                Translate
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Target Translated Output Panel */}
        <div className="bg-saffron-50/70 rounded-2xl border-2 border-saffron-200 shadow-warm p-5 flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-saffron-900 uppercase tracking-wider bg-saffron-200/80 px-3 py-1 rounded-lg">
                <span>Student: {targetInfo?.name}</span>
                <span className="font-normal opacity-75">({targetInfo?.nativeName})</span>
              </span>

              {result?.simplified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full border border-amber-300">
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  Class 1-5 Simple
                </span>
              )}
            </div>

            {isTranslating ? (
              <div className="space-y-3 py-6 animate-pulse">
                <div className="h-6 bg-saffron-200 rounded w-4/5" />
                <div className="h-4 bg-saffron-200 rounded w-1/2" />
              </div>
            ) : result && result.translatedText ? (
              <div className="space-y-3 py-1">
                {/* Simultaneous Dual-Text Display: Displays both source and target together */}
                <div className="text-xs text-indigo-700/80 italic font-medium bg-white/60 p-2.5 rounded-xl border border-saffron-200">
                  "{result.sourceText}"
                </div>

                {/* Primary Large Translated Output in Target Script */}
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-950 leading-snug">
                  {result.translatedText}
                </div>

                {/* Phonetic Pronunciation for Teacher */}
                {result.phonetic && (
                  <div className="text-sm font-semibold text-saffron-800 bg-saffron-100 px-3 py-1.5 rounded-xl inline-block border border-saffron-300">
                    🗣 Phonetic: {result.phonetic}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center text-indigo-600/60">
                <p className="text-base font-medium">Spoken or typed translation appears here.</p>
                <p className="text-xs mt-1">Audio will play automatically in student's mother tongue.</p>
              </div>
            )}
          </div>

          {result && result.translatedText && (
            <div className="pt-4 border-t border-saffron-200 flex items-center justify-between gap-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => onPlayAudio(result.translatedText, targetLang)}
                isLoading={isSpeaking}
                leftIcon={<Volume2 className="w-5 h-5" />}
              >
                Listen Again
              </Button>

              {onBookmarkCurrent && (
                <button
                  type="button"
                  onClick={onBookmarkCurrent}
                  className={`p-2.5 rounded-xl border transition-all touch-target ${
                    isBookmarked
                      ? "bg-amber-100 border-amber-400 text-amber-800 font-bold"
                      : "bg-white border-saffron-200 text-indigo-800 hover:bg-cream-100"
                  }`}
                  title="Bookmark phrase to My Lesson Set"
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-amber-600" : ""}`} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
